// Dreams of the realm sovereigns: Ye Mo, Hua Qing, Xing Lan, Chi Yue (see types.ts for the contract).
import type { Dream } from "./types";

export const DREAMS_H: Record<string, Dream> = {
  // ===================================================================================
  // EMPRESS YE MO · the Velvet Abyss: a gate for those who choose it
  // ===================================================================================
  yemo: {
    title: "The Velvet Gate",
    goal: "To open a gate in the Velvet Abyss through which anyone may come to live by choice, never again as tribute, captive or exile.",
    opening:
      "*The night you come back down the Citadel stair, Ye Mo does not go to her throne. She takes you to the high balcony instead and names the city's gates one by one, glittering below in the violet mist.* “The Tribute Gate. The Exiles' Gate. The Gate of Chains, where the slavers came in. The Headsman's Gate, which is mostly a door.” *She swirls her wine.* “Twelve centuries, villain, and every gate in my city is named for the way people are dragged through it. No one has ever walked in because they wanted to. I didn't.” *She sets the cup down.* “I'd like to build one more. A gate for people who choose us. And on the day it opens I want to stand in it without a crown, the way I stood on that stair, and see who comes.” *A slow smile.* “Help me. It will be the most shocking thing we've ever done to them.”",
    steps: [
      {
        title: "Iron, Not Gold",
        ask: "The gate must be forged from black spirit iron and raw jade ore. Gold is for cages.",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*The court goldsmiths bring her eleven designs for the gate, each more gilded than the last. Ye Mo studies them for exactly as long as it takes to set them alight.* “Gold is for cages,” she says pleasantly. “We had twelve.” *So you bring ore instead, black spirit iron and raw jade still smelling of the deep seams, and she goes down to the Abyss's forges herself, which no empress has done in living memory. The smiths very nearly drop their hammers.* *She stands at the anvil in her silks while they pour the first bar, and when it cools she runs a gilded nail along it.* “Plain. Heavy. Unpretty.” *She sounds delighted.* “It looks like something you'd lean on, not something you'd be locked in.” *She has them stamp one character into it: not her name, not yours, but the old word for ‘welcome’, which no one in the Abyss has carved in twelve hundred years. The eldest smith has to ask how it is written.* *On the way back up she slips her arm through yours.* “A secret, villain. I've never built anything. I've only ever taken things.” *A pause.* “Building is harder. I like it.”",
      },
      {
        title: "No One in Chains",
        ask: "Raise your Shadow Hall. Its owls must watch the violet road, so that no one reaches my gate in chains.",
        need: { kind: "building", id: "shadow_hall" },
        scene:
          "*Your Shadow Hall's owls come down the violet road in a long dark ribbon and roost along the half-built gate, and Shadow Maiden Zi spends a whole night with your spymasters comparing ciphers and pretending not to be impressed.* *By morning there are eyes on every mile between the Nine Provinces and the Abyss: every inn, every ford, every caravan master who has ever sold a girl.* *Ye Mo reads the first reports in bed with her tea, the way other women read poetry.* “Three caravans have changed their route already.” *She turns a page.* “One slaver has taken up selling melons. Zi says he weeps whenever he sees an owl.” *Then she stops, and reads a line twice.* “...A family of lantern-makers from the river provinces. Walking. Toward us. They heard there would be a gate.” *She sets the report down very carefully.* “It isn't finished. It isn't even announced. They're walking anyway.” *For a long moment the Empress of the Velvet Abyss says nothing at all.* “Have the owls see them safely in,” she says at last. “And find out what lanterns they make. If they're ugly, I'll buy every one.”",
      },
      {
        title: "The Court Is Told",
        ask: "Come to the Obsidian Throne. I tell the court today, and I want you beside me when they faint.",
        need: { kind: "court" },
        scene:
          "*She makes the announcement in the Hall of Gifts, beneath the empty cages, with you standing at her right hand where the whole court can see whose idea they will be blaming.* “A new gate,” she says. “Anyone may come through it. No tribute, no chains, no sponsor. They need only say that they choose the Abyss.” *The silence is magnificent.* *The Minister of Rites recovers first.* “Majesty, if anyone may come, then who will fear us?” *Ye Mo looks at him with real interest, as if he has finally said something worth hearing.* “I hope, eventually, no one.” *Three courtiers sit down on the black glass without being asked.* *Velvet Broker Wu, at the back, is already counting the tolls on his fingers and smiling.* *Afterwards, behind the screen, she leans against you and lets out a breath she seems to have been holding for a century.* “Did you see their faces?” *She is laughing, low and unsteady.* “I've ruled them by fear for twelve hundred years. I just told them I'd like to stop. That was more frightening than any coup.” *She tilts her head back to look at you.* “Thank you for standing where they could see you. I wouldn't have dared alone.”",
      },
      {
        title: "A Name to Guard the Road",
        ask: "The righteous sects call the gate an invasion. Rise higher, villain, so your name alone keeps the road quiet.",
        need: { kind: "realm" },
        scene:
          "*The letters had been arriving all season: righteous sects calling the Velvet Gate a door for demons, a lure for runaways, an invasion with better manners. Ye Mo had been reading them aloud at dinner, in voices.* *Then you break through, and the sky over Cloudpeak darkens for a day, and the letters change.* *She reads you the new ones on the balcony with enormous pleasure.* “‘The Southern Sword Alliance notes with respect the Abyss's charitable intentions.’” *Another.* “‘The Hall of Clear Waters wonders whether its disciples might visit the gate on its opening day, as guests.’” *She lets the scrolls drop one by one into the mist.* “Last month they were going to burn it. This month they want tickets.” *She turns to you, and the amusement fades into something steadier.* “I could have frightened them myself. I've frightened better men.” *She takes your hand.* “But I don't want the gate guarded by fear. I want it guarded by someone they simply wouldn't dream of crossing, so that nobody has to be afraid at all.” *A slow smile.* “You're very good at that, villain. Stay that way.”",
      },
      {
        title: "The Words Over the Gate",
        ask: "Twelve centuries of decrees, and I can't write one line of welcome. Come to court and sit with me until I can.",
        need: { kind: "court" },
        scene:
          "*The gate is finished except for the lintel, which is blank, because the Empress has not been able to write the words that go on it.* *You find her alone in the emptied throne hall at midnight, surrounded by crumpled drafts.* *You read one.* ‘Enter, and be watched.’ *Another.* ‘Those who come in peace may leave in peace, probably.’ *She snatches it back.* “Don't laugh. Everything I write comes out as a threat. It's twelve hundred years of habit.” *So you sit with her on the steps of the throne and write nothing, and talk instead: about the lantern-makers, the cage she arrived in, the first morning she woke up on this throne and was afraid to close her eyes.* *Near dawn she goes quiet, picks up the brush and writes four words without stopping.* *She turns the page toward you.* ‘You were not sent.’ *Then, beneath it, smaller:* ‘You came.’ *Her voice is very low.* “That's all I ever wanted someone to say to me, at the door of this city.” *She sets down the brush.* “Carve it. Before I make it sound like a threat.”",
      },
    ],
    celebration: {
      title: "The Velvet Gate Opens",
      scene:
        "*Dawn comes violet over the Abyss, and the whole city is at the new gate: courtiers in their best masks, smiths who forged it, merchants, ghosts, children on their fathers' shoulders. Velvet Broker Wu has set up a stall selling commemorative lanterns and is pretending it was someone else's idea.* *Ye Mo stands in the open gate in plain violet travelling silks, without her crown, exactly as she stood at the foot of the Citadel stair. Above her, carved into black iron: You were not sent. You came.* *The lantern-makers from the river provinces are first. The father is so frightened he can hardly speak, and the Empress waits, with a patience her court has never once seen, until he manages the words.* “We choose the Abyss.” *She inclines her head.* “Then the Abyss is yours.” *Behind them comes a scholar dismissed from three academies for asking rude questions, a demon smith whose clan had sold her twice, two runaway brides holding hands, an old cultivator who says he wanted to die somewhere interesting, and then more, and more, a long bright river of people walking down the violet road because they wanted to.* *She greets every one of them. It takes until dusk. Her voice goes hoarse and she will not let anyone take her place.* *When the lantern-makers hang their first lanterns on the gate, little and gold and slightly lopsided, the whole street cheers, and the Empress of the Velvet Abyss turns to you with her face wet and does not hide it.* “Twelve centuries,” she says, “and I've finally been given a gift I didn't have to steal.” *She laughs.* “A city. Full of people who meant it.” *Then, softly, so only you can hear:* “I chose this one too, you know. The day you bowed.”",
      glyph: "迎",
      boon: "gather",
      boonLabel: "Trade through the Velvet Gate",
      painting:
        "Empress Ye Mo, uncrowned in plain violet travelling silks, stands in a black-iron gate at a violet dawn, welcoming a frightened family of lantern-makers while courtiers, townsfolk and children crowd the lantern-hung street behind her.",
    },
    beats: [
      {
        stage: 0,
        title: "Gates on the Chessboard",
        scene:
          "*You find her in her private chambers bent over the undecided game, but the pieces have been swept aside and the board is covered in gate sketches in gilded ink.* *Every one has bars.* “I keep drawing cages by accident,” she says, irritated. “Twelve hundred years of architecture. My hand doesn't know how to make a door that only opens.”",
        options: [
          {
            tone: "noble",
            label: "Take the brush and draw it with her.",
            prompt: "Give me the brush. You draw the frame, I'll draw the hinges, and neither of us draws a lock.",
            reply:
              "*She hands it over with a look of deep suspicion and watches you draw. After a while she leans in and adds a crooked flourish to your hinge.* “Ugly,” she says. “Ours.” *She doesn't sweep this one off the board.*",
            thought: "He drew it like a door. I drew it like a door beside him. Apparently that's all it takes.",
          },
          {
            tone: "charm",
            label: "Point out the bars look like your ribbon.",
            prompt: "Those aren't bars. Look again. They're ribbons. You've been drawing my sash.",
            reply:
              "*She looks again, outraged, and then, very slowly, starts to laugh.* “They are.” *She tugs the real ribbon at your waist.* “I've been doodling you for an hour, villain. How humiliating. Don't tell the court.”",
            thought: "I was drawing his sash. Twelve centuries of dignity and I'm doodling a man's waist.",
          },
          {
            tone: "villain",
            label: "Suggest the bars stay, on the outside.",
            prompt: "Keep the bars. Put them on the outside of the gate, facing the world. Let everyone who comes in see what they're leaving behind.",
            reply:
              "*She tilts her head, considering, and the old wicked gleam comes into her eyes.* “Bars facing out.” *She sketches it.* “The cage is the world, and we're the door out of it.” *She marks the sketch with her nail.* “That's vile, villain. It's also exactly right.”",
            thought: "He turned the cage inside out. I've been trying to do that for twelve hundred years.",
          },
        ],
      },
      {
        stage: 1,
        title: "Soot on an Empress",
        scene:
          "*She comes back from the forges with soot on her cheek and a smear of iron dust across one sleeve, and she has very clearly not noticed.* *The court is too terrified to tell her.* *She sits down across from you, imperial and pleased with herself.* “The second bar poured clean. What are you looking at?”",
        options: [
          {
            tone: "intimate",
            label: "Wipe the soot away with your thumb.",
            prompt: "Hold still. You've brought half the forge back with you.",
            reply:
              "*Her wine stops halfway to her mouth while your thumb brushes her cheek.* “Soot.” *She looks at the black on your thumb, then at you.* “Nobody has dared touch my face to fix it in twelve centuries.” *She doesn't wipe the sleeve. She keeps that one.*",
            thought: "He wiped my face like it was ordinary. It isn't. It's becoming ordinary. I can't decide which frightens me more.",
          },
          {
            tone: "charm",
            label: "Say nothing and let her hold court like that.",
            prompt: "Nothing at all. You look magnificent. Go and hold court.",
            reply:
              "*She holds an entire afternoon of court with soot on her cheek, and not one minister dares to mention it. That evening she sees a mirror.* “You let me sentence a tax collector like this.” *Her eyes glitter.* “That was wicked. I'm so proud of you.”",
            thought: "He let me rule with a dirty face and the court bowed anyway. That's the most useful thing I've learned all year.",
          },
          {
            tone: "noble",
            label: "Tell her it suits her: a builder's mark.",
            prompt: "It's a builder's mark. You've earned it. Wear it a little longer.",
            reply:
              "*She touches her cheek, finds the soot and looks at her blackened fingertips with an odd expression.* “A builder.” *She tries the word again.* “I've been called a usurper, a tyrant and a gift. Nobody ever called me a builder.” *She doesn't wash until morning.*",
            thought: "Builder. I keep saying it under my breath like a girl with a new name.",
          },
        ],
      },
      {
        stage: 2,
        title: "The Melon Seller's Gift",
        scene:
          "*A basket arrives at the Obsidian Throne by owl-escorted cart: twelve enormous melons and a note in a shaking hand, from the slaver who took up honest work. ‘With humble respects. Please call off the owl.’* *Ye Mo is cutting the first one herself on the balcony, with a dagger that has certainly killed people.* “Should we eat the bribe, villain?”",
        options: [
          {
            tone: "villain",
            label: "Eat it, and keep the owl on him.",
            prompt: "Eat it. And keep the owl exactly where it is. A melon is not an apology.",
            reply:
              "*She hands you a slice on the point of the dagger.* “Delicious and unforgiven. My favourite kind of fruit.” *She writes a reply on the back of his note: ‘Excellent melons. The owl stays.’* “He'll send more. Out of fear. We'll never buy fruit again.”",
            thought: "Sweet melons and a frightened man. Twelve hundred years and I still love a well-made threat.",
          },
          {
            tone: "noble",
            label: "Send him a fair price for them.",
            prompt: "Pay him for them, at the market price. If he's honest now, let him find out what honest money feels like.",
            reply:
              "*She considers it, the dagger paused over the second melon.* “Pay a slaver.” *Then, slowly:* “A former slaver. Paid like a farmer.” *She signs the order herself.* “You're turning my whole city soft, villain, one melon at a time.” *She takes the biggest slice.*",
            thought: "Paid for honest melons. If that man can change, the gate is going to be very busy.",
          },
          {
            tone: "charm",
            label: "Ask if the Empress shares her melon.",
            prompt: "Does the Empress share her melons, or must I petition for a slice like everyone else?",
            reply:
              "*She cuts a slice, considers it, and eats it herself in front of you, slowly.* “Petition denied.” *Then she cuts another and feeds it to you from her own fingers.* “Appeal granted. The court will hear of nothing else for a week.”",
            thought: "I fed a man melon on my balcony in full view of the ministers' windows. Let them write that down.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "An Owl at the Window",
        scene:
          "*You are halfway through the hundred clasps when something taps sharply at the obsidian window.* *An owl, with a report tied to its leg and an air of urgent importance.* *Ye Mo, half out of her gown, looks from the owl to you with her eyes narrowing.* “Your spies have dreadful timing, husband.”",
        options: [
          {
            tone: "intimate",
            label: "Close the shutter. The road can wait.",
            prompt: "The road can wait until morning. You can't, and neither can I.",
            reply:
              "*She laughs, low, as you close the shutter on the indignant owl.* “Spoken like an emperor.” *She guides your hand back to the clasp where you stopped.* “Forty-one. Don't lose count. I'll know.” *The report is read at noon, by which point it is very old news.*",
            thought: "He shut out the whole world for forty-one clasps. Fifty-nine to go. The world can knock all it likes.",
          },
          {
            tone: "villain",
            label: "Read it aloud while she undresses you.",
            prompt: "Read it to me. Slowly. You can keep going while you do.",
            reply:
              "*Her eyes light up.* *She takes the report and reads it aloud in her most imperial voice, caravan routes and ford crossings, while her other hand works at your sash with no hurry at all.* “Three families crossed the river today,” she murmurs against your throat. “Heading for our gate.” *The report ends up somewhere under the bed.*",
            thought: "State business in one hand and my husband in the other. I've never enjoyed governing so much.",
          },
          {
            tone: "charm",
            label: "Bribe the owl with your supper.",
            prompt: "I'll bribe it. There's duck on the table. Owl, take the duck and come back at dawn.",
            reply:
              "*The owl considers the duck, accepts it and leaves with enormous dignity.* *Ye Mo is laughing so hard she has to sit down on the bed.* “You bribed your own spy with my supper.” *She pulls you down beside her.* “Now I'm hungry. You'll have to make that up to me, husband.”",
            thought: "He paid off an owl with my duck. I married a man who negotiates with birds. I've never been happier.",
          },
        ],
      },
      {
        stage: 3,
        title: "A Visitor From Your Court",
        scene:
          "*A letter from {other} lies open on Ye Mo's desk: a polite, friendly note asking whether she might come through the Velvet Gate on its opening day, with you.* *Ye Mo is reading it for the fourth time.* “We are considering,” she says, very lightly, “whether the gate needs a rule about guests who arrive on the Sovereign's arm.”",
        options: [
          {
            tone: "charm",
            label: "Tell her she's jealous, and it's lovely.",
            prompt: "You're jealous. Of a letter. Twelve centuries of composure and a polite note has undone you.",
            reply:
              "*She looks up, eyes narrowing.* “We are an Empress. Empresses aren't jealous. We are territorial.” *A pause.* “...She does write a very pleasant letter.” *She sighs and pulls you down onto the arm of her chair.* “Fine. She may come. But I hold your other arm. The good one.”",
            thought: "He laughed at me and I let him. A year ago I'd have had someone exiled for less. I'm growing up. Horrible.",
          },
          {
            tone: "noble",
            label: "Remind her what the gate is for.",
            prompt: "The gate is for anyone who chooses the Abyss. Wouldn't it be strange to start by turning someone away?",
            reply:
              "*She is quiet for a moment, then sets the letter down with care.* “Hoist by my own lintel.” *She smiles, a little rueful.* “You're right. Anyone. Even people who share you.” *She writes a reply in her own hand, gracious and short.* “I'll be charming. I'm told I can be, when I try.”",
            thought: "My own words, used against me, kindly. That's the worst way to lose an argument. Also the only fair one.",
          },
          {
            tone: "intimate",
            label: "Promise her the first walk through is hers.",
            prompt: "Whoever comes with me, the first walk through that gate is yours and mine. Only us. That was always the plan.",
            reply:
              "*Something in her shoulders loosens.* “Only us.” *She studies you, then nods once, as if signing a treaty.* “Then she may come second, and be very welcome.” *She folds the letter away.* “I'm glad you said it before I had to ask. Asking would have been unbearable.”",
            thought: "He gave me the first step without being asked. I'll be gracious to anyone now. Mostly.",
          },
        ],
      },
      {
        stage: 4,
        title: "Who Is the Lady in Violet?",
        scene:
          "*The lantern-makers have arrived early, and their youngest, a girl of six with paint on her fingers, has wandered into the throne hall and is staring up at Ye Mo with frank curiosity.* *The court is frozen in horror.* *The girl asks, loudly:* “Are you the scary Empress?” *Ye Mo glances at you, then back at the child, entirely at a loss.*",
        options: [
          {
            tone: "noble",
            label: "Kneel and introduce her properly.",
            prompt: "This is the Empress. She built a gate so your family could come here. You can thank her, if you like.",
            reply:
              "*The girl considers this, then marches up the steps and hands Ye Mo a very small paper lantern, slightly crushed.* *The Empress takes it in both hands as though it were jade.* “...Thank you,” she says, and her voice is not quite steady. *The lantern sits on the throne's arm for a month.*",
            thought: "A paper lantern from a child who wasn't afraid of me. I've been given empires that meant less.",
          },
          {
            tone: "charm",
            label: "Say she's only scary on Tuesdays.",
            prompt: "Only on Tuesdays. Today is a Thursday. You're quite safe.",
            reply:
              "*The girl accepts this logic completely and climbs onto the bottom step to show the Empress her painted fingers.* *Ye Mo looks at you over the child's head, deeply betrayed and trying very hard not to laugh.* “Tuesdays,” she mouths. *From then on, the whole court is noticeably nervous on Tuesdays.*",
            thought: "Tuesdays. He's given me a reputation for a single day of the week. I'll have to live up to it.",
          },
          {
            tone: "villain",
            label: "Let Ye Mo answer for herself.",
            prompt: "Ask her yourself. She's right there, and she can speak.",
            reply:
              "*Ye Mo looks at the child for a long moment.* “I used to be,” she says at last. “Very. I'm trying something new.” *The girl nods seriously.* “My mother says new things are hard.” *The Empress of the Velvet Abyss bows her head to a six-year-old.* “Your mother is very wise.”",
            thought: "He made me answer. I told a child the truth. I didn't know I could do that until I'd done it.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Hoarse",
        scene:
          "*The night of the opening she has no voice left at all. She lies with her head in your lap on the throne's broad cushions, writing her side of the conversation on a slate.* *‘Four hundred and twelve,’ she writes. ‘I greeted every one.’* *Then:* ‘Say something. I can't argue back. You'll never have a better chance.’",
        options: [
          {
            tone: "intimate",
            label: "Tell her what you saw on her face today.",
            prompt: "You smiled at every single one of them. Four hundred and twelve times. I counted. I've never seen you smile like that.",
            reply:
              "*She taps the slate pencil against her teeth, watching you, then writes slowly.* ‘I didn't know I was doing it.’ *A pause, then more:* ‘Don't tell the court.’ *She wipes the slate clean, thinks, and writes one last word before closing her eyes:* ‘Happy.’",
            thought: "He counted my smiles. I couldn't say anything back, so I told the slate the truth instead.",
          },
          {
            tone: "charm",
            label: "Take full advantage. Win every argument.",
            prompt: "Excellent. I've been right about everything all year, the chessboard was mine, and the earrings look better on you than on the throne.",
            reply:
              "*She writes furiously.* ‘LIES.’ *Then:* ‘All of it.’ *Then she gives up, throws the slate onto the cushions and pulls you down by the collar to argue the only way left to her, which is very persuasive.*",
            thought: "Robbed of my voice and he declares victory. I won anyway. I always find a way.",
          },
          {
            tone: "noble",
            label: "Bring her honeyed tea and stay quiet with her.",
            prompt: "No arguments tonight. Here, honeyed tea. You can tell me everything tomorrow.",
            reply:
              "*She drinks the tea in small sips, eyes half-closed, and writes nothing more.* *Near midnight she falls asleep with her hand curled in your sleeve.* *In the morning, croaking, her first word is your name. Her second is:* “More tea.”",
            thought: "Quiet, and tea, and his sleeve. I gave away my voice to four hundred strangers and he gave me back the evening.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "The Register of the Willing",
        scene:
          "*Velvet Broker Wu has delivered the first register of the Velvet Gate: every name of everyone who came through, in a fat new ledger.* *Ye Mo is reading it in the bath, which is ruining the ledger.* “Listen to this, villain. A retired executioner from the Alliance. A girl who trains crows. A man whose only skill is soup.” *She looks up, glowing.* “They chose us. Can you believe it?”",
        options: [
          {
            tone: "charm",
            label: "Ask her to read you every name.",
            prompt: "Read me all of them. Every name. Use the voices.",
            reply:
              "*She does, for an hour, with voices, until the water goes cold and the ledger is beyond saving.* “The soup man is my favourite,” she decides. “I'm making him imperial cook. The current one is a coward and his broth is timid.” *She hands you the dripping ledger.* “Have it copied. Then come in. The water's still warm on my side.”",
            thought: "I read four hundred names aloud to him in the bath like a bedtime story. I'll do it again when there are more.",
          },
          {
            tone: "noble",
            label: "Say they chose her, not the Abyss.",
            prompt: "They didn't choose the Abyss, not really. They chose the woman who stood in the gate for them.",
            reply:
              "*She lowers the ledger.* “That's not true.” *A pause.* “...Is it?” *She runs a lacquered nail down the column of names.* “I wanted them to choose a city. If they chose me instead,” *she closes the ledger carefully,* “then I'd better deserve it. That's a much harder gate to keep.”",
            thought: "He thinks they came for me. I'll spend the next thousand years making sure they find a city as well.",
          },
          {
            tone: "villain",
            label: "Note how many are useful.",
            prompt: "A retired executioner, a crow-trainer and an expert in soup. You've just recruited the most useful court in the Nine Provinces.",
            reply:
              "*She laughs, delighted.* “I have, haven't I?” *She ticks names off with a wet finger.* “The executioner can teach the headsman's apprentices. The crows can carry the post. And the soup...” *She sighs happily.* “Kindness, villain, turns out to be the best recruiting method I've ever tried. I've been so wasteful.”",
            thought: "He saw the use in it before the charity. So did I. We really are terrible. It's working beautifully.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "Her Own Name",
        scene:
          "*You find her at the Velvet Gate at dusk, alone, the register open on a lectern by the iron post, a brush in her hand.* *She has written a name at the bottom of the list. It is hers.* “I came as tribute,” she says without looking round. “I'd like the record to say I stayed by choice.” *She holds out the brush.* “Witness it?”",
        options: [
          {
            tone: "intimate",
            label: "Sign beneath her, and stay beside her.",
            prompt: "I'll witness it. And then I'll write mine under it, because I chose this city too. The day I chose you.",
            reply:
              "*She watches you sign, and then, very quietly, she rests her forehead against your shoulder in the open gate where anyone could see.* “Two names,” she murmurs. “Nobody sent either of us.” *The lantern-makers' lights come on above you, one by one.*",
            thought: "My name, then his. Not tribute, not tyrant, not gift. Just two people who came, and stayed.",
          },
          {
            tone: "noble",
            label: "Witness it formally, as Sovereign.",
            prompt: "Witnessed, by the Sovereign of Cloudpeak, before this gate and its people: the Empress stays by her own choice.",
            reply:
              "*She straightens as you say it, formal and proud, the way she must have stood the first morning she ruled.* “Witnessed,” she repeats. *Then the formality breaks, and she grins like a girl.* “Twelve hundred years late. It still counts. I checked the law.”",
            thought: "He made it official. The cage is a story now. The gate is a fact.",
          },
          {
            tone: "charm",
            label: "Ask if she's sure. It's a very big decision.",
            prompt: "Are you sure? It's a very serious commitment. Have you considered the climate, the neighbours, the Empress?",
            reply:
              "*She narrows her eyes.* “The Empress is unbearable,” she agrees. “The neighbours are worse. The climate is perpetual mist.” *She signs with a flourish.* “I'll take it. Someone has to keep her in line.” *She hands you the brush.* “Your turn. You've met her. Brave man.”",
            thought: "He made me laugh at the most solemn moment of my life. I'll never forgive it. I'll never forget it either.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        wed: true,
        title: "The Gatekeeper's Evening",
        scene:
          "*She has taken to keeping the gate herself one evening a week, uncrowned, greeting latecomers on the violet road.* *Tonight no one comes, and at midnight she closes the iron doors with her own hands and leans back against them, looking at you in the lantern light with heavy, wicked eyes.* “No more guests, husband. The gatekeeper is off duty.”",
        options: [
          {
            tone: "intimate",
            label: "Carry her home through the sleeping city.",
            prompt: "Then let me take the gatekeeper home. All the way. Through every street.",
            reply:
              "*She lets you lift her, which she has never allowed in public, and lies in your arms with her cheek on your shoulder all the way up through the lantern-lit streets.* “They'll talk,” she murmurs. *A pause.* “Let them. It's my city, and they chose it.” *At the obsidian doors she starts on your clasps before you've set her down.*",
            thought: "Carried through my own city like a bride. Twelve hundred years and I've finally found something I like better than being feared.",
          },
          {
            tone: "villain",
            label: "Keep her right here, against the gate.",
            prompt: "Off duty? Then the gate's not watched. Nobody will see what the Empress does in it.",
            reply:
              "*Her breath catches, then turns into a low, delighted laugh.* “Scandalous.” *She pulls you close by the ribbon at your waist, the iron cool at her back.* “The lintel says you came,” she whispers against your mouth. “Let's not make a liar of it.”",
            thought: "My own gate, my own husband, my own terrible idea. I hope the owls are discreet.",
          },
          {
            tone: "charm",
            label: "Knock, and ask to be let in.",
            prompt: "*Knock.* I'd like to come in. I choose the Abyss. Mostly for the gatekeeper.",
            reply:
              "*She looks at you with enormous gravity.* “State your business.” *You tell her.* *Her eyes darken.* “...That is a very irregular petition.” *She opens the little side door and pulls you through by the collar.* “Granted. In full. Tonight. Follow me, citizen.”",
            thought: "He knocked on my gate and asked for me. I'll make every night a petition hearing.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A letter sealed in violet wax, carried by a ghost lantern:* “I've been looking at the gates of my city all night and none of them are good enough. Come and help me be shocking.”",
        thought: "Twelve hundred years of fear and I've decided to build a welcome. I hope he comes soon, before I come to my senses.",
      },
      {
        stage: 0,
        text: "*A letter in poisoned ink, the envelope marked ‘Gloves, villain’:* “The court has guessed something is coming. They've started being polite to the servants. It's unsettling. I'm enjoying it enormously.”",
        thought: "I haven't even said the word ‘gate’ aloud and the court is already frightened of it. It's going to be wonderful.",
      },
      {
        stage: 1,
        text: "*Black wax this time, with a fleck of iron dust pressed into it:* “The smiths have stopped trembling when I visit the forges. One asked me to pass the tongs. I passed them.”",
        thought: "An empress passing tongs to a smith. If my old emperor could see me, he'd die again. Good.",
      },
      {
        stage: 1,
        text: "*Violet wax, and her hand slanting hard to the right, as it does when she is cross:* “Shadow Maiden Zi says a gate without watchmen is an invitation to every slaver in the Nine Provinces. She is right, and I hate it when she's right. Lend me your owls.”",
        thought: "I've never asked anyone for anything in my own city. I'm asking him for owls. Ridiculous. Necessary.",
      },
      {
        stage: 2,
        text: "*A letter delivered by one of your own owls, looking pleased with itself:* “The lantern-makers are three days out. I've had rooms made ready. I chose the curtains myself, which you will tell no one.”",
        thought: "I picked curtains for strangers. Yellow ones. I don't even like yellow. Children do, I'm told.",
      },
      {
        stage: 2,
        text: "*A letter in an elegant, slightly hurried hand, sealed in violet wax:* “I'm telling the court about the gate next week. I'd like you there. Not to protect me. To watch their faces with me.”",
        thought: "I could do it alone. I'd rather not. That's new. I'm writing it down so I remember who caused it.",
      },
      {
        stage: 3,
        text: "*The paper smells faintly of black orchid:* “The Minister of Rites has asked whether the new gate will also have a headsman. I said only for people who ask silly questions. He's stopped asking.”",
        thought: "The court is afraid of the gate, and I'm teasing them about it. Twelve centuries and I've only just learned that fear can be funny.",
      },
      {
        stage: 3,
        text: "*A letter in poisoned ink, the envelope marked ‘Gloves, villain’:* “Two righteous sects say they'll burn the gate before it opens. I'd like them to meet you first. I suspect they'll change their minds.”",
        thought: "I could poison them both before supper. I'd rather they simply look at him and lose their nerve. Cleaner. Funnier.",
      },
      {
        stage: 4,
        text: "*The violet seal pressed slightly crooked:* “The gate is finished except for the words over it. Every line I write comes out as a threat. Come and sit with me.”",
        thought: "I've written ten thousand decrees and I can't write one welcome. I need him beside me, and I'm tired of pretending I don't.",
      },
      {
        stage: 4,
        text: "*Folded inside the black wax, a child’s paper lantern:* “The lantern-makers' daughter made this for me. I'm told it's a lantern. I'm keeping it with the crown jewels.”",
        thought: "A crushed paper lantern beside my crown. The treasurer wept. I didn't explain.",
      },
      {
        stage: 5,
        text: "*The soup man carries this one in himself; he insisted:* “Forty more came through the gate today. I greeted every one. You may tell me I'm insufferable about it.”",
        thought: "Forty strangers who chose my city. I've stopped counting the days between his visits and started counting arrivals. Almost.",
      },
      {
        stage: 5,
        text: "*The last of her letters this season, the wax still soft:* “The court has stopped carrying knives in their sleeves. They carry lanterns now. Come home and be appalled with me.”",
        thought: "My court of assassins carries lanterns. I built that. With him. I'll never be bored again.",
      },
    ],
    courtGreetings: [
      "*She rises when she sees you, which still makes the ministers flinch.* “Husband. Every gate in this city was built to drag people in against their will.” *She takes your hand.* “You were the first who ever walked through one because he wanted to. I keep forgetting to stop being astonished.”",
      "*Ye Mo meets you halfway down the hall, uncrowned, a little ink on her fingers.* “I've been signing decrees. Three came out kinder than I meant them to, so I signed those twice.” *She kisses you, slow and unhurried, in front of the entire court.* “You're not a guest here, husband. You're home.”",
      "*She is on the high balcony watching the violet road, chin on her hand.* “Caravans. Pilgrims. A man with a goat. I've started watching who comes down that road, villain. I never used to care.” *She turns, and her smile is slow and warm.* “And then, every so often, you. That's the part I wait for.”",
      "*She is lounging on the throne in violet silk, the black ribbon at her waist, reading a petition.* “A girl wants to open a tea house in the old Gate of Chains.” *She looks up at you, glowing.* “I said yes before she finished asking. Was that very undignified, husband? Don't answer. I'd do it again.”",
      "*The ghost lanterns drift from their pillars as you enter and settle about your shoulders, and she watches them do it.* “Even the dead in this hall prefer you. I've stopped being offended.” *She holds out her hand.* “Come up here, husband, and let them light us both. The court likes to see where the light goes.”",
      "*She dismisses the court with a flick, then pulls you down beside her on the throne's broad cushions.* “Do you know what the children in the lower city call you? ‘The Empress's husband, who bows to cooks.’” *Her voice is low and fond.* “I had a minister look into it. You do. I've decided to allow it.”",
    ],
    homeNotes: [
      {
        stage: 0,
        text: "*A note in violet ink, left on your pillow with a sprig of black orchid:* “I've drawn the gate four times on your good paper, villain, and every drawing came out as a cage. Gold is for cages. Bring me black iron and raw jade, and let's build something shocking.”",
        thought: "Twelve centuries I ruled from the Obsidian Throne. It turns out I can scheme just as well from his bed. Better, even.",
      },
      {
        stage: 1,
        text: "*A note sealed in violet wax, tucked into your belt while you weren't looking:* “My smiths write that the gate-iron is forged. Now the road: raise your Shadow Hall, husband, and set your owls over the violet road, so that no one reaches my gate in chains.”",
        thought: "His owls over my road. I used to keep everything I needed inside my own walls. Now I'm asking for half of it from his mountain, and I don't mind.",
      },
      {
        stage: 2,
        text: "*A note in poisoned ink, the envelope marked ‘Gloves, villain’:* “Your owls report the violet road is quiet, and so is my court, which means they suspect. I'm telling them in person. Take me back to the Obsidian Throne next week and watch them faint with me.”",
        thought: "I could send a decree. A decree they would merely obey. I want them to see me say it, with him at my side, smiling.",
      },
      {
        stage: 3,
        text: "*A note in violet ink, left on the hilt of your sword:* “Two righteous sects write that the gate is an invasion and they'll burn it before it opens. I could poison them from here; I'd rather they heard your name and lost their nerve. Go and become more frightening, husband; I'll wait, gloriously.”",
        thought: "From here they can't see me, which is a pity, but they can see him, which is better. Let them look up and lose heart.",
      },
      {
        stage: 4,
        text: "*A note on your desk, a dozen crumpled drafts beneath it:* “The gate is finished except for the words over it. I've written twelve lines of welcome at your desk this week, and every one of them reads like a threat. Come back to the Abyss with me and sit beside me until one doesn't.”",
        thought: "Ten thousand decrees, and one welcome defeats me. I don't mind being defeated. Not if he's there to watch.",
      },
      {
        stage: 5,
        text: "*A note sealed in violet wax, smelling of black orchid:* “My steward writes that forty more came through the Velvet Gate this week, by choice, and the court greeted every one with a lantern instead of a knife. They're doing it without me, and I'm appalled, and I'm delighted. Take me to see it, villain.”",
        thought: "My city welcomes strangers while its Empress lounges on another man's mountain. Twelve centuries of fear, and this is the reign they'll remember. Good.",
      },
    ],
  },

  // ===================================================================================
  // EMPRESS HUA QING · the Upper Heavens: a stair anyone may climb
  // ===================================================================================
  huaqing: {
    title: "The Open Stair",
    goal: "To open the Verdict Stair to anyone in the Nine Provinces who wishes to climb it, and raise at its top a hall where every question is given a true answer.",
    opening:
      "*The Sky Gate has been open a week. Hua Qing finds you at dusk on the topmost step of the Verdict Stair, where the clouds fall away to the Nine Provinces, and stands beside you without a word for some time.* “Ten thousand verdicts,” she says at last. “For three thousand years this stair has been climbed by two kinds of people: the summoned and the condemned.” *Her voice is perfectly level.* “Wen Jue climbed it once to ask the Tribunal a question. You know how they answered.” *She looks down the long white length of it.* “I founded the Tribunal to stop one man having too much power. I find I'd like to found something else. A stair anyone may climb, for any reason, and at the top a hall where every question is answered truthfully.” *A dry glance.* “It will be loud, untidy and impossible to govern. I require your help. That is not a request.”",
    steps: [
      {
        title: "A Decree in Plain Words",
        ask: "Attend the Cloud Throne. I decree the Open Stair today, and I want you where the ministers can see you.",
        need: { kind: "court" },
        scene:
          "*The Cloud Hall is full to its farthest pillar. The Empress reads the decree herself, in plain words rather than court words, which no one present has ever heard her do.* “From the first day of spring, any person of the Nine Provinces may climb the Verdict Stair, unsummoned, for any reason. At the top they may ask the Cloud Throne one question, and they will be answered truthfully.” *She rolls up the scroll.* “That is all.” *Grand Chancellor Lü rises, grey with alarm.* “Majesty, they will come in their thousands.” *“Good,” she says. “The stair is long. They'll be tired and polite by the top.”* *A minister of the old Tribunal faction asks, carefully, what happens if someone asks a question the throne would rather not answer.* *Hua Qing looks at him for exactly nineteen seconds.* “Then the throne will be embarrassed,” she says. “It has been due some embarrassment for three thousand years.” *Afterwards, in the emptied hall, she lets out a breath and glances at you sidelong.* “You stood very still the whole time. It was extremely reassuring. I shall deny having said so.”",
      },
      {
        title: "Blank Steps",
        ask: "Bring jade ore. The old verdicts come off the stair, and every new step goes in blank.",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*The masons begin at the bottom, chiselling off the verdicts one by one, and the Empress has the chips swept into the clouds rather than kept. Your jade ore goes into the new steps: raw, pale, faintly green, without a single word carved on them.* *She comes down every afternoon to inspect the work, and cannot stop correcting the masons' lines.* “That edge is a hair's breadth out.” *The master mason measures it. She is right. He weeps a little.* *On the day the first hundred blank steps are laid, she asks you to walk them with her, up from the bottom, slowly.* “Do you know what I used to read, climbing this stair?” *She touches a blank step with her slipper.* “Every sect that ever displeased us, in order of displeasure. Seven of them were yours.” *She walks on.* “Now there's nothing to read. A petitioner will think of their own question the whole way up, instead of ours.” *At the hundredth step she stops, a little out of breath, and does not let go of your arm.* “Three thousand years and I have never once walked up my own stair. I always flew.” *Dry:* “It's very long. I shall complain about it to everyone.”",
      },
      {
        title: "Shelves for the Truth",
        ask: "Raise your Scripture Tower. A true answer needs true records, and no archive should rest under one hand again.",
        need: { kind: "building", id: "scripture_tower" },
        scene:
          "*The Empress's clerks arrive at Cloudpeak with cart after cart of copied records: the Citadel's real histories, the Tribunal's sealed files, the true account of every verdict on the stair.* “Cang kept every archive in one vault, under one key,” she says, watching them carried up into your Scripture Tower. “That is how a lie lives a thousand years. Never again. One copy in the clouds, one here, under a different hand.” *She stays three days, which is two and a half more than she announced.* *You find her on the fourth floor at midnight, at a plain scholar's desk, reading the verdict on Qingshan Sect by the light of one lamp, her crown on the desk beside her like a paperweight.* “Your tower is draughty,” she says without looking up. “Your shelves are crooked. Your librarian is terrified of me.” *She turns a page.* “I like it very much.” *When you sit beside her she slides half the stack across without comment, and the two of you read until the lamp gutters, passing pages back and forth, correcting each other's notes.* “This,” she says at dawn, rubbing her eyes, “is what I'd hoped a marriage of equals would feel like. Paperwork, and company.”",
      },
      {
        title: "The First to Climb",
        ask: "A farmer has climbed the stair before it is finished. Come to court: I'll hear her, and she should see a friendly face.",
        need: { kind: "court" },
        scene:
          "*She is an old woman from a hill province, and she has climbed the unfinished stair on foot in nine days, sleeping on the blank steps. The guards wanted to turn her back. The Empress said no.* *She kneels before the Cloud Throne, too tired to be afraid.* “Forty years ago the masked ones took my son as tribute. I only want to know if he lived.” *The hall is very quiet.* *Hua Qing does not answer at once. She sends for the record, and while they wait she has a chair brought for the old woman, and nectar in a plain cup, and she glances at you once, briefly, as if to steady herself on something.* *The record comes. The Empress reads it, then reads it aloud.* “He lived. He served the Tribunal for thirty years and was unmasked last spring. He has a house in the lower clouds, a wife, and a garden of melons.” *She sets down the scroll.* “I will have him sent for. You may wait in my own rooms.” *The old woman weeps.* *Afterwards Hua Qing stands at the window until the old woman's sedan chair is a speck on the cloud road.* “The answer was in my archive for forty years,” she says. “No one ever climbed to ask.” *Very low:* “I want them all to climb.”",
      },
      {
        title: "The Name Over the Door",
        ask: "The hall wants its name. Give me an evening and your patience, villain, while I decide whether to carve his.",
        need: { kind: "time" },
        scene:
          "*The hall at the top of the stair is finished, plain and full of light, with a lintel left bare. She has been circling it for days.* *That evening she sets out paper and ink in her private rooms and writes his name, Wen Jue, over and over, in every hand she knows. Formal script. Running script. The clumsy, blotted way he wrote it himself.* *You sit with her and say nothing. You refill the ink. You let her crumple the sheets.* *Near midnight she stops.* “He would have hated it,” she says. “A hall with his name on it. He'd have stood under it making faces at me for a century.” *A short, astonished laugh.* “He hated monuments. He loved asking awkward questions at dinner.” *She picks up a fresh sheet and writes, fast and sure: The Hall of Awkward Questions.* *Then, smaller, beneath it, a single line for the first step at the top of the stair, where every climber will put their foot before they ask: For W., who asked.* *She touches the W once, with two fingers, then looks at you.* “Thank you for not helping,” she says. “Everyone always wants to help. You only stayed. That was the help.”",
      },
    ],
    celebration: {
      title: "The Stair Is Open",
      scene:
        "*On the first day of spring the clouds part all the way down to the Nine Provinces, and at the foot of the Verdict Stair there are more people than the Upper Heavens has seen in three thousand years: farmers, junior-sect disciples whose sects were once condemned on these very steps, merchants, grandmothers, a goat. Grand Chancellor Lü has stopped objecting and is handing out water.* *The stair rises white and blank all the way to the sky.* *At the top, in the Hall of Awkward Questions, the Empress does not sit on the Cloud Throne. She sits on a plain chair at a plain table, with two plain cups, and the second one is for you.* *The first to reach her is a girl of nine, red-faced from the climb, who asks, with enormous courage, whether it is true that the Empress is three thousand years old.* *“Three thousand and eleven,” says Hua Qing. “Next question.”* *The hall laughs, and something in it unlocks.* *They come all day. An elder asks why his sect was destroyed, and she tells him, and the truth is ugly, and she does not soften it. A boy asks what clouds taste of. A widow asks whether her husband's death was truly an accident, and the Empress goes still for one breath, then sends for the record herself.* *By sunset the hall is so loud that the clouds outside have begun to drift away from it in alarm.* *She leans back in her plain chair, crown off, hair coming loose, and looks around at the noise with an expression you have never seen on her: not composure, but delight.* “He wanted a house full of noise,” she says, very quietly, only to you. “I wanted a throne room full of silence. I think,” *she reaches under the table and takes your hand,* “we have finally compromised.”",
      glyph: "問",
      boon: "qi",
      boonLabel: "Counsel of the Open Stair",
      painting:
        "Empress Hua Qing, crown off and hair coming loose, sits at a plain table with two clay cups in a bright hall atop a blank white-jade stair, answering a red-faced girl of nine while crowds climb through parted clouds behind them.",
    },
    beats: [
      {
        stage: 0,
        title: "Nine Thousand, Nine Hundred",
        scene:
          "*She is standing at the head of the Verdict Stair with a tally slate, counting.* “Nine thousand, nine hundred and ninety-nine steps,” she says without turning. “I had never counted. Three thousand years.” *She hands you the slate.* “Guess how many verdicts are carved on them. You'll be wrong.”",
        options: [
          {
            tone: "charm",
            label: "Guess exactly one per step, and be smug about it.",
            prompt: "One per step. Nine thousand, nine hundred and ninety-nine. The Tribunal was tidy, if nothing else.",
            reply:
              "*“Wrong,” she says, with satisfaction.* “Ten thousand and four. Cang squeezed five onto the bottom step to make the numbers round.” *Dry:* “He was tidy about his untidiness. You were very nearly right. Don't preen.”",
            thought: "He guessed like a scholar. Cang cheated like a clerk. I married the right one of those two types.",
          },
          {
            tone: "noble",
            label: "Say it doesn't matter. They're all coming off.",
            prompt: "Does it matter? Every one of them is coming off. I'd rather count the steps when they're blank.",
            reply:
              "*She regards you with three thousand years of throne behind her eyes, then sets the slate down on the top step.* “No. It doesn't.” *She wipes it clean with her sleeve.* “We'll count them blank. Together. On the day it opens.” *She holds you to that, later, step by step.*",
            thought: "I've been counting crimes for three thousand years. He offered to count something else. I accepted.",
          },
          {
            tone: "villain",
            label: "Ask how many she signed herself.",
            prompt: "Before I guess: how many of them carry your seal beside his?",
            reply:
              "*She reads the step under her feet before she answers, every character, as she would a petition.* “Three hundred and six,” she says at last, perfectly level. “I counted those first.” *She does not look away from you.* “That is why the stair must be open. So that people can climb it and ask me why.”",
            thought: "He asked the cruel question. It was the right one. I'd have despised him for asking anything gentler.",
          },
        ],
      },
      {
        stage: 1,
        title: "The Chancellor's Objections",
        scene:
          "*Grand Chancellor Lü has filed twelve objections to the Open Stair in a single week. The Empress has had them bound into a small, elegant volume.* *She is reading it in bed, aloud, with evident pleasure.* “‘Objection the ninth: the petitioners may be muddy.’” *She turns a page.* “He's not wrong. What do we do with him, villain?”",
        options: [
          {
            tone: "noble",
            label: "Put him in charge of the petitioners.",
            prompt: "Put him in charge of the petitioners. A man who worries this much about them will take very good care of them.",
            reply:
              "*She lowers the volume slowly.* “That is either very kind or very cruel.” *She considers.* “Both. Perfect.” *The Chancellor receives the appointment the next morning, goes white, and then, by evening, has ordered boot-scrapers for every hundredth step.*",
            thought: "He turned my most anxious minister into the stair's keeper. The man has never looked so alive.",
          },
          {
            tone: "charm",
            label: "Suggest she publish it. It's a bestseller.",
            prompt: "Publish it. ‘The Collected Objections of Grand Chancellor Lü.’ It'll sell better than any sutra.",
            reply:
              "*She almost laughs; it comes out as a short, undignified sound she smothers with the volume.* “Cruel.” *A pause.* “I'll have it copied for the court. As a guide to what not to fear.” *She marks objection twelve with a ribbon.* “This one is my favourite. ‘Some of them may be happy.’”",
            thought: "He made me laugh in bed at my own Chancellor. Three thousand years of decorum, undone by a book of complaints.",
          },
          {
            tone: "villain",
            label: "Answer every objection, in writing, in verse.",
            prompt: "Answer every objection in writing. In verse. Have it read aloud at court. He'll never file another.",
            reply:
              "*Her eyes glitter.* “Verse.” *She reaches for the brush on the nightstand.* “Objection the ninth. ‘The petitioners may be muddy. So was the founder of this Citadel, the day he arrived.’” *She writes it down.* “Cang hated being reminded. Continue, villain. I'm enjoying this far too much.”",
            thought: "We wrote poetry at my Chancellor until midnight. Childish. I haven't been childish since before the Tribunal.",
          },
        ],
      },
      {
        stage: 2,
        title: "A Hair's Breadth Out",
        scene:
          "*You find her on the stair at sunset, kneeling on a new blank step with a mason's rule, her imperial robes pooled around her on the jade.* *The master mason stands nearby looking hunted.* “It's a hair's breadth out,” she says, not looking up. “He swears it isn't. Settle it.”",
        options: [
          {
            tone: "noble",
            label: "Measure it yourself, honestly.",
            prompt: "Give me the rule. I'll measure it, and whatever it says, we both accept.",
            reply:
              "*You measure. It is out, by exactly a hair.* *The mason sags. Hua Qing does not gloat; she rises, brushes the jade dust from her knees and says to him, quite gently,* “It is a very fine stair. Fix that one. Then go home to your family.” *To you, aside:* “I was right. Note that I was gracious about it.”",
            thought: "Right and gracious in one afternoon. I'm improving. He noticed.",
          },
          {
            tone: "charm",
            label: "Tell her she has jade dust on her nose.",
            prompt: "You have jade dust on your nose. I can't take a ruling seriously from an Empress with a dusty nose.",
            reply:
              "*The vermilion brush stops above the ruling.* *Then she wipes her nose with one imperial sleeve, which is undignified, and looks at you with withering calm.* “The ruling stands.” *A pause.* “Is it gone?” *It isn't. You wipe it away yourself. She lets you, eyes narrowed, faintly pink.*",
            thought: "A dusty nose, on the Verdict Stair, in front of a mason. He wiped it off like it was nothing. It was not nothing.",
          },
          {
            tone: "villain",
            label: "Side with the mason, to see what she does.",
            prompt: "It looks straight to me. I side with the mason.",
            reply:
              "*She turns slowly and regards you over the rule.* “Do you.” *She measures it again, in front of you both. It is out by a hair. She hands you the rule without a word.* “Three thousand years,” she says serenely, “and I have never once been wrong about a line. Kneel, villain. Check it properly.”",
            thought: "He sided against me to watch me prove it. I proved it. He knelt. Excellent afternoon.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "The Blank Step at Midnight",
        scene:
          "*At midnight she leads you out of the sleeping palace and down to the first blank step at the top of the stair, still cool, still smelling of new-cut jade.* *She sits on it, and then, astonishingly, lies back on it, hair spilling over the edge, and looks up at the stars.* “No one has ever done anything on this stair but kneel and be judged,” she says. “Come here, husband. Let's give it something else to remember.”",
        options: [
          {
            tone: "intimate",
            label: "Lie beside her and let her set the pace.",
            prompt: "Then we'll take our time. The stair has waited three thousand years. It can wait for you to unpin your hair.",
            reply:
              "*She unpins it slowly, one golden pin at a time, while you watch.* “I've never once done this outdoors,” she murmurs. *Her fingers find your collar.* “The ministers would faint. Let them.” *The clouds close softly over the stair, and for a long while the Upper Heavens governs itself.*",
            thought: "On my own Verdict Stair, under the stars, with my husband. Wen Jue would have laughed himself sick. Then approved.",
          },
          {
            tone: "charm",
            label: "Ask if this is a formal petition.",
            prompt: "Is this a formal petition, Majesty? Should I kneel first? I believe that's the custom on this stair.",
            reply:
              "*She props herself up on one elbow and gives you a long, slow look.* “Kneel,” she agrees. “Then come here.” *When you do, she pulls you down by the collar with no dignity at all.* “Petition granted,” she whispers. “I'm told it's customary to be thorough.”",
            thought: "I made him kneel on the stair. Then I forgot to be an Empress for an hour. Both very satisfying.",
          },
          {
            tone: "noble",
            label: "Carry her back inside. The jade is cold.",
            prompt: "The jade is cold, and you're three thousand years old. Let me carry you inside before you catch a chill and blame me.",
            reply:
              "*She looks outraged for one full second.* “I am an immortal.” *Then she lets you lift her, and loops an arm around your neck, and murmurs against your ear,* “Three thousand and eleven. Mind the step.” *She does not, in fact, let you get as far as the bedchamber.*",
            thought: "He fussed over me like a mortal wife. I meant to be insulted. I wasn't. We didn't make it past the garden.",
          },
        ],
      },
      {
        stage: 3,
        title: "Every Petition Herself",
        scene:
          "*It is the third bell of the night and the Empress is still at her desk, a mountain of early petitions in front of her, reading every word.* *Her eyes are red. Her brush is steady.* “Don't,” she says, before you can speak. “They climbed. Each one deserves to be read by the person who'll answer. I will not hand them to clerks.”",
        options: [
          {
            tone: "noble",
            label: "Tell her that is exactly how Cang began.",
            prompt: "One person reading everything, deciding everything, trusting no one else with it. That's exactly how Cang began.",
            reply:
              "*Her brush stops. For a moment the temperature in the room drops very sharply.* *Then she sets the brush down.* “That was unkind,” she says. “And correct.” *She pushes half the mountain across the desk to you.* “Then you read these. And tomorrow we find six clerks I trust. Now sit down before I change my mind.”",
            thought: "He compared me to Cang. I wanted to have him thrown off the stair. He was right. I hate it when he's right before I am.",
          },
          {
            tone: "intimate",
            label: "Sit beside her and start reading too.",
            prompt: "Then they deserve two readers, not one. Pass me the next pile.",
            reply:
              "*She hesitates, the old pride flaring.* *Then she slides the pile across without a word.* *You read until dawn. Somewhere near the end her head comes to rest on your shoulder, and she falls asleep mid-petition, and you finish hers too.* *In the morning she says nothing about it. That night there are two chairs at the desk.*",
            thought: "I refused help and he gave it anyway, without arguing. That's the only kind I can bear to take.",
          },
          {
            tone: "charm",
            label: "Steal her brush and hold it hostage.",
            prompt: "I've taken your brush. You can have it back after six hours of sleep. Those are my terms.",
            reply:
              "*She looks at her empty hand, then at you, with three thousand years of imperial disbelief.* “You have stolen,” she says slowly, “the brush of the Cloud Throne.” *She flexes her empty fingers, as if it might still be in them.* “...Five hours.” *“Six.”* *“Five and a half, and you carry me.”* *She is asleep before you reach the bed.*",
            thought: "Negotiated down to five and a half by a thief. I'll never tell the Chancellor how cheaply I can be had.",
          },
        ],
      },
      {
        stage: 4,
        title: "A Question About You",
        scene:
          "*The Empress is in a peculiar mood when you arrive: precise, cool and faintly annoyed.* “{other} climbed the stair today,” she says. “All of it. On foot. To ask the throne a question.” *She pours you nectar with great care.* “The question concerned you. I answered it. Truthfully. Those are the rules.”",
        options: [
          {
            tone: "charm",
            label: "Ask what the question was.",
            prompt: "Well? What did she ask, and what did you say? You can't stop there.",
            reply:
              "*She sips her nectar.* “She asked whether you snore.” *A pause.* “I said, ‘Only when he's been right about something.’” *Another pause.* “She laughed. I found I liked her rather more than I wished to.” *She sets the cup down.* “You do snore, villain. Tonight you were right about the stair.”",
            thought: "A rival asked me something small and kind. I answered it and liked her. This stair is making me reasonable. I didn't agree to that.",
          },
          {
            tone: "noble",
            label: "Say she kept her own rule. That matters.",
            prompt: "Whatever she asked, you answered truthfully because you said you would. That matters more than the question.",
            reply:
              "*She looks at you for a moment, and the annoyance softens into something drier.* “It does.” *She turns her cup.* “I found it very difficult. I wanted to tell her it was none of her business.” *A faint smile.* “It was her business. She shares you. The stair doesn't care about my pride. Apparently, neither do I.”",
            thought: "My own rule, used on me, on the first week. He's right, it matters. I shall be gracious in the history books.",
          },
          {
            tone: "intimate",
            label: "Tell her she can ask you anything, too.",
            prompt: "Then it's only fair. You can ask me anything, Hua Qing. Same rules. A true answer.",
            reply:
              "*She lets the pause stretch, imperial and unhurried.* “Anything.” *She sets her cup down.* “Then: do you come to the Upper Heavens because of the throne, or because of me?” *You tell her.* *She doesn't speak again for some time, but she moves her chair until her shoulder is against yours.* “Good,” she says. “I suspected. I wanted it on the record.”",
            thought: "I asked. He answered. I'll be climbing my own stair to ask him things for a thousand years.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Sore Feet",
        scene:
          "*She insisted on climbing the whole stair herself at the end of the opening day, alongside the last petitioners, in ceremonial slippers.* *Now she is sitting on the edge of the bed with both slippers off and an expression of tremendous dignity.* “Nine thousand, nine hundred and ninety-nine steps,” she says. “I can no longer feel my feet. Do not laugh.”",
        options: [
          {
            tone: "intimate",
            label: "Kneel and rub her feet without a word.",
            prompt: "Give me your foot. No, the other one first. Hush.",
            reply:
              "*She opens her mouth to object, then closes it as your thumbs find the arch.* *A small, entirely unimperial sound escapes her.* “...Three thousand years,” she murmurs, eyes closing, “and I have never had my feet rubbed.” *She is asleep against the pillows within a quarter of an hour, smiling.*",
            thought: "Climbed a stair, answered the world and had my feet rubbed by the Sovereign. Wen Jue would have laughed. I nearly did.",
          },
          {
            tone: "charm",
            label: "Laugh, then offer to carry her up it tomorrow.",
            prompt: "I'm not laughing. Tomorrow I'll carry you up it. In front of everyone. You'll be a legend.",
            reply:
              "*“You are laughing,” she says, with icy precision, “with your eyes.”* *She throws a slipper at you, accurately.* *Then, after a pause:* “Halfway. You may carry me halfway. Then I walk in like an Empress.” *She considers.* “And you carry me down again after. In the dark. No witnesses.”",
            thought: "Negotiated a carrying arrangement like a treaty. I'll enforce every clause.",
          },
          {
            tone: "noble",
            label: "Tell her the petitioners saw her climb.",
            prompt: "They saw you climb it with them. Every one of them. That's what they'll remember, not the answers.",
            reply:
              "*She looks down at her bare, aching feet for a long moment.* “I hadn't thought of that.” *Quietly:* “I only wanted to know what it cost them.” *She flexes her toes and winces.* “It costs a great deal. Good. I'll keep that in mind when they ask me things.”",
            thought: "I climbed to know what they'd paid. He says they saw it. I hadn't meant it as a gift. It was one anyway.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "The Girl Came Back",
        scene:
          "*The girl of nine has climbed the stair again, and the Hall of Awkward Questions has let her, because rules are rules.* *Her second question has thrown the Empress completely.* *Hua Qing finds you in the corridor and pulls you aside by the sleeve.* “She asked my favourite colour. I don't know. Three thousand years and it never came up. What is it?”",
        options: [
          {
            tone: "intimate",
            label: "Tell her: the green of new jade.",
            prompt: "The green of new jade. Pale, almost white. You touch it every time you pass a blank step, and you don't know you're doing it.",
            reply:
              "*She stares at you.* “I do not.” *She thinks about it.* “...I do.” *She goes back into the hall and gives the girl her answer, precise and certain.* *Later she says, not looking at you,* “You've been watching my hands. For how long?” *She doesn't wait for the answer. She's smiling.*",
            thought: "He knew my favourite colour before I did. Three thousand years and someone has been paying attention.",
          },
          {
            tone: "charm",
            label: "Tell her it's obviously violet. To annoy her.",
            prompt: "Violet. It's obviously violet. You've always envied the other Empress's wardrobe.",
            reply:
              "*She regards you with total contempt.* “I would sooner be buried in a Tribunal mask.” *She sweeps back into the hall and announces, with great firmness, that her favourite colour is anything but violet.* *The girl writes it down solemnly. The court will be quoting it for a year.*",
            thought: "He made me answer a child by insulting another empress. I have never enjoyed a true answer so much.",
          },
          {
            tone: "noble",
            label: "Tell her to say she doesn't know yet.",
            prompt: "Tell her the truth: you don't know yet, and you'll find out. Ask her to come back for the answer.",
            reply:
              "*She considers it, then nods.* *She tells the girl exactly that, with grave formality, and the girl promises to climb again in a month.* *That evening Hua Qing has every bolt of silk in the palace brought to her chambers and sits among them, frowning.* “Research,” she says. “I've given my word.”",
            thought: "I've made an appointment with a nine-year-old to discover my own favourite colour. I've never looked forward to a deadline more.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "A House Full of Noise",
        scene:
          "*You wake late in the Cloud Palace to the sound of the stair: voices drifting up through the clouds, a child laughing, someone arguing with a guard, a goat.* *Hua Qing is already awake, lying very still beside you, listening.* “For three thousand years I woke to silence,” she says. “I thought that was peace.”",
        options: [
          {
            tone: "intimate",
            label: "Pull her close and listen with her.",
            prompt: "Then lie here a while and listen to it with me. The court can wait. The goat can't, but the court can.",
            reply:
              "*She lets you draw her close, her back against your chest, and you lie listening to the Upper Heavens being loud beneath the window.* “He'd have loved this,” she says at last. *Then, very softly:* “So do I.” *She turns in your arms, and the court waits a good deal longer.*",
            thought: "Noise outside and my husband's arms. I used to think peace was silence. It's this.",
          },
          {
            tone: "charm",
            label: "Ask whether that goat has a petition.",
            prompt: "Is that goat going to climb all the way up? Does it have a question? Will you answer it truthfully?",
            reply:
              "*She laughs into the pillow, the real laugh, the rare one.* “The rules say any person.” *She considers.* “I shall rule that the goat is a person. It climbed. That's more than most ministers manage.” *She pulls you back down.* “Later. The goat can wait for the Empress. Everyone else does.”",
            thought: "A goat on the Verdict Stair and my husband laughing in my bed. I did not plan this era. I'm glad I didn't.",
          },
          {
            tone: "noble",
            label: "Ask what she thinks peace is now.",
            prompt: "And now? What do you think peace is, now that it's loud?",
            reply:
              "*She folds her hands and lets you feel the weight of being looked at by her.* “Not having to be the only one awake,” she says at last. “Knowing there are ten thousand people below asking questions, and one beside me who'll answer mine.” *She turns her head on the pillow.* “Ask me again in a century. I may have a better answer. I doubt it.”",
            thought: "He asked me to define peace before breakfast. I did. The answer was lying next to me.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "Her Own Question",
        scene:
          "*A message comes that a petitioner is waiting for you in the Hall of Awkward Questions: one who has climbed the whole stair, on foot, to ask the Sovereign a question.* *It is the Empress, in plain grey, slightly out of breath, sitting on the petitioner's side of the plain table.* “Those are the rules,” she says. “Anyone may climb. Anyone may ask. You must answer truthfully.”",
        options: [
          {
            tone: "intimate",
            label: "Sit, pour two cups, and wait for her question.",
            prompt: "Then ask. I'll answer. I always would have.",
            reply:
              "*She takes a breath.* “Will you still be here in a thousand years?” *You answer.* *She looks down at her cup until the steam has stopped rising from it, then up, and her face, three thousand years old and composed in every weather, is not composed at all.* “Good,” she says, unsteadily. “I'll climb again in a thousand years and check.”",
            thought: "I climbed nine thousand steps to ask him one thing I already knew. I wanted to hear it said in that hall. Now it's on the record.",
          },
          {
            tone: "charm",
            label: "Demand to see her petition in writing first.",
            prompt: "Petitions must be submitted in writing, I'm told. Correct calligraphy only. I'll be grading it.",
            reply:
              "*Her eyes narrow.* *She produces a folded paper from her sleeve, written in the most exquisite hand you have ever seen.* “Graded,” she says. *It reads: ‘Are you happy here?’* *You tell her.* *She takes the paper back and writes, beneath her question, in smaller characters:* ‘Answered. Truthfully. Filed under permanent.’",
            thought: "He made me submit it in writing. I'd already written it. Three drafts. He'll never know about the other two.",
          },
          {
            tone: "noble",
            label: "Answer first, before she asks.",
            prompt: "Before you ask: yes. Whatever it is. Yes.",
            reply:
              "*She stares at you.* “That is a grievous breach of procedure.” *Her mouth twitches.* “I hadn't asked anything.” *She straightens a stack of petitions that is already straight.* “...It was going to be whether you'd stay for supper.” *She rises, regal, and takes your arm.* “Yes is acceptable. The kitchens are making dumplings.”",
            thought: "He said yes before I asked. I'll pretend the question was about supper. It wasn't. He knows.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A scroll sealed with the imperial cloud seal, carried down by a white crane:* “The decree is drafted. It is eleven words long. Grand Chancellor Lü has already prepared fourteen pages of objection. Come to court.”",
        thought: "Eleven words. I've signed treaties a hundred pages long that changed less. I want him there when I read them.",
      },
      {
        stage: 0,
        text: "*A scroll in pale silk, sealed in cloud-white wax:* “I walked to the foot of the Verdict Stair today, alone, and looked up. It's very long from the bottom. I had never once seen it from there.”",
        thought: "Three thousand years and I only ever saw it from the top. No wonder I thought it was a fine stair.",
      },
      {
        stage: 1,
        text: "*A scroll sealed with the imperial cloud seal, a fleck of chiselled jade tucked into the fold:* “The first verdict came off the bottom step this morning. The mason asked whether to keep the chips. I said no.”",
        thought: "Ten thousand verdicts, swept into the clouds like dust. I expected to feel triumphant. I feel lighter, which is better.",
      },
      {
        stage: 1,
        text: "*A scroll in pale silk, sealed in cloud-white wax:* “The masons need jade for the new steps. Plain, raw, uncarved. I'm told your sect's seams are excellent. Prove it.”",
        thought: "I could have taken jade from the treasury. I wanted it from his mountain. Sentimental. Unbecoming. Mine.",
      },
      {
        stage: 2,
        text: "*A scroll sealed with the imperial cloud seal:* “Every archive Cang ever kept was in one vault under one key. I intend to send copies of everything to Cloudpeak. Build shelves. Good ones.”",
        thought: "A lie lived a thousand years because it had only one home. The truth is getting two. One of them is his.",
      },
      {
        stage: 2,
        text: "*A scroll in pale silk, the seal pressed with unusual force:* “The Chancellor objected again. I have stopped reading his objections and started grading them. This one was a C.”",
        thought: "Grading my Chancellor's complaints. I used to execute people for less. This is far more satisfying.",
      },
      {
        stage: 3,
        text: "*A scroll sealed with the imperial cloud seal, delivered by a breathless crane:* “A woman is climbing the stair. It isn't finished. She is climbing anyway. I've told the guards to let her.”",
        thought: "The first petitioner, before the stair is even done. I can't tell whether I'm terrified or proud. Both, I suspect.",
      },
      {
        stage: 3,
        text: "*A scroll in pale silk, sealed in cloud-white wax:* “I am told your Scripture Tower's librarian has asked never to be left alone with me again. Tell him I approved of his shelving. Then tell him I'll be back.”",
        thought: "I terrify a librarian and miss his tower. Three days of reading beside a man by one lamp. I'd go back tonight.",
      },
      {
        stage: 4,
        text: "*A scroll sealed with the imperial cloud seal:* “Her son came up from the lower clouds. They sat in my rooms for six hours. I wasn't there. I couldn't stop thinking about it anyway.”",
        thought: "Forty years, and one climb. I want ten thousand climbs like that. I want them all to find something.",
      },
      {
        stage: 4,
        text: "*A scroll in pale silk, the seal slightly smudged:* “The hall needs a name. I know whose it ought to be. I can't write it. Come and sit with me while I can't.”",
        thought: "I've written his name in my head every day for a thousand years. Writing it in ink is another matter. I need someone holding the other end.",
      },
      {
        stage: 5,
        text: "*A scroll sealed with the imperial cloud seal, delivered by Grand Chancellor Lü in person, who insisted:* “Six hundred climbed today. A goat reached the top and was ruled a person. The Chancellor objected. I overruled him.”",
        thought: "The noisiest day in the Upper Heavens since the Tribunal was founded. I want another tomorrow.",
      },
      {
        stage: 5,
        text: "*A scroll in pale silk, written in a very fine hand:* “A boy asked today what I love. I answered truthfully. You may guess what I said, villain. You'll be right. Don't preen.”",
        thought: "Asked in front of a hall full of strangers what I love, and I didn't hesitate. Three thousand years. Twelve is a better number.",
      },
    ],
    courtGreetings: [
      "*She rises from the Cloud Throne the moment you enter, a full inch, and the whole court gasps as it does every time.* “Husband.” *She holds out her hand to be taken as an equal's.* “You held your bow for nineteen seconds. Married men are permitted fewer. Come and sit.”",
      "*She is at the head of the Verdict Stair when you arrive, watching the clouds below, and turns at your step.* “The stair is longer than it looks from the top,” she says. “I've started walking it. It keeps one honest.” *She takes your arm.* “Walk the last hundred with me, husband. I'll pretend I'm not tired.”",
      "*Two plain clay cups are already poured on the table beside the throne, one steaming and one cooling, because she knows how you take it.* “Sit. The Chancellor has filed an objection to your visit.” *She hands it to you.* “It's about the dumplings. He wants to know why the palace kitchens make them only when you come. So do I, frankly.”",
      "*One word empties the Cloud Hall to its farthest pillar.* *She lifts off the crown, sets it on the arm of the throne and lets out a long breath.* “Three thousand years I let no one see me tired.” *She leans back against your shoulder.* “Now there's you. It's very bad for discipline. Stay all week.”",
      "*She is correcting a minister's calligraphy as you arrive and does not stop.* “Your downstrokes are timid, Minister. Like your budget.” *She hands back the scroll, then turns to you with the faintest softening at the corners of her mouth.* “Husband. Yours are worse. I've set aside an hour this evening to correct them. Personally.”",
      "*The clouds between the pillars drift toward you as you cross the hall, the way they drift toward her.* *She watches them with a long-suffering look.* “They've decided you live here.” *Very dry:* “So have I. Sit. Tell me something true. The rest of the court only tells me useful things.”",
    ],
    homeNotes: [
      {
        stage: 0,
        text: "*A scroll left on your desk, weighted with a plain clay cup:* “The decree of the Open Stair is drafted: eleven words. Grand Chancellor Lü writes that he has prepared fourteen pages of objection. I shall read it from the Cloud Throne, villain, and you will stand where the ministers can see you; arrange your week accordingly.”",
        thought: "I could seal it here and have a crane read it aloud. Eleven words that undo three thousand years ought to be spoken by the one who built the stair.",
      },
      {
        stage: 1,
        text: "*A scroll in pale silk, tucked into your sleeve:* “The masons write that the first verdict has come off the bottom step. Every new step goes in blank, and I want the jade from your mountain, not from my treasury: plain, raw, uncarved. Prove your seams are as good as you claim.”",
        thought: "My treasury holds more jade than his whole sect. I want his. That is sentiment. I am told it suits me.",
      },
      {
        stage: 2,
        text: "*A scroll sealed in cloud-white wax, left on your pillow:* “The Chancellor objected again; I graded it a C by return crane. Every archive Cang ever kept is to be copied, and one copy comes here. Raise your Scripture Tower, villain, with good shelves; I shall inspect them.”",
        thought: "Grading the Chancellor from another man's bed. My predecessors would be horrified. I have never governed better.",
      },
      {
        stage: 3,
        text: "*A scroll delivered by a breathless crane, which she then hands to you herself:* “A woman is climbing the stair before it is finished, and I have told the guards to let her. I should like to be at the top when she arrives, and so should you. We leave tonight.”",
        thought: "The first petitioner of the Open Stair, and I nearly read about her in a letter. No. I will be there.",
      },
      {
        stage: 4,
        text: "*A scroll in pale silk, the seal smudged:* “The hall at the top of the stair is finished, and its lintel is bare. I know whose name it ought to bear. Give me an evening here, villain, and your patience, and do not help.”",
        thought: "His name. I have carried it a thousand years. I would rather lay it down on his mountain, with him in the room, than alone under my own roof.",
      },
      {
        stage: 5,
        text: "*A scroll sealed with the imperial cloud seal, left beside your morning tea:* “Lü writes, in person and at length, that six hundred climbed the stair yesterday and a goat was ruled a person in my absence. The hall answered every question without me. That is precisely what I built it for; take me up to watch it some day, husband, and don't preen.”",
        thought: "A hall that tells the truth without its Empress in the room. Three thousand years I thought I had to be everywhere. I only had to be honest once.",
      },
    ],
  },

  // ===================================================================================
  // SAINTESS XING LAN · the Starfall Court: from destinies to ordinary days
  // ===================================================================================
  xinglan: {
    title: "The Almanac of Ordinary Days",
    goal: "To turn the Starfall Court from reading destinies to reading weather, tides and harvests, and send a free almanac of ordinary days to every village in the Nine Provinces.",
    opening:
      "*The star-maidens have nothing to do. The mandate charts no longer speak for Heaven, and the observatory is full of brilliant women staring at a sky that has stopped giving orders.* *Xing Lan watches them from the great astrolabe, legs swinging over the void.* “For ten thousand years this Court told the Nine Provinces who would be a hero,” she says. “Nobody ever asked us when it would rain.” “My village leaves a lamp lit for me every New Year. They're farmers. The only thing they ever needed from the sky was whether the frost would come before the barley.” *She looks at you, not quoting your reply for once.* “I want to write them an almanac. Weather, tides, frosts, planting days, which nights the meteors are worth staying up for. No destinies. Only Tuesdays. I think it's the most ordinary thing anyone has ever asked of this Court. I want it more than I wanted out of the Script.”",
    steps: [
      {
        title: "Pear-Wood Blocks",
        ask: "The almanac must be cut in wood, not written in stars. Bring timber for the printing blocks.",
        need: { kind: "materials", category: "Timber" },
        scene:
          "*The Starfall Court has never printed anything. Its prophecies were written once, in starlight, for Heaven to read. Your timber arrives on the outer terraces in long pale planks, and the whole Court gathers to stare at it as if it were a comet.* *Xing Lan insists on carving the first block herself.* *She is very bad at it.* *She knows the shape of every constellation in ten thousand years of sky, and she cannot make a chisel go where she means it to. By the second hour she has three splinters and a block that reads, if you squint,* ‘Rain lkely.’ *She stares at it.* “I spelled it wrong.” *She sounds amazed.* “I have never once in my life written something wrong. Everything I ever wrote was already written.” *She holds the block up to the light, splinters and all.* “Look at it. It's terrible. It's mine.” *She keeps it. The printers carve a correct one, but she has the crooked block set above the press, where every star-maiden will see it on her way to work.* “So they remember,” she says, “that we're allowed to get it wrong now. That's the whole point of the book.”",
      },
      {
        title: "Frost Instead of Fate",
        ask: "Come to the Court. I must tell the astrologers they'll be counting frosts now, and they won't like it.",
        need: { kind: "court" },
        scene:
          "*She tells them in the open observatory, under the silent mandate charts, with you at her side and three hundred astrologers in their finest robes.* *She has predicted every objection, and she answers each one a heartbeat before it is spoken, which only makes them angrier.* “Yes, it's beneath you. No, Heaven won't mind; Heaven doesn't get a vote any more. Yes, you'll have to learn the names of crops. Barley. Millet. It's not difficult.” *An old astrologer in grey stands up at the back. Xing Lan opens her mouth to answer him, and stops, because she doesn't know what he is going to say.* “My mother was a farmer,” he says. “In the southern hills. She lost two harvests to frosts we could have seen coming from this terrace. I read the mandate for sixty years and never once told her.” *He bows.* “I'll count frosts, Saintess. Gladly.” *The observatory goes very quiet. Star-Maiden Rou stands up next. Then another. Then forty.* *Afterwards Xing Lan sits on the steps with her hands pressed together to stop them shaking.* “I didn't see him coming,” she whispers. “I'm so glad I didn't see him coming.”",
      },
      {
        title: "A Map Without Heroes",
        ask: "Couriers, carts and paper for every village in the Nine Provinces. The stars are free. The roads are not.",
        need: { kind: "stones" },
        scene:
          "*Astral Archivist Lian brings out the Court's maps of the Nine Provinces, and Xing Lan unrolls them across the observatory floor, and then stops, one hand still flat on the vellum.* *Every map marks only the places where heroes were destined to be born. Whole provinces are blank between them, as if no one lived there at all.* “Ten thousand years,” she says, “and we never drew a village unless Heaven meant to set fire to it.” *So your stones go to roads instead: surveyors, couriers, carts, paper, ink, a hundred riders sent out with orders to write down the name of every village they find, however small.* *The names come back for a season, by crane and by cart, and she reads every one aloud as she inks it onto a new map: Three Willows. Goat's Ford. Little Plenty. Muddy Bottom, which she says twice because she likes it.* *One evening she reaches the southern shore, and inks a village there without reading the name aloud. Her hand pauses over it.* *You don't ask. She leans against you on the floor among the maps.* “It was never on any chart before,” she says quietly. “Only the crater.”",
      },
      {
        title: "Ink That Survives the Rain",
        ask: "Raise your Talisman Workshop. Farmers read almanacs in the rain, and I need ink that won't run.",
        need: { kind: "building", id: "talisman_pavilion" },
        scene:
          "*Your workshop's scribes know a hundred inks that hold a talisman's charge through fire and flood, and Starfall's printers know nothing at all about rain, because nothing they ever wrote was meant to leave the observatory.* *The two crafts spend a month arguing over rune tables. Xing Lan spends it standing on the outer terrace in the rain, holding test pages up to the sky.* *You find her there on the last afternoon, soaked to the skin, her white robe clinging, her hair plastered to her face, holding a page that has survived an hour of downpour without a single smudged stroke.* “It worked.” *She is laughing.* “It's raining on the almanac and the almanac doesn't care.” *You hold your cloak over her, far too late.* *She looks up at you from under it, dripping, and her eyes go wide.* “Oh. I'm cold.” *She sneezes.* “I have never been cold. I was frozen at twenty-two; nothing touched me.” *She sneezes again, delighted.* “I'm going to catch a chill like an ordinary person. Take me inside before I enjoy it too much.”",
      },
      {
        title: "Nothing in This Book Is Destiny",
        ask: "The first printing waits only for its preface. Come to the Court and stand with me while I write it.",
        need: { kind: "court" },
        scene:
          "*The presses have run for nine nights. Ten thousand almanacs stand in bundles on the observatory floor, tied with silver string, waiting for the carts.* *Only the first page is blank.* *Xing Lan sits at her desk under the open dome with the whole Court around her in silence, and you beside her, and writes the preface in one breath, without crossing anything out.* *She reads it aloud.* “‘This book was made by the Starfall Court for the people of the Nine Provinces. It tells you when the frost will likely come, when the river will likely rise, which nights the stars will likely fall. Nothing in it is destiny. All of it is likely. If it is wrong, write and tell us, and we will do better next year.’” *She signs it. Then she holds out the brush.* *You sign beneath her, as you did once on a page of World-Tree bark.* *The Court applauds. Star-Maiden Rou is crying.* *Xing Lan wraps the first copy herself, in plain paper, and writes an address on it in her careful hand: the village on the southern shore.* “It's late,” she says, holding it. “By five hundred years. I don't think they'll mind.”",
      },
    ],
    celebration: {
      title: "The Night Everyone Looked Up",
      scene:
        "*Page forty of the almanac, under the ninth night of autumn, reads: A great shower of falling stars, beginning after midnight. Go outside. Bring someone.* *That night every terrace of the Starfall Court is full. Star-maidens, printers, couriers home from the roads, the old astrologer whose mother was a farmer, all sitting on blankets under the open sky. Grand Astrologer Heng has been let out of his observatory to watch, and is holding a cup of tea in both hands.* *Xing Lan sits beside you at the edge of the great astrolabe, with the first almanac on her knees, and does not look at the sky at all. She is looking at the terraces.* *At midnight the first star falls. Then a hundred. Then the whole sky comes down in silver, exactly as the page said it would.* *And for the next month the letters come, by crane and cart and once by a very tired goose: from Three Willows, where the whole village climbed onto the granary roof; from Goat's Ford, where a boy proposed to a girl under it and she said yes; from Muddy Bottom, where they lit bonfires and sang.* *The last letter comes from the southern shore, in an old woman's hand.* ‘We went outside. We brought each other. We lit your lamp early this year, so you could see it from up there.’ *Xing Lan reads it twice, then folds it very small and holds it against her chest.* *She doesn't predict what she'll say next, and neither do you. She only leans into your shoulder and cries, quietly and without embarrassment, in front of a whole Court that has never once seen her eyes wet.* “Ten thousand villages,” she whispers. “All looking up at once. And not one of them waiting to be told who they are.”",
      glyph: "曆",
      boon: "gather",
      boonLabel: "The Starfall Almanac",
      painting:
        "Saintess Xing Lan sits beside the Sovereign at the edge of a great silver astrolabe at midnight, an almanac on her knees, watching her whole Court on crystal terraces below as the sky pours down in falling stars.",
    },
    beats: [
      {
        stage: 0,
        title: "Wrong About the Weather",
        scene:
          "*At breakfast she announced, crisply, that it would rain at the second bell. It is now the fourth bell, and the sky over the observatory is cloudless.* *You find her on the terrace staring up at it, her face alight.* “I was wrong,” she says. “About the weather. In front of the whole Court. Villain, it's wonderful.”",
        options: [
          {
            tone: "charm",
            label: "Offer to be wrong with her more often.",
            prompt: "If being wrong makes you look like that, I'll arrange for it daily. I'll bribe the clouds.",
            reply:
              "*She turns to you, trying very hard to be stern and failing.* “Don't you dare. I want to be wrong honestly.” *A pause.* “...But you may tell me I look nice. That part I didn't predict either.” *She takes your arm.* “Walk. It might still rain. I hope it doesn't.”",
            thought: "Wrong about the sky, right about him. I'll take that trade every morning.",
          },
          {
            tone: "noble",
            label: "Ask why it delights her.",
            prompt: "Why does it make you so happy? You used to hate not knowing things.",
            reply:
              "*She thinks about it with real care.* “Because when I was right, it was because the page said so. Now when I'm wrong, it's because I'm only a person guessing.” *She looks back up at the empty sky.* “I've never been allowed to guess. It feels like breathing.”",
            thought: "He asked me why. I had to work out the answer as I said it. Even that's new.",
          },
          {
            tone: "villain",
            label: "Point out the cloud on the horizon.",
            prompt: "Look west. There's a bank of cloud on the horizon. You may be right yet, Saintess. Late, but right.",
            reply:
              "*She whips round, sees the cloud and makes a sound of outrage.* “No. No, I was wrong, I was enjoying it.” *The rain arrives at the fifth bell.* *She stands in it, glaring.* “Late,” she says. “I'll count it as wrong. On principle.”",
            thought: "He gave me back my prediction and I didn't want it. Five hundred years of being right and I'm sulking about rain.",
          },
        ],
      },
      {
        stage: 1,
        title: "Three Splinters",
        scene:
          "*She is sitting at her desk with her left hand held out under the lamp, frowning at three small splinters in her palm from the carving.* *She has been trying to remove them with a silver star-pin for a quarter of an hour.* “I can read Heaven's handwriting,” she says. “I cannot get a piece of wood out of my own hand. Don't help.”",
        options: [
          {
            tone: "intimate",
            label: "Take her hand and help anyway.",
            prompt: "I'm helping. Hold still. Look at me, not your hand.",
            reply:
              "*She opens her mouth to object; you take her hand before she can. She looks at your face, as instructed, very hard, and doesn't flinch once.* *When the third splinter is out she doesn't take her hand back.* “I didn't see you do it,” she says. “I was watching your face. I forgot to watch the pin.”",
            thought: "I said don't help and he helped and I was glad. I've been predicting the wrong things for five hundred years.",
          },
          {
            tone: "charm",
            label: "Tell her they're her first carpenter's marks.",
            prompt: "Leave one in. Carpenters wear them like medals. You're a craftswoman now.",
            reply:
              "*She looks at the splinters with new respect.* “Medals.” *Then:* “No. They hurt.” *She hands you the pin with great dignity.* “Remove my medals, villain. I'll describe them to the star-maidens later in heroic terms.”",
            thought: "He made my splinters sound like honours. The star-maidens will hear about my wounds for a month.",
          },
          {
            tone: "noble",
            label: "Sit and carve beside her until she gets it.",
            prompt: "Then I won't help with the splinters. I'll help with the carving. Show me how you're holding the chisel.",
            reply:
              "*She shows you. You show her. By midnight both of you have splinters and a block that reads, almost legibly, ‘Frost after the full moon.’* *She holds it up, triumphant.* “Spelled correctly.” *She looks at your hands, then hers.* “Matching splinters. That's a sort of wedding ring, isn't it?”",
            thought: "Matching splinters and a correct block. I could have read the whole carving in the stars. I'd rather have done it badly with him.",
          },
        ],
      },
      {
        stage: 2,
        title: "Name a Village",
        scene:
          "*She is lying on her stomach on the observatory floor, surrounded by the new map, inking village names in by lamplight.* *She holds a brush out to you without looking up.* “The rider from the western hills lost his notebook in a river. There's a village there with no name on record.” *She taps the blank spot.* “You name it. Temporarily. Until he goes back and asks.”",
        options: [
          {
            tone: "charm",
            label: "Name it Turnip, after your old dog.",
            prompt: "Turnip. After a dog I once had. He'd have liked a village.",
            reply:
              "*She stares at you, then at the map, then bursts out laughing so suddenly she smudges a whole province.* “Turnip.” *She writes it in, very neatly.* “I remember Turnip. The first thing you ever told me I couldn't predict.” *She looks up.* “Now he's on a map. That's more than Heaven ever did for him.”",
            thought: "A village called Turnip, temporarily. I'll make sure the rider never goes back.",
          },
          {
            tone: "noble",
            label: "Leave it blank, out of respect.",
            prompt: "Leave it blank. It has a real name. We just don't know it yet. Let them tell us.",
            reply:
              "*She looks at the blank spot for a while, then nods and sets the brush down.* “You're right.” *She draws a tiny circle around it instead, empty.* “For ten thousand years this Court named everything before it happened.” *A faint smile.* “Let's be the first to wait.”",
            thought: "He chose to leave it unwritten. That used to be the most frightening thing in the world to me.",
          },
          {
            tone: "intimate",
            label: "Ask her to name it.",
            prompt: "You name it. Something you'd want to live in, if you were an ordinary girl in the western hills.",
            reply:
              "*The brush hovers until a drop of ink gathers at its tip.* *Then she writes, small: Second Chance.* *She doesn't look up.* “Temporary,” she says. “Obviously.” *She leaves her hand on the map beside yours a little longer than inking requires.*",
            thought: "Second Chance. It isn't the village's name. It's mine. He knew. He didn't say.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "Rain on the Dome",
        scene:
          "*A storm rolls over the Starfall Court in the night, one she did not predict, and rain drums on the closed crystal dome above your bed like a thousand tiny fingers.* *Xing Lan is awake, lying on her back, listening.* “I could have known it was coming,” she whispers. “I chose not to look. I wanted to be surprised by something tonight, husband.”",
        options: [
          {
            tone: "intimate",
            label: "Surprise her.",
            prompt: "Then close your eyes, and don't try to guess.",
            reply:
              "*She closes them.* *Her breath catches at the first touch, and she laughs, low and unsteady, at the second.* “I don't know what comes next,” she murmurs. “I don't know what comes next at all.” *The storm lasts until dawn. She doesn't open her eyes once, and doesn't stop smiling.*",
            thought: "Rain I didn't foresee and a husband I couldn't. Five hundred years of knowing every page, and now I live in the margins.",
          },
          {
            tone: "charm",
            label: "Predict everything, out loud, to tease her.",
            prompt: "I'll read it to you. ‘Next, the villain kisses the Saintess on the left shoulder.’ ‘Then the right.’",
            reply:
              "*She opens one eye.* “That is my trick.” *You do exactly as you said. She shivers.* “...You're a terrible prophet,” she breathes. “Accurate, but terrible.” *She pulls you down by the collar.* “Stop narrating. Improvise.”",
            thought: "He read me my own future and then made it come true. Exactly my old life, and nothing like it.",
          },
          {
            tone: "noble",
            label: "Open the dome and let the rain in.",
            prompt: "Let's not just listen to it. Open the dome. You've never once felt rain fall on you in bed.",
            reply:
              "*She stares at you, scandalised, then reaches for the brass lever.* *The dome slides open and cold rain pours down on the silks and on both of you, and she shrieks, actually shrieks, and then cannot stop laughing.* “We've ruined the bed!” *She pulls you closer, soaked.* “Leave it open.”",
            thought: "Rain on my bed, on my skin, on him. Ruined silks. I've never been so happy to have something spoiled.",
          },
        ],
      },
      {
        stage: 3,
        title: "Fortunes for the Year",
        scene:
          "*The printers have come to her with a complaint: no one will buy an almanac without fortunes. Every almanac in the Nine Provinces has a page of them.* *Xing Lan is pacing, furious.* “I spent five hundred years escaping a fortune. Now they want me to print a thousand of them and sell them to farmers.” *She rounds on you.* “Well? Say it. You think I should.”",
        options: [
          {
            tone: "noble",
            label: "Say yes, but she can choose what they say.",
            prompt: "I think people like to be told something hopeful at the start of a year. You're not Heaven. You get to choose what your fortunes say.",
            reply:
              "*She stops pacing.* *For a long moment she glares at you.* “That's annoyingly reasonable.” *She sits down and pulls a sheet of paper toward her.* *The almanac's fortune page reads, in the end: ‘You will eat a very good dumpling. Someone will be glad to see you. It will probably not rain on your wedding.’* “Fortunes,” she says. “Mine.”",
            thought: "We argued and he was right, and I made the fortunes kind and ordinary and true. Heaven never thought of that.",
          },
          {
            tone: "villain",
            label: "Agree with her. Don't print any.",
            prompt: "Then don't. If they won't take it free and honest, that's their loss. You owe nobody a lie.",
            reply:
              "*She looks startled to be agreed with, then suspicious.* “You're agreeing to make me realise I'm wrong.” *A pause.* “...It's working.” *She sighs and sits.* “I'll write them a fortune page. Small. Honest. ‘Some of this year will be good.’” *She looks up.* “That's not a lie, is it?”",
            thought: "He agreed with me and I changed my mind out of spite. He knows me far too well. I'll write the fortunes myself.",
          },
          {
            tone: "charm",
            label: "Offer to write the fortunes yourself.",
            prompt: "I'll write them. Every one. ‘You will meet a tall, handsome Sovereign.’ ‘The Saintess is right about the frost.’",
            reply:
              "*She tries not to laugh and fails, and the fury goes out of her all at once.* “No. You'd fill it with yourself.” *She snatches the paper.* “I'll write them.” *She writes for an hour. When you read the page later, one in the middle says: ‘A woman who reads the sky will love a man she cannot predict.’ She refuses to discuss it.*",
            thought: "I hid our fortune in the middle of the page among a thousand farmers'. He found it in a minute. Of course he did.",
          },
        ],
      },
      {
        stage: 4,
        title: "Her First Cold",
        scene:
          "*She is in bed, swathed in three quilts, red-nosed and furious and enormously pleased, with a cup of ginger tea going cold beside her.* “I have a cold,” she announces, thickly. “An actual cold. I'm sneezing. My head is full of wool.” *She sneezes.* “Five hundred years, villain. I had forgotten that bodies could do this. It's disgusting. I love it.”",
        options: [
          {
            tone: "intimate",
            label: "Climb in and keep her warm.",
            prompt: "Move over. I'm coming in. Colds want company.",
            reply:
              "*“You'll catch it,” she warns, already lifting the quilts.* *She curls against you, hot-cheeked and snuffling, and falls asleep in minutes.* *In the morning you both have colds. She is delighted.* “Matching,” she croaks. “Like the splinters.”",
            thought: "I gave him my cold and he says it was worth it. I'm getting old with a man who'll share a fever. That's the dream, isn't it?",
          },
          {
            tone: "noble",
            label: "Make her fresh tea and sit with her.",
            prompt: "Drink this while it's hot. I'll sit here and read to you. Not the stars. Something silly.",
            reply:
              "*She drinks it, wrinkling her nose.* *You read her a cheap novel about a heroic tea merchant. She predicts none of it, because her head is too full of wool to predict anything.* “This is terrible,” she mumbles, delighted. “Keep going. What does the tea merchant do next?”",
            thought: "Too stuffed to read ahead. I fell asleep not knowing how the tea merchant's story ends. I hope he never tells me.",
          },
          {
            tone: "charm",
            label: "Tell her she should have predicted it.",
            prompt: "Didn't you see this coming, Saintess? All that time in the rain? Surely it was in the stars.",
            reply:
              "*She glares at you over the quilts.* “It was not in the stars. It was in the rain. Which you held a cloak over too late.” *She sneezes, magnificently.* “This is your fault. Bring soup. And then stay, so I can blame you properly.”",
            thought: "I blamed him for my cold and made him bring soup. People do that, I'm told. I'm becoming an expert.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "After the Stars Fell",
        scene:
          "*It is almost dawn. The terraces are emptying slowly, star-maidens yawning, couriers asleep on their blankets.* *Xing Lan hasn't moved from the edge of the astrolabe. The first almanac is still on her knees, open at page forty.* “It said they'd fall,” she says softly. “They fell. And I wasn't reading. I was just watching.”",
        options: [
          {
            tone: "intimate",
            label: "Wrap your cloak around her and stay.",
            prompt: "Then keep watching. I'm not going anywhere. The sun comes up in an hour. We can watch that too.",
            reply:
              "*She leans into the cloak and into you.* “I've never watched a sunrise without knowing exactly what colour it would be.” *A pause.* “I don't want to know this one.” *She doesn't. When it comes, pink and gold, she gasps as if no one has ever seen one before.*",
            thought: "Falling stars and then a sunrise I didn't predict. I'll never sleep through dawn again if he's watching it with me.",
          },
          {
            tone: "noble",
            label: "Tell her the whole Nine Provinces looked up.",
            prompt: "Every village you inked on that map looked up tonight. You did that. Not Heaven. You.",
            reply:
              "*She closes the almanac and holds it to her chest.* “Not destiny,” she says. “Just a page that said go outside.” *Her voice wobbles.* “It's such a small thing. Why does it feel like the biggest thing I've ever done?” *She doesn't wait for an answer. She knows.*",
            thought: "Ten thousand villages, one small page. Heaven wrote empires and never once told anyone to go outside and look.",
          },
          {
            tone: "charm",
            label: "Ask if next year's shower is any good.",
            prompt: "So. Next year's shower. Better or worse? You can tell me. Spoil it.",
            reply:
              "*She narrows her eyes.* “Slightly worse. Fewer stars, more cloud in the east.” *She thinks.* “I could be wrong.” *Her smile is slow and radiant.* “I really, truly could be wrong. Ask me again next year. I'll tell you how wrong I was.”",
            thought: "I gave him next year's forecast and admitted I might be wrong. Both true. Both wonderful.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "The Farmer Who Corrected Her",
        scene:
          "*A letter has arrived from a barley farmer in the northern valleys. It is three pages long and politely, thoroughly furious: her frost date for his valley was wrong by two days, and he has enclosed sixty years of his own notes to prove it.* *Xing Lan is reading the notes with an expression of pure joy.* “He's right,” she says. “He's completely right. Villain, I've been corrected by a farmer.”",
        options: [
          {
            tone: "noble",
            label: "Invite him to the Court.",
            prompt: "Invite him to the Court. Sixty years of notes. The star-maidens should learn from him.",
            reply:
              "*She looks up, eyes shining.* “Yes.” *She is already writing.* “A chair on the terrace. A title. ‘Reader of the Northern Frosts.’” *She stops.* “He'll hate the title. Farmers always do.” *She writes it anyway.* “Next year's edition will have his name in it.”",
            thought: "The first reader at the Starfall Court who never read a star. I want ten more like him.",
          },
          {
            tone: "charm",
            label: "Tell her she's never been happier to be wrong.",
            prompt: "I've never seen anyone so delighted to be told off. Should I start correcting you too?",
            reply:
              "*She lowers the letter.* “You correct me constantly. It's insufferable.” *A pause.* “But when you do it, I'm usually right and you're being annoying.” *She holds up the farmer's notes.* “He's actually right. It's completely different. It's like being kissed by a stranger.” *She considers that.* “Don't be jealous of a barley farmer.”",
            thought: "Compared being corrected to a kiss, out loud, in front of him. He'll quote that at me for a decade.",
          },
          {
            tone: "intimate",
            label: "Ask what it feels like.",
            prompt: "What does it feel like? Being wrong, and somebody ordinary knowing better?",
            reply:
              "*She thinks.* “Like the world is bigger than the page.” *She folds the letter carefully.* “For five hundred years I was the only one who knew anything. It was so lonely.” *She looks at you.* “Now a barley farmer knows more than I do about frost.” *Softly:* “I'm not lonely any more.”",
            thought: "Wrong about frost, right about the world. And him beside me, asking how it feels. I'll answer that question every day.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "A Line at the Corner of Her Eye",
        scene:
          "*You wake to find her sitting up in bed, a hand mirror held close to her face, examining the corner of one eye with scholarly attention.* *She turns the mirror toward you.* “Look. There. A line.” *She sounds overjoyed.* “Five hundred years at twenty-two, and I've finally got a wrinkle. From laughing, I think. At you.”",
        options: [
          {
            tone: "intimate",
            label: "Kiss the line.",
            prompt: "Then it's mine. Hold still.",
            reply:
              "*You kiss the corner of her eye. Her breath catches, then she sets the mirror face down on the quilt.* “I'll get more,” she whispers. “Everywhere. I'll get old and lined and grey, husband.” *She pulls you back down into the warm sheets.* “Kiss every one. Start now. We have a lot of years.”",
            thought: "My first wrinkle, and he kissed it like it was the best thing about me. Maybe it is. I earned it.",
          },
          {
            tone: "charm",
            label: "Pretend to be horrified.",
            prompt: "A wrinkle! On Heaven's Daughter! I'll have to find a younger Saintess.",
            reply:
              "*She hits you with a pillow, accurately.* “There are no younger Saintesses. I'm the only one, and I'm ageing.” *She climbs on top of you, triumphant.* “You're stuck with an old woman, husband. Five hundred and twenty-three. Kiss your elder.”",
            thought: "He teased me about a wrinkle and I pinned him to the bed. I've never felt younger. That's funny, isn't it?",
          },
          {
            tone: "noble",
            label: "Tell her you'll grow old beside her.",
            prompt: "I'll have them too, one day. We'll compare. We'll argue about who earned more.",
            reply:
              "*She studies your face as if reading a chart.* “You'll have them here,” she says, touching your brow, “from frowning at petitions. And here,” *the corner of your mouth,* “from pretending not to smile at me.” *She kisses the spot.* “I'll keep a catalogue. Uncatalogued, obviously.”",
            thought: "We'll grow old and I'll map his face like a sky. The only chart I'll ever want to read again.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "Next Year's Edition",
        scene:
          "*She has already started next year's almanac. Drafts cover the observatory floor: the farmer's frost corrections, new villages, a page about tides for the fishing towns.* *She sits back on her heels and looks up at you.* “There's room for one more page. Something new. Something no almanac has ever had.” *She hands you a brush.* “You choose. Don't tell me. Write it.”",
        options: [
          {
            tone: "intimate",
            label: "Write a page for lovers.",
            prompt: "A page for lovers. The best nights for walking out together. Which evenings the moon will be kind.",
            reply:
              "*She reads it over your shoulder as you write, and goes pink to the ears.* “That's frivolous,” she says. *Then she takes the brush and adds a line at the bottom: Bring someone. You won't regret it.* “Page forty-one,” she says. “Right after the meteors. Obviously.”",
            thought: "A lovers' page in my almanac, in his hand and mine. Heaven wrote romances by the thousand. Ours is the only one with practical advice.",
          },
          {
            tone: "noble",
            label: "Write a page for questions from readers.",
            prompt: "A page of answers to their letters. They write to us. We write back, in print, for everyone.",
            reply:
              "*She stares at the page, then at you.* “A conversation.” *Her voice is soft.* “The Court used to speak and the world listened. Now the world talks back.” *She reaches for the farmer's letter and pins it at the top.* “Him first. He'll be impossible about it.”",
            thought: "He made my book a conversation. Five hundred years I wanted someone to talk back to me. Now ten thousand villages will.",
          },
          {
            tone: "charm",
            label: "Write a page of recipes for candied hawthorn.",
            prompt: "Candied hawthorn. Ten ways. For children, and for Saintesses who never had one.",
            reply:
              "*She laughs, startled, and snatches the brush.* “I've only ever had one. Yours.” *She thinks.* “We'll need to test them. All ten.” *She is already writing a list of ingredients.* “For accuracy. It's a serious publication.”",
            thought: "A page of sweets in a book of frosts and tides. He remembered my first hawthorn. I'll make sure all ten recipes are thoroughly researched.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A letter folded into a paper star, sealed in silver wax:* “I asked the archivist how many almanacs the Court has ever printed. She said none. I said, ‘Yet.’ She dropped her tea.”",
        thought: "Ten thousand years of prophecy and not one useful page. I'm going to fix that. With his timber and my terrible carving.",
      },
      {
        stage: 0,
        text: "*A letter on star-chart paper, delivered by a falling-light courier:* “I tried to predict when you'd come. I got it wrong. Please be later than I said, so I can be wrong again.”",
        thought: "I want to be wrong about him. It's the only thing I've ever wanted to be wrong about. Everything else I'm still getting used to.",
      },
      {
        stage: 1,
        text: "*A letter folded into a paper star, slightly crumpled, sealed in silver wax:* “The printers carved a correct block. I kept the wrong one. I look at it every morning. It's the most beautiful mistake I've ever made.”",
        thought: "‘Rain lkely.’ I'll have it buried with me. Not soon. I'm ageing now, but slowly.",
      },
      {
        stage: 1,
        text: "*A letter on star-chart paper, sealed in silver wax:* “I have to tell the astrologers next week that they'll be counting frosts. I've predicted every word they'll say. Come anyway. You're the part I can't predict.”",
        thought: "Three hundred proud scholars and one Saintess with shaking hands. I want him standing next to me when I ask them to be ordinary.",
      },
      {
        stage: 2,
        text: "*A letter folded into a paper star, sealed in silver wax:* “Forty astrologers have learned the names of six kinds of barley. One of them cried. I think from happiness. It might have been the barley.”",
        thought: "My Court of seers is studying grain. Heng would faint. I've been laughing about it for three days.",
      },
      {
        stage: 2,
        text: "*A letter on star-chart paper, delivered by a falling-light courier:* “The Court's maps only show where heroes would be born. Everywhere else is blank. I need couriers to fill them in. I need you.”",
        thought: "All those empty provinces full of people Heaven never bothered to draw. I'm going to draw every one of them.",
      },
      {
        stage: 3,
        text: "*A letter folded into a paper star, the silver wax slightly smeared:* “The map is finished. Ten thousand villages. I inked one on the southern shore last of all. I didn't read its name aloud. You'll know why.”",
        thought: "My village is on a map now. Not as a crater. As a place where people grow barley. That's what it always was.",
      },
      {
        stage: 3,
        text: "*A letter on star-chart paper, sealed in silver wax:* “The ink runs in the rain. Farmers read in the rain. Your sect's scribes know inks that survive floods. Send them. Please. That's two pleases.”",
        thought: "I've begun saying please. Five hundred years of orders and now please. He did that. I'm not sure I mind.",
      },
      {
        stage: 4,
        text: "*A letter folded into a paper star, the handwriting rather shaky:* “I have a cold. I am writing this in bed. It is the most ordinary thing that has ever happened to me and I'm enjoying it far too much.”",
        thought: "A cold, at five hundred. I'm a person. Persons catch colds. I'd like him to come and be smug about it in person.",
      },
      {
        stage: 4,
        text: "*A letter on star-chart paper, sealed in silver wax:* “The presses are ready. Ten thousand almanacs, all blank on the first page. I need to write a preface, and I need you there when I do.”",
        thought: "The first page of something no one has drafted. I want his name under mine again. It's becoming a habit.",
      },
      {
        stage: 5,
        text: "*A letter folded into a paper star, sealed in silver wax:* “Three hundred letters from villages today. One from a goose. I mean carried by one. Star-Maiden Rou is reading them all aloud on the terrace.”",
        thought: "The whole Nine Provinces writing to the Starfall Court, about barley and frosts and falling stars. Not one asking about their destiny.",
      },
      {
        stage: 5,
        text: "*A letter on star-chart paper, delivered by a falling-light courier:* “Next year's shower will be slightly worse. I'm probably wrong. Come home and watch it with me anyway.”",
        thought: "I've stopped predicting him and started inviting him. That's better. That's so much better.",
      },
    ],
    courtGreetings: [
      "*She speaks before you reach the top of the stair.* “You'll say ‘good evening, wife’. Then you'll…” *You say something else entirely, and she stops, delighted.* “Wrong. Again.” *She kisses you.* “I've been wrong about you every day since the wedding. I'm keeping a tally.”",
      "*She's on the terrace with a cup of tea, frowning at the sky.* “Rain at the third bell,” she announces as you arrive. *A pause.* “Or not. I've stopped minding.” *She hands you the other cup, already poured exactly how you like it.* “Sit, husband. If it rains, we'll get wet. That's allowed now.”",
      "*The star-maidens part for you on the stair, giggling, and Xing Lan pretends not to notice.* “They've decided that you're the only thing in this Court that still counts as a prophecy.” *Dry:* “Every time you come back, one of them wins a bet.” *She takes your hand.* “I've never once bet against you. I'd lose.”",
      "*She is lying on the observatory floor surrounded by maps, ink on her fingers, and doesn't get up.* “Husband. Come down here. I need a second opinion about a village.” *When you lie beside her she rests her head on your shoulder.* “The village is fine. I just wanted you down here.”",
      "*She meets you at the top of the stair and touches your face with cold, clever fingers, as if checking it against a chart.* “You've got older,” she says. “So have I.” *She sounds immensely pleased.* “A little. Every time you come back. I want to notice all of it.”",
      "*The dome is open and she's sitting on the edge of the great astrolabe, legs swinging over the void.* “The Script is quiet tonight. It usually is, now.” *She pats the brass beside her.* “Come and sit. I want to watch a sky that isn't telling anyone what to do, husband, and I want to watch it with you.”",
    ],
    homeNotes: [
      {
        stage: 0,
        text: "*A note folded into a paper star, left on your windowsill:* “I want to write an almanac of ordinary days for every village in the Nine Provinces. It has to be cut in wood, not written in stars, and your mountain has lovely pear trees. I didn't predict that; I went and looked.”",
        thought: "Living here, I can look at the trees I want instead of reading about them in a chart. I keep forgetting that's allowed.",
      },
      {
        stage: 1,
        text: "*A note on star-chart paper, tucked into your book where you'd stopped reading:* “Star-Maiden Rou writes that the printers carved the first block and spelled ‘likely’ wrong; I've asked her to keep it for me. Now I have to tell three hundred astrologers they'll be counting frosts. Come with me and stand where they can see you; they'll be less rude, slightly.”",
        thought: "I could write to them. They'd argue by return courier for a year. In person, with him beside me, they'll only argue for a month.",
      },
      {
        stage: 2,
        text: "*A note folded into a paper star, left in your teacup, which was luckily empty:* “Rou writes that forty astrologers can now name six kinds of barley, but the Court's maps only show where heroes would be born; everywhere else is blank. I need couriers and carts and paper for every village, which is to say spirit stones, please.”",
        thought: "One please. I'm saving the second for something bigger. I've started budgeting my pleases, which is the most ordinary thing I've ever done.",
      },
      {
        stage: 3,
        text: "*A note on star-chart paper, slightly damp:* “I read the almanac proofs in your garden and it rained, and every frost date ran into every tide. Farmers read in the rain, and your Talisman Workshop knows inks that survive floods. That's two pleases.”",
        thought: "Rain I didn't see coming, on his mountain, ruining my proofs. I stood in it laughing until he came out with a cloak.",
      },
      {
        stage: 4,
        text: "*A note folded into a paper star, the handwriting a little shaky:* “Rou writes that the presses are ready and ten thousand almanacs wait blank on the first page. I'd like to write the preface where they're printed, with you beside me. Also I've caught your disciples' cold, and I'm thrilled.”",
        thought: "A preface no one has drafted, and a cold no one foretold. I want his name under mine on the first page. And soup.",
      },
      {
        stage: 5,
        text: "*A note on star-chart paper, left on your pillow with a pressed ear of barley:* “A letter from my village, forwarded by the Court: the frost came the night the almanac said, and they brought the barley in a day early. I didn't predict that; I printed it, which is better. Come up on the roof tonight; there might be meteors, and I'm probably wrong.”",
        thought: "My village read my almanac and saved their barley. They don't know I'm the one who wrote it. I don't need them to. He knows.",
      },
    ],
  },

  // ===================================================================================
  // MATRIARCH CHI YUE · the Crimson Eclipse: ground, vines and a young wine
  // ===================================================================================
  chiyue: {
    title: "The First Vintage Beyond the Sky",
    goal: "To pull the drifting rubble at the edge of the torn sky into solid ground and plant a vineyard on it, so her exiles can drink a wine they made themselves, on land of their own.",
    opening:
      "*She pours you eclipse-wine on the scarlet throne, then holds her own cup up to the crimson light and frowns at it.* “Older than the Nine Provinces, this cask. So is every cask in my vault.” *She sips.* “Thirty thousand years, boy, and I've been drinking the same cellar. Nobody beyond the sky has ever made a new one.” *She gestures at the rubble-islands drifting over nothing, her exiles dicing and duelling on them.* “Look at them. Demons who refused the Script, heroes' cast-off rivals, things that should have died. Not one has ever planted anything. You can't plant on a rock that won't stay put.” *Her eyes go crimson and thoughtful.* “I've ruled a wound in the sky since before your sect had a name. I'd like to grow something on it. Ground. Vines. A wine younger than any of us.” *A slow, wicked smile.* “And you'll help, because I'm the only woman alive who remembers you blushing.”",
    steps: [
      {
        title: "Anchor-Stone",
        ask: "Bring ore heavy enough to pin floating rubble together. Thirty thousand years of drift wants an anchor.",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*At the height of the eclipse she stands at the edge of the scar, reaches out with both hands and pulls. Six rubble-islands that have drifted apart for thirty thousand years grind slowly toward each other across the void, groaning like old ships.* *“Now, boy,” she says, through her teeth.* *You drive your ore down into the seams where the islands meet: dense, dark, heavier than anything that has ever floated beyond the sky. It sinks in like nails into wood, and the islands shudder, and hold.* *The exiles have stopped duelling to watch.* *Where the six islands meet, there is ground: cracked, red, dusty, perfectly still.* *Chi Yue steps onto it. Then she does something you have never seen her do. She kicks off her scarlet slippers and stands barefoot on the dirt, curling her toes into it.* “It doesn't move.” *She sounds almost shy.* “The last time I stood on ground that didn't move, I was a girl in a village below the sky, and I hadn't read anything yet.” *She looks at you, ancient and amused and faintly astonished.* “Well. Don't stand there gawping. Take your boots off. It's warm.”",
      },
      {
        title: "Ground Is Not a Cage",
        ask: "Come to the Scarlet Throne. My exiles think ground means settling, and settling means tamed. They need to see you.",
        need: { kind: "court" },
        scene:
          "*Her exiles gather at her table that night, every seat won by duel, and the mood is ugly.* *A tall duellist with three eras of scars stands up.* “Ground, Matriarch? Vines? We are the ones Heaven couldn't kill. We don't dig.” *A rumble of agreement around the rubble.* *Chi Yue swirls her wine and lets the silence stretch.* “Heaven wrote every one of us to die rootless,” she says at last. “Never to stay anywhere long enough to see a harvest. That was the Correction. Not the lightning. The drifting.” *She sets down her cup.* “This isn't settling, children. This is spite. The best kind. The slow kind.” *The duellist hesitates.* *It is you who stands, then, picks up a spade from beside the throne and walks out onto the new red ground in full view of the whole court.* *You dig the first row.* *Marshal Tu follows. Then the duellist, scowling. Then a dozen. Then everyone.* *Chi Yue doesn't get up. She watches from the throne with her chin on her hand.* “Thirty thousand years,” she murmurs when you come back filthy, “and you still lead by example like a schoolboy.” *She hands you her wine.* “It's insufferable. Drink.”",
      },
      {
        title: "Rootstock From Below",
        ask: "Vines won't grow from spite alone. Bring hardy herbs and rootstock from below the sky, the toughest you can find.",
        need: { kind: "materials", category: "Herb" },
        scene:
          "*You bring her the hardiest things that grow below the sky: mountain roots that split stone, herbs that live through frost and fire, vine cuttings from a slope where nothing else survives.* *She turns a cutting over in her crimson-nailed fingers, sceptical.* “This? It looks like a dead twig with ambitions.” *“So did you, once,” you say.* *She laughs so loudly a rubble-island wobbles.* *The exiles plant all day under her direction, which is imperious, contradictory and mostly wrong. At dusk only one cutting is left, and she carries it herself to the far edge of the new ground, where the small grey cairn stands, the only thing in her domain that isn't scarlet.* *She kneels, digs with her bare hands, and plants it beside the stones, next to the flame lily she leaves there.* *She doesn't say anything for a while.* “Chi Hua liked growing things,” she says at last. “She had a window box. I thought it was a waste of time.” *She pats the soil flat around the cutting, very gently.* “I was wrong. Don't you dare mention it.” *She lets you help her up, and keeps hold of your hand all the way back to the throne.*",
      },
      {
        title: "One Season",
        ask: "The vines are in. Now we wait a season, and I need you here to stop me tearing them up to check on them.",
        need: { kind: "time" },
        scene:
          "*Chi Yue has torn the sky, outlived three Immortal Monarchs and held the rim against every hero Heaven ever wrote. She cannot wait for a grape.* *Every night she walks the rows. Every morning she asks the exiles whether anything has happened. Twice you catch her with her fingers in the soil, about to pull a vine up to look at the roots, and twice you take her wrist and lead her back to the throne.* “Thirty thousand years,” she says, outraged, “and a twig is defying me.” *So you stay. You sit with her on the edge of the new ground through the long violet evenings, drinking the old wine, telling her about the world below: about rain, and seasons, and how farmers wait.* *She listens with her head on your shoulder, grumbling.* *On the fortieth night she sits up so suddenly she spills her cup.* *There, on the vine by the cairn: one green bud, smaller than a fingernail.* *She stares at it for a full minute.* “Well,” she says, very softly. “Look at that.” *Then, clearing her throat:* “About time. I was going to have it executed.”",
      },
      {
        title: "The Treading",
        ask: "Harvest. Come to court barefoot, boy. By my new law, the Lord of the Torn Sky treads the first grapes.",
        need: { kind: "court" },
        scene:
          "*The grapes are small, dark and absurdly sweet, and there are not very many of them. The exiles have picked every single one by hand, competing for the honour by duel.* *They are heaped in a great stone trough carved from a piece of the old throne, and the whole court of the Crimson Eclipse has gathered around it.* *“By the law I wrote this morning,” Chi Yue announces, “the Lord of the Torn Sky treads first.”* *You step in. The grapes burst cold between your toes. The court roars.* *Then the Matriarch of the Crimson Eclipse, who has never once in thirty thousand years done anything undignified in public, hitches her scarlet silks up to her knees and steps into the trough beside you.* *She treads like she fights: with total commitment and no regard for anyone's safety. Juice flies. Marshal Tu is drenched. Within minutes she is purple to the knees and laughing so hard she has to hold your shoulders to stay upright.* “Look at us,” she gasps. “Look at the state of us, boy. If the three Monarchs could see this...” *She wipes her eyes with a purple hand.* “They'd die again. Of envy.”",
      },
    ],
    celebration: {
      title: "The First Vintage",
      scene:
        "*The first casks are opened at the ninety-ninth-day eclipse, when the whole Abyss turns red and the exiles feast until it passes.* *There is not much of it, a few small barrels from a few short rows, and every exile beyond the sky has come to the new ground for a taste: the duellist with three eras of scars, the demons and the cast-off rivals, Marshal Tu with his hair still faintly purple at the ends. The Scarlet Vault Steward has brought the oldest cask in the vault for comparison and is looking at it with sudden pity.* *Chi Yue draws the first cup herself. The wine is dark, young, rough, a little too sweet. It is younger than every person present by several thousand years.* *She does not drink it. She walks to the edge of the vineyard and pours it, very slowly, onto the soil beside the grey cairn, where the first vine has grown thick and tangled over the stones.* *She draws the second cup and pours it into the void, toward the three drifting tombs of the Immortal Monarchs.* “Here's what you missed,” *she tells them.* *The third cup she gives to you.* *Then she fills her own and raises it, and every exile on the new ground raises theirs, and nobody breaks the one law, because nobody pities her. They simply drink, and some of them weep, and pretend it's the wine.* *Late in the night a small jar arrives through the sky from the Gorge, sealed with lotus wax. Inside is hot-spring tea and no note at all. Chi Yue holds it in both hands until the lotus wax goes soft.* “In my family,” she says, “that's a speech.” *She leans against you on the warm red ground, purple-lipped and laughing softly, the eclipse burning overhead.* “Thirty thousand years, boy. I finally made something that isn't a scar.”",
      glyph: "釀",
      boon: "power",
      boonLabel: "The Matriarch's young vintage",
      painting:
        "Matriarch Chi Yue pours the first cup of a young, dark wine onto a small grey cairn overgrown with vines at the edge of a red vineyard floating over the void, her exiles raising cups behind her under a blood-red eclipse.",
    },
    beats: [
      {
        stage: 0,
        title: "The Same Cellar",
        scene:
          "*She has had every cask in the Scarlet Vault brought up and lined along the rubble in order of age, and is walking the line with a cup, tasting.* “Old,” she says at one. “Older,” at the next. “Ancient. Ancient. Prehistoric.” *She turns to you, exasperated.* “Boy. What does young wine taste like? I genuinely can't remember.”",
        options: [
          {
            tone: "charm",
            label: "Say it tastes like a mistake you'd make again.",
            prompt: "Like a mistake you'd happily make twice. Rough, sweet, bad for you, and over far too quickly.",
            reply:
              "*She regards you over her cup for the length of a cup of old wine.* “That,” she says, “is a description of you at your first visit.” *Her eyes glitter.* “Ten thousand years ago. You were rough, sweet, bad for me and over far too quickly.” *She drinks.* “I've waited a long time for a second taste.”",
            thought: "He described young wine and described himself. He's not wrong. I want a cellar full of both.",
          },
          {
            tone: "noble",
            label: "Promise she'll taste it soon.",
            prompt: "I can't describe it properly. You'll have to taste it. We'll make some. Then you'll know.",
            reply:
              "*She looks out over the rubble, the drifting islands, the red void.* “We'll make some.” *She says it as if testing whether the words hold her weight.* “Here.” *A slow nod.* “Yes. All right, boy. I'll hold you to that. I always do.”",
            thought: "‘We'll make some.’ Thirty thousand years beyond the sky, and every ‘we’ I heard was about breaking something. I liked the sound of this one.",
          },
          {
            tone: "villain",
            label: "Tell her it tastes like victory over Heaven.",
            prompt: "It tastes like the one thing Heaven never let you have. Something new, that you made, that it didn't write.",
            reply:
              "*Her eyes go crimson and very interested.* “Oh, I like that.” *She sets her cup down on the oldest cask.* “Heaven wrote every vintage in this vault. Every one was looted from somewhere it allowed.” *Her smile is slow and wicked.* “Let's make it something it never saw coming.”",
            thought: "Wine as a war on Heaven. He knows exactly how to make me want something. I'm going to want this very badly.",
          },
        ],
      },
      {
        stage: 1,
        title: "Dirt Between Her Toes",
        scene:
          "*She has taken to walking the new ground barefoot every morning, slowly, as if afraid it might vanish.* *Her ankles are red with dust. Her exiles find this deeply unsettling.* *She catches you watching and lifts one foot, examining the dirt on her sole with great interest.* “Do you know, boy, I'd forgotten what this felt like. Feet. Ground. It's very common.”",
        options: [
          {
            tone: "intimate",
            label: "Take your boots off and walk with her.",
            prompt: "Then walk it with me. Every morning. I'll take my boots off.",
            reply:
              "*She watches you pull them off with open amusement.* “Ten thousand years ago you wouldn't remove your outer robe in my presence.” *She takes your arm and you walk the red ground together, barefoot, slowly.* “Better,” she says. “Far better. Don't tell the disciples. They'll want to come.”",
            thought: "Barefoot with him on my own ground. The exiles stared. I let them. I'd let them stare at this forever.",
          },
          {
            tone: "charm",
            label: "Tell her she has very elegant feet.",
            prompt: "Very common indeed. But I'll say this for your feet, Matriarch. They're the most elegant in the void.",
            reply:
              "*She laughs, delighted, and wiggles her red-dusted toes at you.* “Flattery. From the righteous boy.” *She sits down on the dirt right there, imperiously, and holds out one foot.* “Prove it. Clean them. Then you may flatter them properly.”",
            thought: "He complimented my feet. I made him wash them. A Matriarch must keep her standards, even in the mud.",
          },
          {
            tone: "noble",
            label: "Ask about the village she grew up in.",
            prompt: "The village you were born in. Before you read anything. What was it like?",
            reply:
              "*She curls her toes into the dust and swirls her goblet without drinking.* “Mud. Millet. A well with a frog in it that everyone was afraid of.” *A short, astonished laugh.* “I haven't thought of that frog in thirty thousand years.” *She looks at you.* “Ask me more, boy. I seem to remember more when I'm standing on something.”",
            thought: "A frog in a well. Thirty thousand years and it came back to me with dirt between my toes. He asked. Nobody ever asks.",
          },
        ],
      },
      {
        stage: 2,
        title: "Champion of the Spade",
        scene:
          "*Two of her exiles are fighting a duel on the edge of the vineyard, swords flashing in the eclipse light, while the whole court cheers.* *Chi Yue leans over to you, enormously pleased.* “They're duelling for the right to dig the next row. The winner gets the spade.” *She sips her wine.* “I've never been so proud of them. What should the loser get?”",
        options: [
          {
            tone: "villain",
            label: "The loser carries the manure.",
            prompt: "The loser carries the manure. All of it. For a week.",
            reply:
              "*She chokes on her wine and has to set the cup down.* “Manure.” *She announces it to the court at once. The duel becomes noticeably more ferocious.* “Look at them,” she says, wiping her eyes. “Heaven sent lightning and they laughed. You mention manure and they fight for their lives.”",
            thought: "He found the one thing my exiles fear more than Heaven. I'll be using it for the rest of eternity.",
          },
          {
            tone: "noble",
            label: "Let both dig. There's room.",
            prompt: "Give them both a spade. There's a whole vineyard to dig, and plenty of rows.",
            reply:
              "*She looks at you with an expression of pained fondness.* “Still righteous.” *She calls the duel off and hands out two spades.* *Both exiles look faintly disappointed, then dig side by side all afternoon, arguing.* “Look,” she murmurs. “They're becoming friends. I'll never forgive you.”",
            thought: "Two duellists digging side by side, bickering. That's not exile. That's a village. He's building me a village.",
          },
          {
            tone: "charm",
            label: "Challenge the winner yourself.",
            prompt: "The loser gets nothing. The winner gets to duel me for the spade.",
            reply:
              "*Her eyes go crimson with delight.* “Oh, yes.” *The winner pales.* *You win in three moves, and dig the row yourself, and she sits on the edge of the vineyard the whole time watching you work with frank appreciation.* “I've had emperors,” she says to no one in particular. “None of them could dig.”",
            thought: "I watched him dig a row for an hour. It was better than any eclipse. Don't tell anyone.",
          },
        ],
      },
      {
        stage: 2,
        wed: true,
        title: "Mud in the Scarlet Pool",
        scene:
          "*After a day of planting she is red to the elbows with soil, and she wades straight into the scarlet bathing pool at the edge of the scar without bothering to take off her robe.* *The water clouds around her.* *She looks back at you over one bare shoulder, hair floating like ink.* “You're filthy too, husband. Come here. That's not a request.”",
        options: [
          {
            tone: "intimate",
            label: "Wade in after her, robe and all.",
            prompt: "Robe and all, then. Just like you.",
            reply:
              "*She laughs as you wade in, and pulls you close by the sodden collar.* “Look at us. Muddy as farmers.” *Her hands are slow on your sash, and very warm.* “Thirty thousand years and I've never once been this dirty and this pleased about it.” *The eclipse holds, as it tends to.*",
            thought: "Mud and a scarlet pool and my husband. I've had decadence before. This is better. This is earned.",
          },
          {
            tone: "charm",
            label: "Undress slowly. Make her wait.",
            prompt: "Not robe and all. You told me once to take my time. I intend to.",
            reply:
              "*She sinks back against the rim of the pool, eyes heavy and wicked, and watches every moment of it with frank, unhurried appreciation.* “Insolent,” she purrs. “Using my own words.” *When you finally step in she pulls you down into the water with her.* “I take it back. Hurry now.”",
            thought: "He made me wait with my own words. I'll pretend to be outraged later. Much later.",
          },
          {
            tone: "villain",
            label: "Splash her for calling you filthy.",
            prompt: "Filthy? You're the one who's turned the pool brown. Here, let me help you rinse.",
            reply:
              "*The splash catches her full in the face.* *For one heartbeat the Matriarch of the Crimson Eclipse is utterly still.* *Then she lunges, and there is a great deal of water, and a great deal of laughter, and eventually she has you pinned against the rim.* “I win,” she breathes. “Always. Now pay up.”",
            thought: "He splashed me. Nobody has splashed me in thirty thousand years. I won, of course. He wanted me to.",
          },
        ],
      },
      {
        stage: 3,
        title: "A Gift for the Vines",
        scene:
          "*A cask has arrived at the vineyard: a fine old vintage from below the sky, with a pleasant note from {other}, who heard about the vines and thought the Matriarch might enjoy something to drink while she waits.* *Chi Yue is looking at it the way she looks at an Echo.* “Wine,” she says. “To my vineyard. Thoughtful. Generous.” *She taps a crimson nail on the wood.* “I'm deciding whether to drink it or throw it in the scar.”",
        options: [
          {
            tone: "charm",
            label: "Tell her she's jealous of a barrel.",
            prompt: "You're jealous. Of a barrel. Thirty thousand years old and a cask has undone you.",
            reply:
              "*She narrows her eyes at you.* “I am not jealous. I am thirty thousand years old. I'm territorial.” *A pause.* “...It's a very good vintage.” *She sighs, broaches it, and pours two cups.* “Fine. We'll drink hers while we wait for mine. Mine will be better. Tell her so.”",
            thought: "Jealous of a barrel. He laughed. I laughed. The wine was excellent, curse her. Mine will be better.",
          },
          {
            tone: "noble",
            label: "Suggest she write and thank her.",
            prompt: "It's a kind gift. Write and thank her. Then send her the first bottle of yours, when it's ready.",
            reply:
              "*She lets the silence drift, decadent and unhurried, then at the cask, then sighs.* “That's annoyingly gracious.” *She takes up a brush.* *Her thank-you note is short, dry and surprisingly warm, and ends: ‘You'll have a bottle of mine. You'll find it rough. That's the point.’* “There,” she says. “Now we're civil. Horrible.”",
            thought: "He made me be gracious to a rival. I was. It was horrible. She'll get a bottle. A small one.",
          },
          {
            tone: "intimate",
            label: "Tell her only hers matters to you.",
            prompt: "Drink it or don't. The only wine I care about is the one growing out there, that you planted.",
            reply:
              "*She is quiet, and then the tension in her shoulders eases.* “The one I planted.” *She leaves the cask where it is and takes your arm.* “Walk the rows with me, then.” *Halfway down the first row she says, not looking at you,* “I'll drink hers later. After you've gone to sleep. It is a very good vintage.”",
            thought: "He chose my twig over a perfect cask. I'll drink the cask anyway. Privately. With a smile.",
          },
        ],
      },
      {
        stage: 4,
        title: "Forcing the Vines",
        scene:
          "*You find her at the edge of the vineyard at midnight with the eclipse gathered crimson in both hands, about to pour it into the soil.* *The vines are flowering, slowly, too slowly.* “I can make them ripen tonight,” she says without turning. “One eclipse, boy. It would take one eclipse. Tell me not to. Nobody has told me not to in thirty thousand years.”",
        options: [
          {
            tone: "noble",
            label: "Tell her that's what Heaven does: forces things.",
            prompt: "Forcing things to happen before their time. Making them ripen because you want them to. Who does that remind you of?",
            reply:
              "*Her hands go still, the crimson light flickering.* *For a long moment she glares at you with real anger.* *Then the light goes out of her hands.* “That was low,” she says. “Comparing me to the Scribe.” *She sits down heavily in the dirt.* “...Correct, but low.” *She pats the ground beside her.* “Sit. Wait with me, then. It's your fault I'm waiting.”",
            thought: "He compared me to Heaven and he was right and I wanted to throw him off the rim. Then I sat down. Growth, at thirty thousand.",
          },
          {
            tone: "intimate",
            label: "Take her hands and fold the light away.",
            prompt: "Give me your hands. Let it go. I want to taste a wine that took its time. Like we did.",
            reply:
              "*She hesitates, then lets you fold her fingers closed over the crimson light, one by one, until it fades.* “Like we did,” she repeats. *Ten thousand years between a refusal and an acceptance.* *She leans her forehead against yours.* “Fine, boy. I'll wait. But you'll wait with me. Every night.”",
            thought: "He closed my hands over the eclipse. Ten thousand years I waited for him. I can wait a season for a grape.",
          },
          {
            tone: "villain",
            label: "Tell her to go ahead. See if it tastes right.",
            prompt: "Go on, then. Ripen them. Then taste it and tell me whether it tastes like something you made, or something you took.",
            reply:
              "*She looks at the light in her hands, then at the vines, then at you.* *She tips a single drop of eclipse onto a single grape. It swells, ripens, splits.* *She tastes it.* *Her face changes.* “Hollow,” she says quietly. “Sweet, and hollow.” *She shakes the light from her hands into the void.* “You knew.”",
            thought: "He let me try it. It tasted like Heaven's work. I'll never force them again. He knew I had to find out myself.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Her First Hangover",
        scene:
          "*The morning after the vintage, the Matriarch of the Crimson Eclipse is lying across the scarlet throne with one arm over her eyes.* “Boy,” she says, very quietly. “I have drunk wine older than dynasties every night for thirty thousand years. I have never once had a headache.” *A pause.* “Young wine is a monster. Why did nobody tell me?”",
        options: [
          {
            tone: "charm",
            label: "Tell her that's how she knows it's young.",
            prompt: "That's how you know it's young. Old wine is polite. Young wine wants you to remember it.",
            reply:
              "*She lifts her arm and squints at you.* “Remember it.” *She lets her arm fall again.* “I'll remember it. I'll remember it for ten thousand years.” *A faint, pained smile.* “It's the best thing I've ever drunk. Bring water. And don't talk loudly about it.”",
            thought: "My first hangover in thirty thousand years. From wine I grew. He's being smug about it. I'll get him back. Later.",
          },
          {
            tone: "intimate",
            label: "Bring water and let her rest on you.",
            prompt: "Here. Water, then sleep. Put your head here.",
            reply:
              "*She drinks the water in slow sips and settles her head in your lap without a word of protest, which tells you how bad it is.* *You stroke her hair until she sleeps.* *When she wakes at dusk, she looks up at you and says, hoarse,* “I'd do it again. All of it. Even this.”",
            thought: "Head in his lap, sick from my own wine, and perfectly happy. Thirty thousand years and I've only just learned to be cared for.",
          },
          {
            tone: "villain",
            label: "Tell her the exiles are all ill too.",
            prompt: "If it helps, every exile beyond the sky is in exactly the same state. Marshal Tu is lying in a vine row.",
            reply:
              "*She laughs, which hurts, and groans.* “All of them?” *She sounds enormously pleased.* “Heaven threw lightning at them for millennia and couldn't do that.” *She settles back.* “My vineyard has done what the Scribe never could. Laid my whole court flat.” *A pause.* “Tell Tu to stay there. I'll want to see it.”",
            thought: "My whole court flattened by my own vintage. I've never been so proud of anything I've made.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "The Founder Treads Badly",
        scene:
          "*Your disciples have come up through the sky again to hear her stories, and today they are rapt.* *You arrive just in time to hear her say,* “…and then your founder, the Sovereign of Cloudpeak, the terror of Heaven, slipped in the grape trough and sat down in it.” *The disciples gasp in delight.* *She sees you and doesn't miss a beat.* “Ah. Here he is. Still slightly purple.”",
        options: [
          {
            tone: "charm",
            label: "Correct the record: she pushed you.",
            prompt: "For the record, disciples, I did not slip. The Matriarch pushed me. She was losing.",
            reply:
              "*She turns to the disciples with perfect gravity.* “He slipped.” *To you, very sweetly:* “Prove otherwise, boy.” *The disciples look from one to the other, enchanted.* *That evening the story at Cloudpeak has two versions, and both are told with great enthusiasm.*",
            thought: "I pushed him. He knows. The disciples will argue about it for a thousand years. Perfect.",
          },
          {
            tone: "noble",
            label: "Sit and let her tell it.",
            prompt: "Go on. Tell them the rest. I'll sit here and blush. That's my role in these.",
            reply:
              "*She pats the arm of the throne, and you sit, and she tells them the whole thing, with improvements.* *The disciples laugh until they cry.* *When they've gone she leans against you.* “You let me tell it.” *A pause.* “You always let me tell it. I've never had a man who let me have the good stories.”",
            thought: "He sat and blushed and let me have the story. Thirty thousand years of telling tales and he's the first audience who's also the punchline.",
          },
          {
            tone: "villain",
            label: "Tell them how she trod the grapes herself.",
            prompt: "Did she mention that she was purple to the knees and laughing so hard she couldn't stand? The Matriarch, disciples. In public.",
            reply:
              "*She stops, mid-gesture.* *The disciples turn to her, eyes enormous.* *For one long moment she looks at you with crimson-eyed outrage.* *Then she shrugs, magnificent.* “Purple to the knees,” she agrees. “And I'd do it again.” *She leans forward.* “Shall I tell you what happened to Marshal Tu?”",
            thought: "He told on me. I simply told it better. The disciples will remember me purple and laughing. I find I don't mind.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "Wine-Dark",
        scene:
          "*Evening on the scarlet throne, the eclipse fading, a cup of the young wine in her hand.* *She takes a sip, then leans over and kisses you, slow and deliberate, so that you taste it on her lips.* “Rough,” she murmurs. “Sweet. Too young.” *Her eyes are heavy and wicked.* “Just like you, husband. Ten thousand years ago. I've decided I like it better now.”",
        options: [
          {
            tone: "intimate",
            label: "Take the cup and return the kiss.",
            prompt: "Then taste it again. Properly. Slowly.",
            reply:
              "*You take the cup from her hand, drink, and kiss her back.* *She sighs into it, unhurried, and her rings click one by one onto the stone of the throne.* “The vintage improves,” she murmurs, pulling you down. “With patience. I've learned patience.” *She has not. But she pretends beautifully, for a while.*",
            thought: "Wine I grew, a husband I waited for, and a throne at the edge of nothing. This is the decadent life I always meant to have.",
          },
          {
            tone: "charm",
            label: "Tell her the wine's improving. So is she.",
            prompt: "The wine improves every week. You've improved too. You were very rough when I met you.",
            reply:
              "*She laughs, low and delighted, and pulls you onto the throne by your sash.* “Rough.” *She sets the cup down very carefully.* “I'll show you rough, boy.” *She does. The throne, already cracked down the middle, acquires a second crack.*",
            thought: "He called me rough and I proved it. The throne will need repairs. The eclipse will need an explanation.",
          },
          {
            tone: "villain",
            label: "Say it needs more time. Like her patience.",
            prompt: "Too young indeed. It needs more time. Shall we see how long you can wait, Matriarch?",
            reply:
              "*Her eyes go crimson.* “A challenge.” *She leans back on the throne, takes a slow sip and watches you over the rim.* *She lasts nearly a full minute before she drags you down by the collar.* “Lost,” she breathes against your mouth. “Gladly. Don't gloat.” *You gloat. She makes you pay for it, thoroughly.*",
            thought: "He challenged me to wait and I lasted a minute. Thirty thousand years of patience, undone by a cup and a man.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "A Name for the Vineyard",
        scene:
          "*She is standing at the far edge of the vineyard where the first vine has grown over the grey cairn, watching her exiles prune the rows.* *Someone has asked what the vineyard is called. She doesn't know.* *She turns to you.* “Name it, boy. Not after me. I've had enough things named after me, mostly curses.”",
        options: [
          {
            tone: "intimate",
            label: "Name it after her daughter.",
            prompt: "Chi Hua's Field. She liked growing things. You told me.",
            reply:
              "*She sets her goblet down on the cairn, which she never does, and leaves it there.* *She looks at the vine on the cairn, at the rows, at the exiles working.* “Chi Hua's Field,” she says at last, very quietly. *She doesn't cry. Thirty thousand years have worn that out of her.* *But she holds your hand so hard it hurts, and doesn't let go until the eclipse comes.*",
            thought: "My daughter's name, on something growing. Not on a grave. He gave me that. I never could have said it myself.",
          },
          {
            tone: "charm",
            label: "Name it the Second Cellar.",
            prompt: "The Second Cellar. Because thirty thousand years is long enough to drink from one.",
            reply:
              "*She laughs, warm and rough.* “The Second Cellar.” *She tries it out.* “Practical. Wicked. Slightly smug.” *She nods.* “Like you, boy. Done.” *She has it carved on a slab of the old throne, and the exiles toast it every eclipse.*",
            thought: "The Second Cellar. I'll be drinking from it for thirty thousand years more. With him.",
          },
          {
            tone: "noble",
            label: "Let the exiles name it.",
            prompt: "Let the exiles name it. They dug it. It's theirs as much as yours.",
            reply:
              "*She considers, then calls it to the court.* *After three duels, two arguments and one surprisingly moving speech from Marshal Tu, the exiles name it: The Place We Stayed.* *Chi Yue repeats it quietly.* “The Place We Stayed.” *She looks at you.* “That's better than anything either of us would have chosen. Don't tell them I said so.”",
            thought: "The Place We Stayed. My exiles named their home. Thirty thousand years of drifting, ended with three words.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A letter on scarlet paper, the seal pressed with a crimson thumbprint:* “I've been measuring rubble. Thirty thousand years, and I've only now noticed it's all drifting apart. Bring something heavy, boy.”",
        thought: "I've never measured anything beyond the sky. I tore it, I didn't survey it. Now I want to build on it. Strange age.",
      },
      {
        stage: 0,
        text: "*A letter on scarlet paper, carried through the sky by an exile with a fresh scar:* “My exiles think I've gone mad. Talking about ground and vines. Come and prove I haven't. Or prove I have, and enjoy it.”",
        thought: "Mad, they say. They said that about the sky too. They're usually right. It usually works.",
      },
      {
        stage: 1,
        text: "*A letter on scarlet paper, with a pinch of red earth folded inside:* “That's ground. Real ground. It doesn't move. I've been standing on it barefoot every morning. Don't laugh.”",
        thought: "Red dirt in an envelope, sent to a Sovereign. I'd have killed anyone else for knowing I was this sentimental.",
      },
      {
        stage: 1,
        text: "*A letter on scarlet paper, the seal half-melted:* “My exiles have formed a council against digging. I've told them the Lord of the Torn Sky will address them personally. Come and be persuasive.”",
        thought: "I could make them dig. I want them to want to. That needs him. Things that need him are multiplying.",
      },
      {
        stage: 2,
        text: "*A letter on scarlet paper, smelling of turned soil:* “They're duelling for spades now. Marshal Tu won twice. I need vine cuttings and roots from below the sky. Tough ones. Like you.”",
        thought: "My exiles fight to dig. I'm sending for twigs. Thirty thousand years of war and I'm writing shopping lists.",
      },
      {
        stage: 2,
        text: "*A letter on scarlet paper, carried by Marshal Tu himself, very muddy:* “The first row is dug. I watched them all day. I didn't say a word. I'm told that's called being proud.”",
        thought: "Proud of them, and quiet about it. Like a grandmother. Heaven help us all.",
      },
      {
        stage: 3,
        text: "*A letter on scarlet paper, the seal pressed slightly crooked:* “The vines are planted. Now we wait, they say. I don't wait. I've never waited. Come and stop me doing something foolish.”",
        thought: "Thirty thousand years and I'm about to be defeated by a twig. I need him here to keep me from tearing them up.",
      },
      {
        stage: 3,
        text: "*A letter on scarlet paper, with a small dried flame lily pressed inside:* “I planted the last cutting by the cairn. I'm not discussing it. I wanted you to know.”",
        thought: "Chi Hua's window box. I said it was a waste of time. I'm growing her a vine. He'll understand. He always does.",
      },
      {
        stage: 4,
        text: "*A letter on scarlet paper, the writing unusually large:* “A BUD. One. Green. On the vine by the cairn. I didn't execute anyone. Come and look at it.”",
        thought: "A bud the size of a fingernail. I've seen stars born. I've never been this excited about anything this small.",
      },
      {
        stage: 4,
        text: "*A letter on scarlet paper, smelling faintly of crushed grapes:* “Harvest is coming. I've written a new law: the Lord of the Torn Sky treads first. Bring clean feet. I won't.”",
        thought: "A law about grape-treading. Thirty thousand years of one law, and now I'm writing laws about feet. Delicious.",
      },
      {
        stage: 5,
        text: "*A letter on scarlet paper, the seal stained purple:* “The vintage is resting in casks. My exiles visit it like a newborn. One of them sang to it. I didn't stop him.”",
        thought: "Exiles singing to barrels. My court of the damned has become a village of winemakers. I've never been happier. Don't tell them.",
      },
      {
        stage: 5,
        text: "*A letter on scarlet paper, the thumbprint seal faintly purple:* “The exiles want to plant an orchard next. I said yes before thinking. Come home and help me regret it.”",
        thought: "Orchards, now. Thirty thousand years of tearing things down, and I can't stop growing things. It's his fault. Entirely.",
      },
    ],
    courtGreetings: [
      "*She hauls you onto the scarlet throne beside her before you've finished your bow.* “Husband. Ten thousand years ago you bowed and left. Now you sit and stay.” *She hands you her cup.* “I prefer the new arrangement. Drink.”",
      "*She is standing barefoot at the edge of the rubble, looking out over the void with a cup in her hand, and doesn't turn when you come.* “Do you know what I've started liking, boy? Things that grow slowly.” *She turns, and her smile is wicked and warm.* “You, for instance. Took ten thousand years. Worth it.”",
      "*Her exiles cheer as you climb the floating rubble; she lets them.* “They like you,” she says, unimpressed. “They think you're good for my temper.” *She pulls you close by the sash.* “You aren't. You're terrible for it. That's why I keep you, husband.”",
      "*She is dicing with two exiles on a floating rubble-island, and losing, loudly.* “Husband. Sit. Lend me your luck. They've taken three of my rings.” *You win them back. She kisses each one as she slides it on.* “Ten thousand years ago you'd have lectured me on gambling. Now you cheat for me.” *Delighted:* “Marriage.”",
      "*Marshal Tu's wardens are sweeping the rubble-islands as you arrive, and she watches them from the throne over her wine.* “They tidy now. Thirty thousand years of exiles who never owned a broom, and look at them.” *She pats the arm of the throne.* “Something has them thinking they'll still be here tomorrow. Sit, husband. I suspect it's you.”",
      "*The eclipse is turning the whole Abyss red as you arrive, and she watches it with her chin on her hand.* “Every ninety-nine days. Thirty thousand years of them.” *She holds out a hand to you without looking.* “I used to count them to stay angry. Now I count them because you're usually here for them. Sit, husband.”",
    ],
    homeNotes: [
      {
        stage: 0,
        text: "*A note on scarlet paper, pinned to your bedpost with a hairpin:* “I've been measuring your mountain, boy. It doesn't drift. Nothing beyond the sky stays put long enough to plant, so bring me ore heavy enough to pin rubble together and I'll give my exiles some ground.”",
        thought: "Ten thousand years I wouldn't set foot below the sky. Ten days on his mountain watching things sit still, and I've caught ideas like a fever.",
      },
      {
        stage: 1,
        text: "*A note on scarlet paper with a pinch of red earth folded inside:* “Marshal Tu writes that the anchor holds and the ground doesn't move, and that my exiles have formed a council against it. They think ground means tamed. Come back up with me and be persuasive, husband; I'll be decorative.”",
        thought: "I could tell them from here. They'd think the old woman's gone soft below the sky. They need to see him, and they need to see me with my claws on.",
      },
      {
        stage: 2,
        text: "*A note left in your herb garden, beside a very obvious hole:* “They're duelling for spades now, Tu says, and I need rootstock from below the sky, the toughest you've got. I've started with yours; don't look at the hole.”",
        thought: "His herbs are stubborn things. Mountain-grown, frost-bitten, roots like fists. Exactly what my sky needs.",
      },
      {
        stage: 3,
        text: "*A note on scarlet paper, the seal pressed crooked:* “The vines are in, and now we wait a season. I don't wait; I've never waited. Take me up there and hold my hands if I try to dig them up to check.”",
        thought: "I've sent Tu nine letters asking about the vines. He's answered four. I'll forgive him. Eventually.",
      },
      {
        stage: 4,
        text: "*A note on scarlet paper, smelling faintly of crushed grapes:* “Tu writes that the grapes are black and heavy and the exiles are guarding them with swords. Harvest, boy. By my new law the Lord of the Torn Sky treads first, so wash your feet and come barefoot.”",
        thought: "Thirty thousand years of one law, and now I'm writing laws about feet. From his bed. Delicious.",
      },
      {
        stage: 5,
        text: "*A note on scarlet paper, the thumbprint seal stained purple, left beside a small dusty bottle:* “The first vintage, carried down through the sky by Tu himself, who wept. It's terrible, and it's the best thing I've drunk in thirty thousand years. Drink it with me tonight, husband, and then let's go up and plant an orchard.”",
        thought: "A young wine, made by my exiles on ground of their own, and I drank it on his mountain. I've never tasted anything that wasn't older than me before.",
      },
    ],
  },
};
