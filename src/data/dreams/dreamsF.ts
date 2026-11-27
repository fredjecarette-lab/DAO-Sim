// "Her dream", writer F: the three realm sovereigns of the first campaigns (yunxi, chilian, fengzhi).
// Each dream is tied to her realm and its people, so going back to her court is worth it. See ./types.ts.
import type { Dream } from "./types";

export const DREAMS_F: Record<string, Dream> = {
  /* ================================================================ Fairy Yun Xi · Azure Mist */
  yunxi: {
    title: "A Lamp on Every Terrace",
    goal: "To put a share of the mist into the hands of all hundred and eight terrace families, so that Azure Mist keeps itself and its guardian is free to live.",
    opening:
      "*Some evenings after the oldest ward closed, you find Yun Xi on the top terrace with the dusk lamp unlit in her hands.* “When the ward closed I felt every terrace at once, Sect Master. A hundred and eight small pulses, like a hand on each of my wrists.” *She turns the lamp over.* “For a century the valley has climbed up to me. Every quarrel, every offering, every fear. I stood at the top so no one else would have to.” *Her voice is calm, and very certain.* “I should like to walk down. To put a little of the mist into every family's hands, until the valley can hold its own ward on the nights I am beside you, or asleep, or simply out walking.” *She lights the lamp at last.* “Help me give my valley away. I think it is the only way I will ever get to keep it.”",
    steps: [
      {
        title: "Down the Hundred and Eight Terraces",
        ask: "Come to Azure Mist in person. I mean to walk down my own terraces, family by family, and I would rather not walk alone.",
        need: { kind: "court" },
        scene:
          "*She has never once walked down. The custom runs the other way, and the first family nearly drops their rice basket when the guardian steps off the stair onto their terrace with her lord behind her.* *Yun Xi accepts their tea, admires their lotuses with a century of grave courtesy, and then asks them something no Fairy has ever asked: whether they would be willing to hold a lamp of her mist.* *Some are frightened. Some weep. One old man asks if she is dying, and she laughs aloud, which frightens him more.* *By the fortieth terrace she has drunk forty cups of tea. By the eightieth you are carrying her shoes. At Granny Wen's terrace near the bottom she is handed a boiled egg and told to eat it, and she does, sitting on the wall with her bare feet swinging.* “I knew all their grandmothers' names,” *she says quietly, watching the children stare.* “I did not know a single child's. A hundred years, and I never once sat at their tables.” *She brushes the shell from her lap.* “Twenty-eight more. Then you may carry me back up.”",
      },
      {
        title: "Hearts for the Lamps",
        ask: "Each family's mist-lamp needs a heart of spirit quartz or another arcane stone, something that can remember a ward.",
        need: { kind: "materials", category: "Arcane" },
        scene:
          "*She works at the pavilion table with the quartz laid out in rows, cutting each heart to the size of a lotus seed with a blade of cold mist.* *You hold each stone while she breathes into it. A thread of white curls inside the quartz, settles, and begins to glow a soft, impossible blue, the blue of the lotuses since the pact.* “Patience is the whole of it. Mist does not like to be told where to live. It must be asked, and then left alone to decide.” *The first heart takes. She sets it in a paper lamp and holds it up, and the thread inside drifts at once to the side of the lamp nearest you.* *Yun Xi regards it with tremendous dignity.* “That is a fault in the quartz.” *The second heart does the same. So does the third.* *She sets down the blade and covers her face with one hand, shoulders shaking.* “It has learned from me. Every lamp in the valley will lean towards you, and the whole valley will know why.” *She gives the first lamp to Elder Sister Qing, the spring keeper, who holds it up, watches the light lean, and says nothing at all, very loudly.*",
      },
      {
        title: "The Mist-Step in Plain Words",
        ask: "Raise your Archive Pavilion. I am writing the mist-step down for farmers and children, and need its shelves and copyists.",
        need: { kind: "building", id: "scripture_tower" },
        scene:
          "*She learned the mist-step from a fragment so old it crumbled as she read it, and every teacher since has written it the same way: in eleven hundred characters no farmer could read.* *Yun Xi means to write it in a hundred.* *It takes her nine days in your Archive Pavilion. She drafts a line, frowns, strikes it, drafts it again. On the sixth night she pushes the paper across the table to you in despair.* “Breathe as the morning breathes,” *she reads aloud.* “It is true, and it is useless. No one knows how the morning breathes.” *You suggest she write what she says to the terrace children when they ask: breathe in as if smelling soup, out as if cooling it.* *She stares at you. Then she writes it down, exactly so, and does not strike it out.* *The copies go down to the valley tied with lotus string. Within a month an eighty-year-old grandmother on the forty-second terrace raises her first wisp of mist, shrieks, and drops her ladle into the spring.* *Yun Xi hears the shriek from the top of the valley and smiles all afternoon.*",
      },
      {
        title: "A Root Strong Enough",
        ask: "The shared ward roots in Cloudpeak's vein through you, and a hundred and eight hearts weigh more than one. Grow stronger.",
        need: { kind: "realm" },
        scene:
          "*When you come out of seclusion she is waiting at the door, which she will later deny.* *She lays her palm flat against your chest without asking and closes her eyes, reading the vein beneath your ribs the way she reads the valley.* *Through the lotus mark on your wrist you feel it too: the root of the pact running from Cloudpeak down into her deepest spring, and from the spring outward, into a hundred and eight blue hearts on a hundred and eight terraces, every one of them pulling gently at you.* *Then the pull settles. The weight is carried.* “There,” *she breathes.* “It holds. It holds without me.” *Her hand stays where it is.* “I have been the strongest thing in my valley for a hundred years. I did not know how tired that had made me until something stronger took the weight.” *She opens her eyes, and they are wet, and she does not trouble to hide it.* “You will have to forgive me. I am going to be very foolish about this for a little while.” *She is foolish about it for most of the evening, and you do not complain once.*",
      },
      {
        title: "The First Night Without Her",
        ask: "At the new moon the valley holds the mist without me for one whole night. Be here. I do not trust myself to sleep.",
        need: { kind: "court" },
        scene:
          "*She chooses the valley mouth, where the mist ends in a line so clean you could draw it with a brush, and sits on a flat stone just outside it with her hands folded in her lap.* *At dusk the families light their lamps. At the top terrace, for the first time in a century, no one stands.* *She is perfectly calm for an hour. In the second hour her fingers begin to twitch. Near midnight a wind comes down off the hills, the mist ripples along the terraces, and her hand lifts on its own, reaching for it.* *You take the hand before it gets there.* “I know,” *she says, very low.* “I know. Let them.” *The ripple passes. A hundred and eight small lights steady themselves, one after another, the way a field of lotuses rights itself after rain.* *You do not remember when she fell asleep. You only know that at dawn her head is on your shoulder and her hair is damp with dew, and the mist is exactly where it was, and she is laughing quietly into your sleeve.* “I slept,” *she says, astonished.* “I slept outside my own valley, and it was still there in the morning.”",
      },
    ],
    celebration: {
      title: "The Festival of a Hundred and Eight Lamps",
      scene:
        "*The valley chooses the day itself, and tells her afterwards, which she pretends to find impertinent.* *At dusk the lamps are lit from the bottom terrace upward, the custom of a century turned on its head: Granny Wen first, her lamp held high in both shaking hands, then her neighbours, then theirs, a slow tide of blue climbing the hill until every terrace glows and the mist rises from all of them at once, not from the top, but from everywhere, the whole valley breathing out together.* *The penitents who once roped off the springs carry water up the stair without being told. Elder Sister Qing makes them carry it twice, and weeps openly while she does. The terrace children run the mist-step along the walls in a hundred clumsy, joyful little clouds.* *At the top Yun Xi sets down the dusk lamp she has lit every evening for ten years, as she always does. Then she takes your arm and walks down.* *No one climbs to her. At every terrace a family raises its lamp as she passes, and she bows to each of them, a deep bow of the old Azure Mist style that no guardian has ever given her own people.* *At the valley mouth she stops at the line where the mist ends and looks back. The mist follows her a step, curls once around her ankles, and then, quite calmly, returns to the terraces and stays there.* *She stands outside her valley, and the valley holds.* “I gave it away,” *she says, and her voice is not steady at all.* “And it is still mine. More mine than it has ever been.” *She turns to you with the lamplight of a hundred and eight terraces behind her.* “Take me somewhere, Sect Master. Anywhere. I have never been anywhere in my life.”",
      glyph: "霧",
      boon: "qi",
      boonLabel: "The valley's shared mist",
      painting:
        "At dusk on the hundred and eight lotus terraces of Azure Mist, every family raises a glowing blue mist-lamp while Yun Xi, in white and azure, walks down the stair on the Sovereign's arm towards the valley mouth.",
    },
    beats: [
      {
        stage: 0,
        title: "A List by Lamplight",
        scene:
          "*You find her at the pavilion table with a long sheet of paper and a dish of lotus seeds roasting on the brazier, writing the families of the hundred and eight terraces from memory.* *She has reached the sixtieth and stopped, brush in the air.* “I know the grandmother's name. I know her mother's. I do not know the name of the child who waves at me every morning from the wall.” *She sounds mildly appalled.* “A century of vigilance, Sect Master, and I have been watching the wrong things.”",
        options: [
          {
            tone: "noble",
            label: "Tell her that is why she is walking down",
            prompt: "That's why you're walking down, Yun Xi. You'll learn the child's name the way everyone else does. By asking.",
            reply: "*She considers this, then writes a small blank space after the sixtieth family, very neatly, like a promise.* “By asking.” *A faint, wry smile.* “I have been asked things for a hundred years. It will be strange to be the one who asks.” *She shells a lotus seed and sets it in your palm.* “I find I am looking forward to it.”",
            thought: "A blank space on the list. The first thing in a century I have left unfinished on purpose.",
          },
          {
            tone: "charm",
            label: "Guess the child's name, badly",
            prompt: "Little Lotus. Little Puddle. Little Waves-Too-Much.",
            reply: "*She presses her lips together, which does not work, and then laughs into her sleeve.* “You are a terrible influence on serious work.” *She dips her brush and, with great ceremony, writes ‘Little Waves-Too-Much’ in the blank space.* “There. Until I am corrected.” *She is still smiling when the seeds begin to burn.*",
            thought: "I wrote his nonsense on a list for the valley's oldest families. If Elder Sister Qing ever sees it, I shall blame the mist.",
          },
          {
            tone: "intimate",
            label: "Take the brush gently from her fingers",
            prompt: "*You take the brush from her fingers, set it down, and fold her cold hand into both of yours.* Sixty is enough for tonight.",
            reply: "*She looks down at your joined hands as if they were a page she had not expected to find in the book.* “Sixty,” *she agrees softly.* *Her mist creeps across the table and over the list, blurring the wet ink of the last name, and she does not call it back.* “The rest can wait until morning. I have discovered that things can wait. It is a very recent discovery.”",
            thought: "He takes my brush the way he takes my hand: as if both were tired, and he had all the time in the world.",
          },
        ],
      },
      {
        stage: 1,
        title: "The Lamp That Leans",
        scene:
          "*Elder Sister Qing's lamp hangs at the spring-keeper's door, and every time you pass it the thread of mist inside drifts to the near side of the paper and presses there, like a cat at a window.* *Yun Xi, walking beside you, keeps her eyes very firmly on the path.* “Do not look at it. It only encourages it.” *The thread presses harder.* “Sect Master. I said do not look.”",
        options: [
          {
            tone: "charm",
            label: "Wave at the lamp",
            prompt: "*You give the lamp a small, courteous wave as you pass.*",
            reply: "*The thread inside spins in a tiny, delighted circle.* *Yun Xi stops on the path and closes her eyes.* “You have made it worse. Now it will do that for the spring keeper, and she will ask me why, and I will have to say something dignified.” *A long pause.* “There is nothing dignified to say. It is simply in love with you, like its mother.”",
            thought: "Like its mother. I said it out loud, on a public path, about a lamp. A hundred and twenty years old and undone by stationery.",
          },
          {
            tone: "noble",
            label: "Tell her the valley should see it",
            prompt: "Let them see it. The valley spent a century not knowing what you wanted. Now a lamp tells them.",
            reply: "*She is quiet for a few steps.* “They left me rice for a hundred years and never once asked how I was.” *She glances back at the leaning light.* “Now Elder Sister Qing asks every morning, with her eyebrows.” *Her mist curls warm around your wrist.* “I suppose that is a kind of asking. I suppose I like it.”",
            thought: "A lamp that tells the whole valley I am happy. I would never have said it. Perhaps it is better that something did.",
          },
          {
            tone: "villain",
            label: "Suggest she could simply re-cut the quartz",
            prompt: "You could re-cut the hearts. A guardian who wanted it hidden could hide it.",
            reply: "*She stops and looks at you, and for a moment the air on the path drops a degree.* “I could.” *Then, quite deliberately, she lets the cold go.* “I will not. I hid what I wanted for a century, and I was very good at it, and it was the loneliest skill I ever learned.” *She takes your arm.* “Let it lean.”",
            thought: "He offered me the old way out, to see whether I would take it. I did not. I think he knew I would not.",
          },
        ],
      },
      {
        stage: 2,
        title: "Soup, Cooling",
        scene:
          "*On the top terrace a row of children sit cross-legged with their eyes squeezed shut, breathing in as if smelling soup and out as if cooling it, while Yun Xi walks behind them adjusting a shoulder here, a chin there.* *One small boy produces a wisp of mist, gasps, and inhales it straight back up his nose.* *Yun Xi turns away very fast and looks at you, her face perfectly composed and her eyes streaming.*",
        options: [
          {
            tone: "charm",
            label: "Ask if that is in the primer",
            prompt: "Is that in the primer? Step six: sneeze.",
            reply: "*She makes a small, strangled sound.* “Step six is not to be discussed.” *Behind her the boy sneezes his mist out again, delighted, and tries to do it on purpose.* “Oh no,” *she says faintly.* “He has invented a technique. I shall have to write it down. I shall have to give it a name.”",
            thought: "Eleven hundred characters, the old texts. None of them warned about noses. The young are wonderful and terrible.",
          },
          {
            tone: "noble",
            label: "Kneel and help the boy try again",
            prompt: "*You kneel beside the boy and breathe slowly with him, in and out, until his next wisp rises and stays.*",
            reply: "*The wisp hangs over his palm, wobbling, and he stares at it as though it were a dragon.* *Yun Xi comes to stand beside you, very still.* “When I was his age I learned alone, from a fragment that crumbled as I read it.” *Her hand rests lightly on your shoulder.* “He will learn from a man who knelt in the dust for him. He will not remember it. I will.”",
            thought: "I learned the mist from dead paper. These children will learn it from people who love them. That is the whole of what I wanted, and I did not know it.",
          },
          {
            tone: "intimate",
            label: "Wipe her eyes with your sleeve",
            prompt: "*You step close and wipe the tears of laughter from under her eyes with the edge of your sleeve, in full view of the class.*",
            reply: "*She goes very pink and does not step back.* *Twelve children open their eyes at once.* “Breathe,” *she tells them, with enormous authority.* “Eyes closed. Soup.” *They obey, giggling.* *Under her breath, to you:* “Now they will have a new game. The Fairy and her lord, wiping each other's faces.” *She takes your sleeve and keeps it.* “I do not object.”",
            thought: "Twelve witnesses. By evening it will be all over the valley. I am a guardian with no secrets left, and I have never felt so safe.",
          },
        ],
      },
      {
        stage: 2,
        title: "Frost on the Teacup",
        scene:
          "*A letter from {other} lies open on the pavilion table where you left it, and Yun Xi is pouring tea a little way off, very serenely, as the cup in her hand grows a fine white skin of frost.* “It was not my intention to read it,” *she says.* “The mist did. The mist has no manners.” *She sets the frozen tea before you.* “She writes a very warm letter, Sect Master. Very warm. It is a wonder the paper did not catch.”",
        options: [
          {
            tone: "intimate",
            label: "Drink the frozen tea anyway",
            prompt: "*You lift the cup and drink, ice and all, without looking away from her.*",
            reply: "*She watches you crunch frost with mounting outrage, and then, despite herself, she laughs.* “You are impossible.” *The frost on the pot melts; steam rises again.* “I have outlived jealousy, I told myself. I am a hundred and twenty years old.” *She sits beside you, close enough that her mist folds round you both.* “It appears I have not outlived anything at all. Pour me a cup. A warm one.”",
            thought: "He drank my temper and smiled at me over it. I am not a jealous woman. I am merely a woman, which I keep forgetting.",
          },
          {
            tone: "noble",
            label: "Tell her plainly where your heart is",
            prompt: "She writes warmly. I climb your terraces on foot. You know which of those means more.",
            reply: "*The frost stops spreading.* *She studies you for a long moment over the rim of her own cup.* “I know.” *She sets the cup down.* “I knew before I froze the tea. I froze it anyway, because I wanted to, and I have so rarely let myself want anything that even this feels like a luxury.” *A small, rueful smile.* “Forgive me the cup. I will not apologise for the wanting.”",
            thought: "On foot. Every time, on foot, all hundred and eight. Of course I know. I simply wished to hear it said.",
          },
          {
            tone: "charm",
            label: "Suggest she write back to {other} herself",
            prompt: "Write back to her, then. One of your letters. The kind with a pickled lotus seed in it.",
            reply: "*Her eyes glint, cool and very pleased.* “A pickled lotus seed.” *She takes up a brush with alarming speed.* “No. Something subtler. A pressed lotus from our terraces, and a single line wishing her every warmth, since she seems to have so much to spare.” *She writes it in her flawless hand, folds it, and hands it to you to send.* “There. Now I am in an excellent mood.”",
            thought: "Our terraces. I wrote ‘our’ without thinking. I meant it as a blade, and it came out a vow. Very well. Let her read both.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "Reading the Vein",
        scene:
          "*Morning in the mist pavilion. The light comes white through her mist and she lies against your side with one cool fingertip tracing the line of your meridians down your chest, slowly, like a scholar following a sentence.* “Your vein is deeper since the breakthrough. I can feel the whole valley in it, if I listen.” *Her finger pauses low on your ribs.* “I am listening very carefully, husband. It is important work. I may be some time.”",
        options: [
          {
            tone: "intimate",
            label: "Tell her to take all the time she likes",
            prompt: "Take all the time you like. I'm not going anywhere.",
            reply: "*She smiles without opening her eyes.* “Good.” *Her fingertip resumes its slow, attentive path, and her mist draws itself close and warm over both of you like a second quilt.* “A hundred years I rose before the sun to listen for the road. I have decided the road can listen for itself.” *She settles her cheek against your shoulder.* “I am listening to you instead.”",
            thought: "My husband's heartbeat under my hand, and the whole valley inside it. There is no ward in any scroll as good as this.",
          },
          {
            tone: "charm",
            label: "Ask what the valley is saying",
            prompt: "And what does the valley say?",
            reply: "*She tilts her head, pretending to listen.* “The forty-second terrace says its grandmother has made mist in the soup again. Granny Wen says I am lazy and should be ashamed.” *Her lips curve.* “And the vein says its lord is very warm and his wife should stay exactly where she is.” *She props her chin on your chest.* “I am inclined to obey the vein.”",
            thought: "I invented the vein's opinion and then obeyed it. Married women are permitted such things. I looked it up.",
          },
          {
            tone: "noble",
            label: "Ask if the weight is easier now",
            prompt: "Is it easier now? Carrying the valley.",
            reply: "*Her finger stills.* *She thinks about it honestly, as she thinks about everything.* “I am not carrying it. That is the strange part. I keep reaching for the weight in the mornings, the way one reaches for a step that is not there.” *She presses a kiss to the place over your heart.* “You took it so gently I did not feel it go. I only feel what is left. It is mostly you.”",
            thought: "He asks after the weight, not the woman. That is why I can give him both.",
          },
        ],
      },
      {
        stage: 4,
        title: "Granny Wen's Verdict",
        scene:
          "*Granny Wen has climbed all hundred and eight terraces, at her age, to deliver a basket of eggs and an opinion.* *She looks Yun Xi up and down on the pavilion steps and announces that the Fairy has gone soft, lazy and late to rise, and that it suits her better than anything in a hundred years.* *Then she pinches your arm, as one tests a melon, nods approvingly, and goes back down.* *Yun Xi stands holding the eggs in total silence.*",
        options: [
          {
            tone: "charm",
            label: "Ask if she passed the melon test",
            prompt: "I believe I passed.",
            reply: "*Yun Xi's composure lasts exactly one more breath before she sits down on the step and laughs until the eggs are in danger.* “She pinched you. The Lord of Azure Mist. On my steps.” *She wipes her eyes.* “A century of grave courtesy, and my people pinch my husband like produce.” *She leans on your shoulder, still shaking.* “I have never been so proud of them.”",
            thought: "Soft, lazy, late to rise. From Granny Wen, that is a blessing. I may have it carved on the stele.",
          },
          {
            tone: "noble",
            label: "Tell her Granny Wen is right",
            prompt: "She's right. You look like someone who sleeps now.",
            reply: "*She looks down at the eggs.* “I do sleep now.” *She says it as if confessing to a theft.* “Last night I did not wake once. I did not listen for the road, or the reeds, or the spring.” *A small breath.* “Ten years ago two hungry children climbed my stair and I have slept lightly ever since. I had forgotten what it is to be the one who is kept.”",
            thought: "Kept. Not keeping. The valley keeps itself, and he keeps me, and I sleep like a girl.",
          },
          {
            tone: "intimate",
            label: "Take the basket and her hand together",
            prompt: "*You take the basket in one hand and hers in the other.* Come on. Let's be lazy and late somewhere.",
            reply: "*She lets herself be led back inside, and her mist draws the curtains behind you without being asked.* “Late,” *she murmurs.* “Lazy.” *She sets the basket down somewhere and forgets it at once.* “I intend to deserve every word of it, Sect Master. Granny Wen climbed a very long way to say it.”",
            thought: "The eggs were cold by evening. Granny Wen would understand. Granny Wen, I suspect, would approve.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "The Morning After the Lamps",
        scene:
          "*It is nearly noon when you find her on the top terrace, still in yesterday's azure, staring down at the valley as though she has misplaced something.* “I overslept.” *She sounds scandalised.* “The sun rose without me. The families went to their terraces without me. Granny Wen hung out her washing, and Elder Sister Qing scolded the penitents, and the mist simply... went on.” *She turns to you, bewildered and glowing.* “No one needed me at all this morning. It is the most wonderful thing that has ever happened to me.”",
        options: [
          {
            tone: "noble",
            label: "Tell her they still love her",
            prompt: "No one needed you. Every one of them still looked up here this morning, though. To see you smile.",
            reply: "*She looks down again, more slowly this time.* *On the terraces, one by one, small figures are turning their faces up to the pavilion; a child waves from the sixtieth wall.* *Yun Xi lifts her hand and waves back, a little awkwardly, as if she has never done it before.* “Little Waves-Too-Much,” *she says softly.* “Her name is Mei. I asked.”",
            thought: "Not needed. Loved. I did not know there was a difference until this morning, and now I cannot stop seeing it.",
          },
          {
            tone: "charm",
            label: "Propose she oversleep again tomorrow",
            prompt: "Then oversleep again tomorrow. Purely to make certain it wasn't luck.",
            reply: "*Her eyes narrow with slow, delighted interest.* “A test.” *She considers the valley with a scholar's gravity.* “One morning is an anecdote. Two is a pattern. Three would be a proof.” *She takes your arm and turns back towards the pavilion.* “I shall need a great many mornings, Sect Master, for the result to be sound. You had better stay for all of them.”",
            thought: "I have made sleeping late a field of study. A century of discipline, and this is where it led. I regret nothing.",
          },
          {
            tone: "intimate",
            label: "Wrap her in your outer robe",
            prompt: "*You shrug off your outer robe and put it round her shoulders, over the creased azure.*",
            reply: "*She draws it close and breathes in, unembarrassed.* “I have not slept in my festival clothes since I was a girl.” *Her mist slips inside the robe with her, warm.* “I woke and reached for the valley, and found your arm instead. I lay there a long while deciding which I would rather hold.” *She leans against you.* “It was not a difficult decision.”",
            thought: "Yesterday's silk, his robe, noon sun. I look like a woman who has been very happy and very careless. I am both.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "Her First Market",
        scene:
          "*Cloudpeak's market town, and Yun Xi in a plain blue robe with her hair pinned like any traveller's, standing before a stall of roasted chestnuts with the bewildered intensity of a scholar before a forbidden text.* “He says forty coppers for a bag.” *She lowers her voice.* “I have no idea whether that is robbery. I have never bought anything in my life. People simply left rice on my steps.”",
        options: [
          {
            tone: "charm",
            label: "Let her haggle on her own",
            prompt: "Haggle with him. I'll watch.",
            reply: "*She turns to the chestnut seller with the full weight of a century behind her eyes, and says, very gently, “Thirty.”* *The man looks into those eyes and quietly gives her two bags for nothing.* *Yun Xi walks away with them, appalled.* “I did not mean to do that. I only looked at him.” *She hands you a chestnut.* “I shall have to learn to look at people less.”",
            thought: "My first purchase, and I robbed the man by accident with my face. The world outside the valley has a great deal to teach me.",
          },
          {
            tone: "noble",
            label: "Pay the full price, and a little more",
            prompt: "*You pay the forty coppers and add ten for the seller's trouble.* Forty is fair. He's been roasting since dawn.",
            reply: "*She watches the seller's face brighten and turns this over thoughtfully as you walk on.* “Since dawn.” *She peels a chestnut with great care.* “I have spent a hundred years being given things. I never once wondered who rose before dawn to make them.” *She holds the chestnut out to you first.* “I would like to learn to give the extra ten. Teach me.”",
            thought: "Ten coppers. He gave them without thinking. I want to be the sort of woman who does not have to think, either.",
          },
          {
            tone: "intimate",
            label: "Buy them and feed her one, still hot",
            prompt: "*You buy the bag, crack a chestnut, and hold it, still hot, to her lips.*",
            reply: "*She takes it from your fingers in the middle of the market, and three passing aunties stop dead to watch.* *Yun Xi chews with great dignity, cheeks pink.* “Very good,” *she pronounces.* “Better than lotus seeds, which I will deny if anyone in the valley asks.” *She steals the bag and links her arm through yours.* “Another market. Tomorrow. I have a great deal of living to catch up on.”",
            thought: "Fed by hand in a public market. The aunties will talk. Let them. No one ever talked about me before, only to me.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "Until Noon, If We Like",
        scene:
          "*The spring pavilion, an ordinary morning. Yun Xi lies back in the warm water with her hair spread on the surface and her eyes half-closed, and makes no move at all to rise.* “For a century I bathed quickly, with one ear on the door.” *Her foot finds yours beneath the water.* “The valley keeps its own ward now, husband. There is no door I need to listen for.” *A slow, sidelong smile.* “I thought we might stay until noon. Or later. I have stopped keeping count.”",
        options: [
          {
            tone: "intimate",
            label: "Draw her back against you",
            prompt: "*You draw her back against your chest in the warm water and fold your arms around her.*",
            reply: "*She sighs, long and unashamed, and lets her whole weight rest on you.* “There.” *Her mist thickens over the water until the pavilion walls vanish.* “A hundred years I was the thing everyone leaned on.” *She turns her head and kisses your jaw, unhurried.* “Now I lean. It is very indulgent of me. I intend to be indulgent all morning.” *She is.*",
            thought: "Noon came and went. I did not notice it. I am married, and free, and in no hurry at all.",
          },
          {
            tone: "charm",
            label: "Note that Granny Wen will hear of this",
            prompt: "Granny Wen will hear the mist didn't lift until afternoon.",
            reply: "*She laughs, low and warm.* “Granny Wen has already sent eggs.” *She lifts one wet hand and gestures, without looking, at a basket by the door.* “Two dozen this time. The note says ‘For both of you’, and it is underlined twice.” *She sinks lower in the water, entirely unrepentant.* “I have decided my people are a great deal ruder than I knew, and I adore them.”",
            thought: "Underlined twice. The whole valley knows exactly what the Lady of Azure Mist does with her mornings. Good.",
          },
          {
            tone: "noble",
            label: "Ask what she wants to do with her freedom",
            prompt: "And when we do get out? What does a free woman want to do first?",
            reply: "*She considers it with her eyes closed.* “See the sea. I have read of it. Learn to cook something that is not lotus seeds. Climb a mountain that is not mine and look down at a valley that is not mine, and feel nothing at all but the view.” *She opens her eyes.* “And come home afterwards. With you.” *She nestles closer.* “But not before noon.”",
            thought: "He asked what I want. Not what I owe. A list came out so fast I must have been keeping it for a hundred years.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "The Children's New Game",
        scene:
          "*The terrace children have a new game.* *One child plays the Fairy, and walks down the walls from terrace to terrace while the others hold up pebbles for lamps; at the bottom the Fairy goes off visiting, and the whole valley has to keep the mist while she is gone.* *Yun Xi watches a round of it from the pavilion with an expression you have never seen on her, and then says quietly,* “They used to play me standing still.”",
        options: [
          {
            tone: "noble",
            label: "Tell her that is her legacy",
            prompt: "That's what they'll remember. Not the guardian who stood alone. The one who taught them to hold it.",
            reply: "*She watches the small Fairy skip off along the wall, waving.* “A hundred years of standing at the top, and they will remember the month I walked down.” *A soft, wondering laugh.* “I think I would rather be remembered for that. I think it was the better thing.” *She slips her hand into yours.* “I only wish it had not taken me so long.”",
            thought: "My legacy is a game where the Fairy leaves and everyone is fine. I could weep. I am weeping a little.",
          },
          {
            tone: "charm",
            label: "Ask who plays her lord",
            prompt: "Who plays me?",
            reply: "*She points, eyes dancing, at a small, very solemn boy trailing the Fairy and carrying her shoes.* “That is you. You carry the shoes. It is your whole part.” *She watches him with enormous satisfaction.* “I have never told anyone about the shoes. The valley simply knew.” *She tucks her arm through yours.* “Your reputation is permanent now, Sect Master. I hope you are pleased.”",
            thought: "Forever the man who carried my shoes down a hundred and eight terraces. It is a better legend than any sword.",
          },
          {
            tone: "intimate",
            label: "Ask if she wants to play",
            prompt: "Go on. Go and play yourself. I'll hold the pebbles.",
            reply: "*She looks at you, scandalised, and then at the children, and then, slowly, she stands and walks down to them.* *The children shriek with joy. The real Fairy is handed a pebble and told she must keep the mist while the pretend one goes visiting.* *She holds it in both hands with total gravity, and looks back up at you, and she is laughing like a girl.*",
            thought: "I played the valley in a children's game, holding a pebble, while a little girl played me. A hundred and twenty, and I had never once played anything.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A letter folded around a pressed blue lotus petal:* Sect Master, I have begun a list of the hundred and eight families and stopped at the sixtieth, where I discovered I do not know the name of the child who waves at me every morning. Come when you can. I should like to walk down with someone who already knows how to ask.",
        thought: "I wrote ‘with someone’ and crossed it out and wrote it again. He will see the crossing-out. Let him.",
      },
      {
        stage: 0,
        text: "*A letter sealed in frost-blue wax:* Elder Sister Qing asked me this morning why I was standing on the stair instead of at the top. I told her I was practising. She asked practising what, and I found I had no answer that would not make her cry.",
        thought: "Practising leaving. I could not say it to her. I can say it to him, on paper, from far away.",
      },
      {
        stage: 1,
        text: "*A letter that smells faintly of boiled eggs:* I have drunk a hundred and eight cups of tea and learned forty-one children's names. Granny Wen made me eat an egg on her wall with my feet swinging, and I would like you to know that I did it with great dignity.",
        thought: "I did not do it with great dignity. He was there. He knows. The letter is for my own sake.",
      },
      {
        stage: 1,
        text: "*A letter sealed in frost-blue wax, a little crooked:* Every lamp I cut leans towards Cloudpeak. I have tried nine hearts, and the ninth leans worst of all. I am no longer certain whether this is a fault in the quartz or a fault in me.",
        thought: "It is a fault in me. I hope he never has it mended.",
      },
      {
        stage: 2,
        text: "*A letter in a careful hand, with one line struck out many times:* The primer goes well, except for the first sentence, which I have now written forty ways. Breathe in as if smelling soup. You were right. I am a little cross about it.",
        thought: "A century of scholarship, beaten by soup. He will laugh when he reads it. I wanted to hear him laugh, even this far away.",
      },
      {
        stage: 2,
        text: "*A letter with a child's drawing of a cloud folded inside:* An old woman on the forty-second terrace made her first mist this morning and dropped her ladle in the spring. The whole valley heard her shriek. I have not stopped smiling, and Elder Sister Qing says it is unbecoming.",
        thought: "The drawing is of me. Apparently I am a cloud with a broom. I have pinned it above my bed.",
      },
      {
        stage: 3,
        text: "*A letter sealed in frost-blue wax:* Since your breakthrough the lamps no longer pull at me in the night. I keep waking to listen for the weight and finding it gone, as if someone had lifted a stone off my chest while I slept and forgotten to tell me.",
        thought: "He did not forget. He simply did it so quietly I did not feel it go. That is how he does everything for me.",
      },
      {
        stage: 3,
        text: "*A short letter, the brush pressed hard:* The terrace families have set two cups at every shrine again, one for me and one for you, and this time the children have added a third, for the lamps. I am told the lamps are thirsty. I have not corrected them.",
        thought: "Three cups. The valley has a new member of the family and it is made of quartz and mist. I am so happy I am becoming foolish.",
      },
      {
        stage: 4,
        text: "*A letter sealed in frost-blue wax, the seal pressed twice:* The new moon is close. I have told the families I will not stand at the top that night, and they nodded as if it were nothing. It is not nothing, Sect Master. Please do not be late.",
        thought: "Please. I wrote please to him. I have not written please to anyone since I was nineteen.",
      },
      {
        stage: 4,
        text: "*A letter that is only a few lines long:* I slept outside my own valley and it was still there in the morning. I keep walking to the valley mouth to look at it. The mist does not even glance at me. I have never been so pleased to be ignored.",
        thought: "Ignored by my own mist, and I could sing. A hundred years it would not let me go. Now it waves me off like a mother.",
      },
      {
        stage: 5,
        text: "*A letter wrapped around a little bag of roasted chestnuts:* I have bought chestnuts with my own coppers, and paid ten extra, as you taught me. The man thanked me as though I had done something remarkable. I think perhaps I had.",
        thought: "Ten coppers. The first gift I ever chose to give that no one needed. It felt like flying.",
      },
      {
        stage: 5,
        text: "*A letter sealed in frost-blue wax, smelling of lotus and rain:* The valley keeps itself, husband. Every evening a hundred and eight lamps, and one more at the top, for old times' sake. Come home when you can, and do not hurry on my account; I have learned to wait without being lonely, which I did not know was possible.",
        thought: "Home. I wrote home and meant the valley and him at once. There is no longer any difference.",
      },
    ],
    courtGreetings: [
      "*The mist does not part for you at the top terrace today. Yun Xi is sitting on a wall halfway down with her shoes off and a terrace child chattering at her elbow.* “Husband. I came to meet you and grew distracted. I am learning the children's names, and every one of them comes with a very long story.”",
      "*She is waiting at the pavilion with two bowls of roasted lotus seeds and a list.* “Granny Wen sends eggs, Elder Sister Qing sends complaints, and the forty-second terrace sends soup.” *She sets the list aside.* “I send only myself. Sit, and let the valley wait a little.”",
      "“A hundred years I stood at the top so no one else had to.” *She takes your arm the moment you reach the stair.* “Now I stand wherever you are. The valley says it suits me. The valley has grown very opinionated.”",
      "*Her mist slips down the terraces to meet you and winds round your wrists, warm.* “It still does that. A century of discipline, and it behaves like a puppy whenever you climb the stair.” *She does not call it back.* “I have stopped apologising for it.”",
      "*She is asleep on the pavilion cushions in the middle of the afternoon, a petition scroll open on her chest, and wakes only when you sit beside her.* “Oh. You are here.” *A slow, unembarrassed smile.* “Do not tell anyone. Actually, tell everyone. I like being caught.”",
      "“Husband.” *She steps into your arms on the top terrace in full view of the valley.* “When I was alone up here, I watched the road. Now I watch the road for you.” *Her mist closes around you both.* “It is a much better use of a guardian.”",
    ],
  },
};
