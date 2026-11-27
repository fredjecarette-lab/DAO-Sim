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
              "*She goes very still while your thumb brushes her cheek.* “Soot.” *She looks at the black on your thumb, then at you.* “Nobody has dared touch my face to fix it in twelve centuries.” *She doesn't wipe the sleeve. She keeps that one.*",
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
              "*She looks up at you for a long time, then writes slowly.* ‘I didn't know I was doing it.’ *A pause, then more:* ‘Don't tell the court.’ *She wipes the slate clean, thinks, and writes one last word before closing her eyes:* ‘Happy.’",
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
              "*She lowers the ledger.* “That's not true.” *A pause.* “...Is it?” *She looks at the names for a long time.* “I wanted them to choose a city. If they chose me instead,” *she closes the ledger carefully,* “then I'd better deserve it. That's a much harder gate to keep.”",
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
        text: "*A letter sealed in black wax, with a fleck of iron dust pressed into it:* “The smiths have stopped trembling when I visit the forges. One asked me to pass the tongs. I passed them.”",
        thought: "An empress passing tongs to a smith. If my old emperor could see me, he'd die again. Good.",
      },
      {
        stage: 1,
        text: "*A letter sealed in violet wax:* “Shadow Maiden Zi says a gate without watchmen is an invitation to every slaver in the Nine Provinces. She is right, and I hate it when she's right. Lend me your owls.”",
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
        text: "*A letter sealed in black wax, smelling faintly of black orchid:* “The Minister of Rites has asked whether the new gate will also have a headsman. I said only for people who ask silly questions. He's stopped asking.”",
        thought: "The court is afraid of the gate, and I'm teasing them about it. Twelve centuries and I've only just learned that fear can be funny.",
      },
      {
        stage: 3,
        text: "*A letter in poisoned ink, the envelope marked ‘Gloves, villain’:* “Two righteous sects say they'll burn the gate before it opens. I'd like them to meet you first. I suspect they'll change their minds.”",
        thought: "I could poison them both before supper. I'd rather they simply look at him and lose their nerve. Cleaner. Funnier.",
      },
      {
        stage: 4,
        text: "*A letter sealed in violet wax, the seal pressed slightly crooked:* “The gate is finished except for the words over it. Every line I write comes out as a threat. Come and sit with me.”",
        thought: "I've written ten thousand decrees and I can't write one welcome. I need him beside me, and I'm tired of pretending I don't.",
      },
      {
        stage: 4,
        text: "*A letter sealed in black wax, with a child's paper lantern folded inside:* “The lantern-makers' daughter made this for me. I'm told it's a lantern. I'm keeping it with the crown jewels.”",
        thought: "A crushed paper lantern beside my crown. The treasurer wept. I didn't explain.",
      },
      {
        stage: 5,
        text: "*A letter sealed in violet wax, carried in by the soup man himself, who insisted:* “Forty more came through the gate today. I greeted every one. You may tell me I'm insufferable about it.”",
        thought: "Forty strangers who chose my city. I've stopped counting the days between his visits and started counting arrivals. Almost.",
      },
      {
        stage: 5,
        text: "*A letter sealed in violet wax, smelling of black orchid:* “The court has stopped carrying knives in their sleeves. They carry lanterns now. Come home and be appalled with me.”",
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
  },
};
