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
            reply: "*The thread inside spins in a tiny, delighted circle.* *Yun Xi stops on the path and closes her eyes.* “You have made it worse. Now it will do that for the spring keeper, and she will ask me why, and I will have to say something dignified.” *Mist gathers at her hem, and thins again.* “There is nothing dignified to say. It is simply in love with you, like its mother.”",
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
            reply: "*The frost stops spreading.* *She regards you with a century’s patience over the rim of her own cup.* “I know.” *She sets the cup down.* “I knew before I froze the tea. I froze it anyway, because I wanted to, and I have so rarely let myself want anything that even this feels like a luxury.” *A small, rueful smile.* “Forgive me the cup. I will not apologise for the wanting.”",
            thought: "On foot. Every time, on foot, all hundred and eight. Of course I know. I simply wished to hear it said.",
          },
          {
            tone: "charm",
            label: "Suggest she write back herself",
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
            reply: "*She looks down again, more slowly this time.* *On the terraces, one by one, small figures are turning their faces up to the pavilion; a child waves from the sixtieth wall.* *Yun Xi lifts her hand and waves back, a little awkwardly, as if she has never done it before.* “The child on the sixtieth wall,” *she says softly.* “Her name is Mei. I asked.”",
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
    homeNotes: [
      {
        stage: 0,
        text: "*A note tucked under your teacup, in her careful hand:* I have written to the terrace families that their guardian means to walk down the stair, family by family, and bring her lord. Granny Wen has already replied that she will boil eggs. We must go to Azure Mist soon, Sect Master, before she boils them all.",
        thought: "I live on his mountain now and still I wrote ‘their guardian’. The valley does not stop being mine because I sleep somewhere else.",
      },
      {
        stage: 1,
        text: "*A note folded around a chip of spirit quartz, left on your desk:* Elder Sister Qing writes that every family keeps asking when the lamps will come. I cut a heart from the quartz on your windowsill to practise, and it leans towards your chair. I will need a great many more stones, and I am not blaming the quartz.",
        thought: "I set the practice lamp on the far side of the room. By evening it had drifted to the edge nearest him. I have stopped pretending to be surprised.",
      },
      {
        stage: 2,
        text: "*A sheet of paper left on your pillow, half its characters struck out:* The lamps are lit in the valley, Elder Sister Qing writes, and every one of them leans north, as if looking for me. Now I am writing the mist-step for farmers and children, and your Archive Pavilion is so quiet that I may simply move in.",
        thought: "A hundred and eight lamps leaning towards a mountain I can see from my window. The valley misses me. I find I can bear it, which is new.",
      },
      {
        stage: 3,
        text: "*A note left beside your meditation cushion:* A grandmother on the forty-second terrace has made her first mist, Sect Master; the whole valley wrote to tell me, in eleven different hands. The ward must root through you now, and a hundred and eight hearts are heavy; go and grow stronger, and I will bring tea to your door and pretend I was passing.",
        thought: "Eleven letters about one dropped ladle. I have read them all twice and laughed at every one. I was never told the valley could be funny.",
      },
      {
        stage: 4,
        text: "*A note in frost-blue ink, tucked into your sleeve:* At the new moon the valley holds the mist without me for one whole night. I should like to spend it at the valley mouth with you, and I should like you to hold my hand when it reaches for the mist, because it will reach. Please plan the journey.",
        thought: "I could feel the valley from here if I tried. I am trying very hard not to try. He will have to hold that hand too.",
      },
      {
        stage: 5,
        text: "*A note on your teacup, wrapped around a pressed blue lotus:* Elder Sister Qing writes that the lamps were lit again last night, from the bottom terrace up, and no one looked to the top at all. I slept through it here, beside you, and did not wake once. Shall we go down for the next festival, husband, as guests?",
        thought: "Guests in my own valley. A century ago that would have broken my heart. This morning it made me laugh into my pillow.",
      },
    ],
  },

  /* ================================================================ Demoness Chi Lian · Crimson Lotus Gorge */
  chilian: {
    title: "The Spring of Return",
    goal: "To raise a spring beneath the scar her people fear, open to everyone who comes home to the Gorge, so that hers becomes the line that comes back.",
    opening:
      "*The crimson lotus flame still glows faintly in your palm when she calls you to the throne-spring at midnight, alone, wine warming on the rim.* “Three hundred years I've kept six sects charmed, indebted or frightened, boy. I'm bored of all three.” *She stretches in the steam and looks, for once, straight up at the red scar over the Gorge.* “Every Chi woman leaves. Fine. Then I'll build the thing they left behind. A spring under that scar, hot enough to wake the dead, open to anyone who comes home. Miners' sons who ran off to the rim sects. Girls who married into the Iron Whisk. Old fools who left for love and are too proud to crawl back.” *Her eyes come down to yours, very bright.* “And on the night it opens, every child in the Gorge points at that sky and laughs.” *She tilts her cup at you.* “Don't you dare call it sentiment. It's conquest.”",
    steps: [
      {
        title: "Mad Words in the Throne Spring",
        ask: "Come to the Gorge, boy. I'm about to say something mad to my court, and I want you in the water beside me when I do.",
        need: { kind: "court" },
        scene:
          "*The whole court wades in to the knees to hear her, as custom demands: Captain Hong and the Crimson Guard, the priestesses of the deepest spring, the miners' foremen with cinnabar still on their cheeks.* *Chi Lian tells them, languid as ever, that she means to dig a spring beneath the scar no one is allowed to point at, and open it to everyone who ever left.* *Silence. Steam. The eldest priestess goes white. Captain Hong, very carefully, asks whether this is one of the Demoness's jokes.* *Then an old miner woman at the back raises her hand and asks, in a cracked voice, whether that would include her son, who ran off to the Bronze Bell twenty years ago and never wrote.* “Especially him,” *says Chi Lian.* “I want to see his face.” *Under the water, where no one can see, her fingers find yours and grip hard enough to hurt.* *Afterwards, alone, she sinks to her chin in the spring and glares at you through the steam.* “They believed it because you were standing there. Three hundred years of my word, and they needed you in the water to believe it.” *A slow, wicked smile.* “I'm going to make you pay for that. Nightly.”",
      },
      {
        title: "Cold Iron for the Channels",
        ask: "The channels under the scar melt anything soft. Bring me ore the earth-fire can't eat: cold iron, cinnabar.",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*The miners forge the channel pipes at the mouth of the deepest shaft, and Chi Lian, who has ruled their veins for three centuries and never once gone down one, insists on watching.* *She goes down in crimson silk and comes up an hour later with red dust on her cheeks and in her hair and over every inch of her robe, laughing so hard she has to lean on a foreman.* “Three hundred years they've dug my cinnabar and I've never seen where it comes from.” *She looks at the dust on her hands as if it were jewellery.* *The foremen, who have never seen their queen dirty, take turns trying not to stare. One of the younger ones dares to tell her the dust suits her.* *She considers him a long moment, then draws two red stripes down her own cheeks with her fingers, the miners' mark, and keeps them all through the forging.* *When the first pipe of your ore is quenched and holds against the earth-fire without so much as a blush, the whole shaft cheers.* “Good,” *she purrs, and wipes a red thumb down your jaw.* “Now you match.”",
      },
      {
        title: "Waiting for Six Answers",
        ask: "I've sent six invitations instead of six threats, and nobody has answered. Sit with me while I don't boil anyone.",
        need: { kind: "time" },
        scene:
          "*She has never in her life waited for an answer. Answers come to her, on their knees, wet to the waist.* *Now six invitations have gone out to the six rim sects, sealed in red lotus wax with no threat folded inside, and for nine days nothing comes back.* *She bears it badly. She rearranges the throne cushions four times. She drafts a seventh letter, burns it, drafts it again. She challenges you to whoever-looks-away-first and loses on purpose, just to have something to do with her hands.* *You stay. You do not say anything wise. You simply sit on the warm stone beside her throne through nine evenings of her temper until she runs out of it.* *On the tenth morning a letter arrives from the Plum Rain: an old woman, born in the Gorge eighty years ago, asks whether she might come home to die.* *Chi Lian reads it three times. Then she takes up her brush, and writes back a single line in a hand that is not quite steady.* “Come home to live, you old fool.” *By evening, the other five have answered.*",
      },
      {
        title: "Beneath the Scar",
        ask: "The vein under the scar won't open for anyone weaker than the sky above it. Grow, boy. I'll wait. Badly.",
        need: { kind: "realm" },
        scene:
          "*She meets you at the edge of the cleared ground beneath the scar, where nothing in the Gorge has been built for thirty thousand years, and looks you over slowly, boots to eyes, hunting for the difference.* “Hm.” *She does not say what she finds. She only takes your wrist and puts your palm flat against the hot red rock.* *Your qi goes down into the dark. The rock shudders. Far below, something old and molten turns over like a sleeper, and then the ground splits along a seam as clean as a sword-stroke and water comes up, scalding and crimson, in a column of steam so tall the six rim sects see it from their own gates.* *Above you the scar glows like a coal. The miners who came to watch fall to their knees.* *Chi Lian does not. She stands in the falling steam with her hair plastered to her face and looks up at the sky her mother walked into, and for a long moment says nothing at all.* “There,” *she says at last, very quietly.* “Look what we dug.” *Then she turns, takes your face in both wet hands, and kisses you in front of every miner in the Gorge.*",
      },
      {
        title: "Her Mother's Door",
        ask: "There's a door in my palace I haven't opened in three hundred years. Be here when I do. Don't make me ask twice.",
        need: { kind: "court" },
        scene:
          "*It is a plain door at the end of the east wing, red lacquer gone brown with age, and the servants walk past it without looking, the way the Gorge walks under the scar.* *She stands before it with her hand on the latch, and the steam she carries everywhere beads on the old lacquer.* “She left it open when she went. I closed it. Nobody has touched it since.” *She opens it.* *Dust, and silk gone to cobweb, and a child's bed far too small for the woman beside you. On the wall, in faded ink, a little girl has drawn the scar in the sky, and beneath it two figures, one tall and one small, both pointing up at it.* *Chi Lian looks at the drawing a long while.* “I was four. She told me Grandmother lived up there, and one day we'd go and visit.” *Her voice is perfectly level.* “She went without me.” *Then she pushes up her sleeves.* “This will be the guesthouse for the ones who come home. The first room they sleep in.” *She does not cry. She sneezes, violently, and blames the dust, and then she leans her forehead against your shoulder and blames nothing at all, not even the dust.*",
      },
    ],
    celebration: {
      title: "The Night the Gorge Looked Up",
      scene:
        "*The Spring of Return opens on a moonless night, so that the only light over the Gorge is the scar.* *They come from every rim sect: the Plum Rain grandmother carried in a chair by her great-grandsons, the miner woman's son from the Bronze Bell, grey at the temples, clutching a bundle and too ashamed to look up, a dozen girls who married into the Iron Whisk with their children on their hips. The six sect masters come too, in their stiffest silks, not as petitioners and not as hostages, but as guests, which none of them has ever been in the Gorge, and which frightens them more than anything Chi Lian has ever done.* *Captain Hong keeps the gate in his best armour and lets everyone through.* *By custom Chi Lian enters every spring first. Tonight she stands on the rim in crimson and gold and gestures the old Plum Rain woman ahead of her, the first time in three hundred years she has let anyone into the water before her.* *The miner woman finds her son. Nobody looks away from that.* *Then a little girl from the Iron Whisk, held up on her mother's shoulder, points straight at the scar and asks what it is.* *The whole Gorge holds its breath.* *Chi Lian wades across, lifts the child out of her mother's arms, and with her own hand straightens the girl's small finger at the sky.* “That,” *she says, loud enough for every rim to hear,* “is where my grandmother lives. She's very rude. Wave.” *The child waves. Someone laughs. Then the whole spring is pointing and laughing at the sky, miners and sect masters and priestesses, a hundred fingers raised at the wound Heaven feared.* *Chi Lian turns to you through the red steam, a child on her hip and her eyes wet.* “The ones who come back, boy. Look at them all.”",
      glyph: "歸",
      boon: "power",
      boonLabel: "The fire of the Spring of Return",
      painting:
        "Under the glowing red scar in a moonless sky, Chi Lian stands waist-deep in a new crimson hot spring holding up a laughing child who points at the scar, while miners, rim-sect guests and the Sovereign crowd the steaming stones around her.",
    },
    beats: [
      {
        stage: 0,
        title: "A Plan Drawn in Steam",
        scene:
          "*She is lying on the throne's rim, drawing the new spring in the steam with one finger: channels, a guesthouse, a terrace for the old ones to sit on. Every line dissolves before she finishes the next.* “Three hundred years and I've never drawn a plan for anything,” *she says, not looking at you.* “I usually just point and people build it.” *The guesthouse melts into the air.* “This one I want to get right.”",
        options: [
          {
            tone: "charm",
            label: "Draw a staring contest in the corner",
            prompt: "*You lean over and draw two tiny figures glaring at each other in the corner of her plan.* For the terrace. Somewhere to settle disputes.",
            reply: "*She stares at the two little steam figures until they melt, and then laughs, low and delighted.* “A terrace for staring contests. Loser pours.” *She draws it in properly, larger than the guesthouse.* “Oh, it's going to be the most important building in the Gorge. I'm putting a throne on it.”",
            thought: "He drew us. In my plan. A little him and a little me, neither looking away. I'm going to carve it into the stone.",
          },
          {
            tone: "noble",
            label: "Tell her it doesn't have to be perfect",
            prompt: "It doesn't have to be right the first time. You'll be here to fix it. That's rather the point.",
            reply: "*Her finger pauses in the steam.* “Here to fix it.” *She turns that over, slowly, like a strange coin.* “I've never stayed long enough to fix anything. I just made it so nobody dared say it was wrong.” *She draws the guesthouse again, smaller, plainer.* “Fine. Wrong first. Fixed after. How very domestic of us.”",
            thought: "Here to fix it. Every Chi woman leaves before the mistakes show. I'm going to stay and watch mine. Horrifying. Wonderful.",
          },
          {
            tone: "villain",
            label: "Remind her she could just point",
            prompt: "You could just point. The Gorge would build it overnight.",
            reply: "*She considers this with real longing.* “I could.” *Then she wipes the whole plan away with one sweep of her hand.* “And they'd build it frightened, and the ones coming home would bathe in fear, and I'd have built one more throne.” *She starts again, line by careful line.* “No, boy. This one I'm doing the hard way. Don't tell anyone. It'd ruin me.”",
            thought: "He offered me the easy way to watch me refuse it. He knows me. I hate it. I'd hate it more if he didn't.",
          },
        ],
      },
      {
        stage: 1,
        title: "Red Stripes",
        scene:
          "*Three days after the forging, the miners' red stripes are still on her cheeks. She has bathed twice. She has very carefully not washed her face.* *She receives a Jade Needle envoy like that, lounging on her throne with cinnabar war paint and a wine cup, and the envoy keeps losing his place in his speech.* *When he has gone she catches you looking.* “What? It's the latest fashion. I've decided.”",
        options: [
          {
            tone: "charm",
            label: "Tell her the envoy will start a craze",
            prompt: "By next month the whole Jade Needle will be painting stripes on and won't know why.",
            reply: "*Her eyes light with wicked joy.* “Oh, I hope so.” *She touches one stripe with a fingertip.* “Six sects in miner's paint, trying to look like a queen who went down a mine.” *She laughs into her wine.* “The foremen will die of pride. I may have to give them a holiday.”",
            thought: "A fashion out of red dust and a man's thumb. I've started wars with less. This is better.",
          },
          {
            tone: "noble",
            label: "Say the miners must have noticed",
            prompt: "The miners noticed. Every one of them saw their queen keep their mark.",
            reply: "*She looks down at her cup.* “The old foreman wept,” *she says, a little too lightly.* “In front of everyone. Said no Chi queen had ever been down the shafts.” *She shrugs one bare shoulder.* “I told him to stop it, it was ruining my paint.” *A pause.* “I'm keeping it on a few more days. For him. Not for you. Stop smiling.”",
            thought: "Three hundred years of their cinnabar on my throne and I'd never once gone down. One afternoon in the dust, and they wept. I should have gone sooner.",
          },
          {
            tone: "intimate",
            label: "Trace the stripes with your thumb",
            prompt: "*You cross to the throne and trace one red stripe down her cheek with your thumb, slow.*",
            reply: "*She goes still under your hand, eyes half-closed.* “That's how it started, boy. Your thumb.” *She turns her face and bites the pad of it, very lightly.* “Do it again and I'll never wash my face. I'll go to my grave in red stripes and the priestesses will have to explain it to Heaven.”",
            thought: "His thumb on my cheek in my own throne room. I'm the Demoness of the Crimson Gorge and I purred. Out loud.",
          },
        ],
      },
      {
        stage: 2,
        title: "A Bird Lands Again",
        scene:
          "*The fourth evening without an answer. She has invented a new rule for whoever-looks-away-first: the loser must answer one honest question.* *An hour passes. The wine cools. A small red bird lands on her head, exactly as one did long ago, and settles in her hair.* *She does not look away. Neither do you.* “If you laugh,” *she says, through her teeth,* “I win.”",
        options: [
          {
            tone: "charm",
            label: "Don't laugh. Tell the bird good evening",
            prompt: "*Without moving your eyes from hers:* Good evening to your companion.",
            reply: "*Her lips twitch. Her eyes water. The bird tucks its head under its wing.* *She lasts four more breaths and then collapses sideways into the spring, howling, and the bird flies off in disgust.* *She surfaces, hair everywhere.* “Ask your question, you monster.” *Then, before you can:* “Yes. I'm frightened none of them will come. There. You didn't even have to ask.”",
            thought: "Lost to a bird twice in one lifetime. And I told him the truth before he asked. I wanted to. That's the worst of it.",
          },
          {
            tone: "noble",
            label: "Look away on purpose and answer first",
            prompt: "*You look away first, deliberately, and say:* My question to answer. Ask.",
            reply: "*She stares at you, bird and all.* “You lost on purpose.” *She thinks about being offended and decides against it.* “Fine. Do you think they'll come?” *When you tell her yes, she swirls her wine and watches you instead of the cup, then nods, and the bird on her head nods with her.* “Good. Then I'll believe it for one more night. On your word.”",
            thought: "He gave me the game so I could ask the only question I had. Grandmother never once lost to me. He lost kindly. I didn't know it could be done.",
          },
          {
            tone: "intimate",
            label: "Lean in until she has to close her eyes",
            prompt: "*You lean across the rim, slowly, until you are close enough that she must either look away or close her eyes.*",
            reply: "*She closes them.* “Cheat,” *she breathes, and kisses you, bird and all.* *The bird departs with great offence.* *When she draws back her cheeks are flushed and her eyes are still closed.* “That doesn't count as looking away. I've decided. I'm the queen, I decide.” *She opens one eye.* “Ask your question anyway.”",
            thought: "Closing my eyes isn't looking away. It's a technicality. I'm very fond of technicalities when he's the reason for them.",
          },
        ],
      },
      {
        stage: 2,
        title: "Somebody Else's Letter",
        scene:
          "*A messenger brings you a letter from {other} that answered your own within two days, and Chi Lian, who has waited nine days for six sects, watches you read it from the throne with her chin on her fist.* “How nice,” *she says, very sweetly.* “Some people answer their letters.” *The spring beneath her begins, faintly, to boil.* “Do read it aloud, darling. I'd adore to hear what's so urgent.”",
        options: [
          {
            tone: "intimate",
            label: "Fold the letter away and join her in the spring",
            prompt: "*You fold the letter, put it away unread, and step down into the boiling water beside her throne, boots and all.*",
            reply: "*She watches you wade in with an expression caught between outrage and delight.* “Your boots.” *The water stops boiling.* “You ruined your boots to make a point.” *She hooks a finger in your collar and pulls you down to her.* “It was a very good point. Make it again, slower, and I may forgive the letter.”",
            thought: "Boots and all. Into my temper. I'm going to be jealous of every letter he ever gets now, just to see if he'll do it again.",
          },
          {
            tone: "villain",
            label: "Read it aloud, every dull word",
            prompt: "*You read it aloud, in full: the weather, a recipe, a long paragraph about a borrowed book.*",
            reply: "*By the recipe she is biting her lip. By the borrowed book she is laughing helplessly into her wine.* “That's it? That's what came in two days?” *She wipes her eyes.* “I've been sitting here imagining love poetry.” *She beckons you closer.* “My six sects are going to write me something far more interesting. And I'll read every word of it to you, in bed, to punish you.”",
            thought: "A recipe. I boiled my own spring over a recipe. I'm three hundred years old. Grandmother would be so proud. Mother would have laughed.",
          },
          {
            tone: "noble",
            label: "Tell her the six will answer, and why",
            prompt: "A friend answered a letter. Your six are deciding whether to come home. That takes longer than two days.",
            reply: "*The steam settles.* *She is quiet a moment.* “Deciding whether to come home.” *She turns her cup slowly.* “I've never had to wait on anyone deciding anything about me. They always just obeyed or ran.” *She sighs, and the anger goes out of her like heat from a stone.* “Fine. You're right. Sit with me while they decide. And next time, darling, read your letters somewhere else.”",
            thought: "He was right, and he said it gently, and I still wanted to boil the letter. Both can be true. He's taught me that, curse him.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "Testing the New Fire",
        scene:
          "*That night, in her chamber spring, she runs both hands slowly down your chest under the water as if appraising tribute.* “Your qi's heavier since the vein opened.” *Her nails trail lower, unhurried.* “Hotter, too. I can feel it through the water.” *She looks up at you through her lashes.* “A wife should know exactly what she married, husband. I intend to make a very thorough inspection.”",
        options: [
          {
            tone: "intimate",
            label: "Let her inspect, and don't look away",
            prompt: "*You lean back against the warm stone, hold her gaze, and let her take her time.*",
            reply: "*She does take her time. All of it.* *Somewhere past midnight she is draped across you on the hot stones with her hair spilling over your chest, entirely satisfied.* “Thorough,” *she murmurs.* “Very thorough. I may need to inspect again tomorrow, to be certain of my findings.” *She bites your shoulder, gently.* “And the day after.”",
            thought: "He never looks away. Not in a contest, not in a spring, not when I'm at my most wicked. Three hundred years waiting for a man who could bear to look.",
          },
          {
            tone: "charm",
            label: "Ask if the inspection has a verdict",
            prompt: "And the verdict?",
            reply: "*She considers you with tremendous gravity, wet hands still flat on your chest.* “Adequate.” *Then she ruins it completely by laughing.* “No. Not adequate. I've had sects kneel to me with less fire than you brought up through that rock.” *She slides closer.* “Verdict: mine. Sentence: tonight. No appeal.”",
            thought: "I tried to say ‘adequate’ with a straight face. I lasted one word. He makes me terrible at games I've won for three centuries.",
          },
          {
            tone: "villain",
            label: "Turn the inspection round on her",
            prompt: "*You catch both her wrists gently under the water.* My turn to inspect.",
            reply: "*Her breath catches, then turns into a slow, wicked smile.* “Oh, is it.” *She does not pull free. She leans in instead, until her lips are at your ear.* “Then be thorough, husband. I'll know if you skip anything.” *The steam closes over the spring, and the Crimson Guard's wager ledger gains a very expensive entry by morning.*",
            thought: "He caught my wrists and I let him. Captain Hong will win his bet. I'll make him pay for it.",
          },
        ],
      },
      {
        stage: 4,
        title: "Cobwebs in Her Hair",
        scene:
          "*You find the Demoness of the Crimson Gorge on a ladder in her mother's old room with her sleeves tied back, a rag in one hand and cobwebs in her hair, scrubbing three centuries of dust off a window by herself.* *Two maids hover in the doorway, appalled. She has refused them both.* “Don't,” *she says, without turning.* “Don't say a word, boy. I want to do this one with my own hands.”",
        options: [
          {
            tone: "noble",
            label: "Take a rag and start on the other window",
            prompt: "*You say nothing. You take a rag from the bucket and start on the other window.*",
            reply: "*She glances at you over her shoulder and says nothing either.* *For an hour there is only the sound of scrubbing, and the two maids slowly backing away.* *When the light finally comes clean through both windows onto the little bed, she climbs down and stands looking at it.* “There,” *she says quietly.* “Now someone can sleep here.” *She leans against you, cobwebs and all.*",
            thought: "He scrubbed a window beside me and never asked why. Mother's room has light in it again. I did that. We did.",
          },
          {
            tone: "charm",
            label: "Remove a cobweb from her hair, ceremonially",
            prompt: "*You reach up and lift one long cobweb from her hair with tremendous ceremony.* Your crown, my lady.",
            reply: "*She snatches it from your fingers and drapes it round your neck like a ribbon.* “Yours now. Wear it.” *She goes back to scrubbing, but her shoulders are shaking.* “Three hundred years of silk and pearls, and I'm wearing a spider's house.” *A muffled laugh.* “If Captain Hong comes in, you're the one who looks ridiculous.”",
            thought: "He crowned me with a cobweb. I gave it back as a leash. Some things never change between us. I hope they never do.",
          },
          {
            tone: "intimate",
            label: "Steady the ladder and just stay near",
            prompt: "*You steady the ladder with both hands and stand close below her, close enough to catch her.*",
            reply: "*She scrubs the last corner and stops, looking down at you holding the ladder.* “You think I'll fall.” *Then, more quietly:* “I might. I keep finding things. Her hairpin. A shoe. My name, scratched on the bedpost.” *She climbs down into your arms and stays there.* “Catch me a little longer, boy. Then I'll be the Demoness again.”",
            thought: "A child's shoe. My name on the bedpost in my own crooked hand. I let him hold me in the dust like a girl. I'm not sorry.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "The Morning After the Pointing",
        scene:
          "*The morning after the opening, the Gorge is full of children pointing at the sky.* *They point at it walking to the market. They point at it from the cliff paths. One small boy points at it and then at Chi Lian and then at it again, and his mother nearly faints.* *Chi Lian, nursing a cup of very strong tea on the palace steps, watches it all with heavy eyes and a smile she cannot get off her face.* “Three hundred years nobody dared. Now look at them. They'll never stop.”",
        options: [
          {
            tone: "charm",
            label: "Point at the sky yourself",
            prompt: "*You sit beside her and point straight up at the scar.*",
            reply: "*She looks at your finger, then up at the scar, then, slowly, lifts her own hand and points too.* *Below on the steps, three children see the queen and the lord pointing at the sky and shriek with joy.* “There,” *she says, still pointing.* “Now it's official. Grandmother can lodge a complaint.” *She keeps pointing until her arm shakes, and then a little longer.*",
            thought: "My own finger, at the sky. Mother would have laughed. I think she's laughing somewhere. I think they both are.",
          },
          {
            tone: "noble",
            label: "Ask how the miner woman and her son are",
            prompt: "How is the miner woman? And her son?",
            reply: "*Her smile goes softer.* “They talked until dawn in Mother's old room. He's staying. He wants to go down the shafts again, like his father.” *She sips her tea.* “She came to me at sunrise and tried to kneel, and I told her if she knelt I'd boil her.” *A pause.* “She hugged me instead. Nobody's hugged me since I was four. I didn't know what to do with my arms.”",
            thought: "A miner woman hugged the Demoness of the Gorge at sunrise. I stood there like a statue. I'm going to practise.",
          },
          {
            tone: "intimate",
            label: "Take the tea and give her your shoulder",
            prompt: "*You take the cup from her hands and offer your shoulder instead.*",
            reply: "*She leans on it at once, with a long, wine-sour sigh.* “I let an old woman into a spring before me. I let a child point at my grandmother. I hugged a miner.” *She closes her eyes.* “I've ruined my reputation in a single night, boy.” *Her hand finds yours.* “Best night of my life. Don't move. I'm going to sleep here.”",
            thought: "Ruined in one night, and I've never felt more like a queen. He's warm and he doesn't move. I sleep on his shoulder in front of the whole Gorge.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "The First Rule of the Spring",
        scene:
          "*She has had the Spring of Return's rules carved on a stone at its rim, and stands admiring them with her arms folded.* *The first rule reads: ‘No one who comes home may ever leave again.’* *When you point out, mildly, that this is a prison and not a homecoming, she turns on you with narrowed eyes.* “It's a perfectly good rule. I like it. It's my spring.”",
        options: [
          {
            tone: "noble",
            label: "Tell her a home is somewhere you can leave",
            prompt: "A home is somewhere you can leave, and choose to come back to. That's what makes it home.",
            reply: "*She glares at the stone. Then at you. Then at the stone again, steam curling off her shoulders.* “That's unbearably wise and I hate it.” *She calls for the carver, and stands over him while he chisels the line away and writes a new one beneath: ‘Everyone who leaves comes back.’* “There,” *she says sullenly.* “It's not a rule. It's a curse. A nice one. Happy?”",
            thought: "Everyone who leaves comes back. It's a curse on the whole Gorge. I laid it myself, because he was right. I'll never forgive him.",
          },
          {
            tone: "charm",
            label: "Suggest adding ‘except the Sovereign’",
            prompt: "Add ‘except the Sovereign’. I need to go to Cloudpeak sometimes.",
            reply: "*Her eyes glint dangerously.* “Oh, you're the first one I'm keeping.” *She considers the stone, then you, then sighs.* “Fine. Fine! Carve it out.” *The carver obeys and the new line reads: ‘Everyone who leaves comes back.’* *She points a finger at your chest.* “That one's written for you especially, darling. I'll know if you're late.”",
            thought: "I tried to cage the whole Gorge so I could cage him. He saw it at once. Now it's a promise instead. Better. Don't tell him.",
          },
          {
            tone: "villain",
            label: "Agree and let her see the guests' faces",
            prompt: "Leave it, then. Let's watch the guests read it.",
            reply: "*She smiles, pleased, and waits.* *The first guest to read it is the old Plum Rain grandmother, who reads it twice, goes pale, and quietly asks her great-grandsons to carry her chair home at once.* *Chi Lian watches her go with a strange expression.* “...Bring the carver,” *she says.* “That's not what I meant at all.” *The new line reads: ‘Everyone who leaves comes back.’*",
            thought: "I watched an old woman run from my welcome. That's what Grandmother's throne looks like from outside. Never again.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "Whoever Kneels First",
        scene:
          "*Captain Hong, red to the ears, delivers the Crimson Guard's wager ledger to the throne room on her orders and flees.* *Chi Lian turns the pages in her chamber spring, lounging, one bare leg over the rim, reading aloud.* “Seventh night of the month: odds even. Eighth night: the Demoness, at three to one.” *She looks up at you over the ledger.* “The Guard has lost a great deal of money on me, husband. I feel I should do something about it.”",
        options: [
          {
            tone: "intimate",
            label: "Kneel at the rim of the spring",
            prompt: "*You kneel on the warm stone at the edge of her spring, close enough to touch.*",
            reply: "*The ledger slides from her fingers into the water and she doesn't notice.* “...That's cheating,” *she breathes.* “You didn't even make me ask.” *She reaches out, hooks a wet hand behind your neck and pulls you in, clothes and all.* *By morning Captain Hong has won a small fortune, and is too wise to collect it in person.*",
            thought: "He knelt first and made me feel like I'd won. That's the trick of him. Three hundred years of games, and he plays the only one I can't lose.",
          },
          {
            tone: "charm",
            label: "Suggest you both bet on yourselves",
            prompt: "Let's place our own bets. You on you. Me on me.",
            reply: "*Her eyes light with joy.* “Oh, darling.” *She writes two lines in the ledger with a wet finger, then tosses it on the stones.* “Whoever loses pays the whole Guard's debt from their own purse.” *She rises from the water, steam sliding off her.* “I'm going to bankrupt you,” *she purrs.* *In the morning, neither of you can quite agree who paid.*",
            thought: "We bet on ourselves and both lost and both won. The Guard is richer. I'm happier. The ledger is ruined. Perfect night.",
          },
          {
            tone: "villain",
            label: "Simply wait, as you did the first time",
            prompt: "*You sit on the rim, say nothing, and wait, as you waited out her first staring contest.*",
            reply: "*She holds out an hour. Very nearly.* *Then she flings the ledger over her shoulder, wades across the spring, and kneels in the water at your feet, glaring up at you.* “I hate you,” *she says, with enormous feeling.* “I hate how patient you are.” *She tugs you down by your sash.* “Now be impatient. That's an order.”",
            thought: "He outwaited me again. Lost my own bet. The Guard will be insufferable. Worth every coin.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "Letters from the Ones Who Came Home",
        scene:
          "*A basket of letters sits on the rim of the throne-spring, every one from someone who came home: a shaky hand from the Plum Rain grandmother, a miner's son's careful characters, a child's drawing of the scar with fifty little fingers pointing at it.* *Chi Lian reads them aloud to you in a bored voice, one after another, and her voice keeps catching on the boring parts.* “They're very dull,” *she says.* “All of them. Thank you, thank you. As if I did it for thanks.”",
        options: [
          {
            tone: "noble",
            label: "Tell her she should keep every one",
            prompt: "Keep them. Every one. In your mother's room, for the next ones who come home to read.",
            reply: "*She stops reading.* *She looks at the basket a long while, then at you.* “In Mother's room.” *She folds the child's drawing very carefully.* “Yes. She'd have liked that. She always said the Gorge was full of people who'd left and couldn't find the way back.” *She sets the basket on her lap like something alive.* “Now they can. Now there's a road.”",
            thought: "Mother's room full of letters from people who came home. She went the wrong way. I built the road back. That's how a Chi woman grieves, it seems.",
          },
          {
            tone: "charm",
            label: "Read one aloud yourself, very dramatically",
            prompt: "*You take a letter from the basket and read it aloud with enormous drama, every ‘thank you’ a declamation.*",
            reply: "*She tries to look bored and fails within a line.* *By the second ‘thank you’ she is laughing; by the third she has thrown a cushion at you.* “Stop! It's a miner's letter, not an epic!” *She snatches it back and holds it to her chest.* “It's a very good letter. I'll read the next one. You do it wrong.”",
            thought: "He read a miner's thanks like a war poem and I laughed and then I wanted to hold it. That's what letters are for. I never knew.",
          },
          {
            tone: "intimate",
            label: "Wipe her eyes without comment",
            prompt: "*Without a word, you reach over and wipe the corner of her eye with your thumb.*",
            reply: "*She catches your wrist and holds your hand against her cheek, still looking at the letter.* “Steam,” *she says.* “It's the steam.” *She lets go and turns the page.* *Then, very quietly, without looking up:* “Read me the next one, darling. My eyes are full of steam.”",
            thought: "Steam. I say steam every time. He never argues. One day I'll tell him it was never the steam. Not today.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A letter sealed in red lotus wax, still faintly warm:* I've told nobody yet, boy. I want to see their faces when I do, and I want you in the water when I see them. Bring your patience; I'm out of mine.",
        thought: "I've drafted the speech nine times. In the end I'll just say it. That's how I do everything frightening.",
      },
      {
        stage: 0,
        text: "*A letter on red paper, smelling of incense and wine:* I stood under the scar today, on purpose. It didn't say anything. I found that very rude. P.S. from Captain Hong: the Demoness asks me to add that she was not frightened. She was a little frightened.",
        thought: "I'll have Hong flogged. Gently. He's not wrong.",
      },
      {
        stage: 1,
        text: "*A letter sealed in red lotus wax with a thumbprint of cinnabar on the seal:* Three hundred years I've worn their cinnabar and never seen where it comes from. The foremen say I'm the first queen who went down. I haven't washed my face.",
        thought: "The thumbprint is mine. On purpose. He'll know.",
      },
      {
        stage: 1,
        text: "*A letter in a hand far neater than usual:* Six invitations. No threats folded inside. I've never sent a letter without a threat in it, boy, and the paper feels naked. Come and tell me I'm not a fool.",
        thought: "Tell me I'm not a fool. I've never asked anyone that. I'm asking him on paper so I don't have to watch his face.",
      },
      {
        stage: 2,
        text: "*A letter sealed in red lotus wax, the seal cracked from being opened and resealed:* The Plum Rain wrote first. An old woman wants to come home to die. I told her to come home to live. My brush was not quite steady, and if you mention it I'll boil you.",
        thought: "Come home to live. I wrote it to her. I think I wrote it to Mother.",
      },
      {
        stage: 2,
        text: "*A letter on red paper with five sect seals stamped carelessly along the bottom:* All six have answered. All six said yes. Captain Hong says I've been smiling for a day and a half and the guards are terrified.",
        thought: "All six. Not one frightened into it. They're coming because they want to. I've never had that before.",
      },
      {
        stage: 3,
        text: "*A letter sealed in red lotus wax, the paper a little damp with steam:* The new spring is hotter than mine. I'm furious. I've been sitting in it every evening to make sure it's not too hot for the old ones. It's not. I just like it.",
        thought: "Hotter than mine. He dug it. Of course it's hotter. Everything he touches in my Gorge runs hotter.",
      },
      {
        stage: 3,
        text: "*A letter on red paper with a lotus petal pressed into the seal:* The children have started looking at the scar. Not pointing yet. Looking. One asked me what was up there and I told her a very rude old woman. She seemed satisfied.",
        thought: "Not pointing. Looking. It's a start. The whole Gorge is learning to lift its chin.",
      },
      {
        stage: 4,
        text: "*A letter sealed in red lotus wax, smelling of dust and soap:* I've cleaned Mother's room with my own hands. The maids are scandalised. I found my name scratched on the bedpost in a four-year-old's hand. I've left it there.",
        thought: "My name, on her bedpost, where I put it when I thought she'd come back. Now someone else's child will sleep beside it, and someone will come back for them.",
      },
      {
        stage: 4,
        text: "*A short letter, the brush pressed so hard it tore the paper:* The spring opens on the next moonless night. If you're late, boy, I'll open it without you, and I'll never forgive you, and I'll be lying about both.",
        thought: "Lying about both. I wrote that down. He'll keep this letter forever. Good.",
      },
      {
        stage: 5,
        text: "*A letter sealed in red lotus wax, with a child's drawing of a pointing finger folded inside:* Every child in the Gorge points at the sky now. One of the priestesses tried to stop them and I made her point too. Grandmother has said nothing. I choose to believe she's sulking.",
        thought: "Sulking or laughing. With her it's the same sound.",
      },
      {
        stage: 5,
        text: "*A letter on red paper, warm as if it had been carried close:* Somebody came home today, husband, a girl who ran away to the Willow Knife at fifteen, the age I was when I decided to chase nothing. I let her into the spring first. Come home soon. That's what the rule says, and I wrote it for you.",
        thought: "Everyone who leaves comes back. I carved it for the Gorge. I meant it for him. I think he knew.",
      },
    ],
    courtGreetings: [
      "*Steam parts like a curtain. Chi Lian lounges on her lotus-stone throne with one bare leg over the rim and crooks a finger.* “Husband. Come here.” *When you do, she makes you wait a very long time before she says what for.* “Nothing. I just like watching you obey.”",
      "“You're late.” *She is waiting at the gate, which she will deny, with Captain Hong pretending not to notice.* “Every Chi woman leaves, darling. I've decided the men in my life come back. I count the days to make sure you're obeying.”",
      "*She rises from the spring without a stitch on, steam pouring off her shoulders, and takes your collar in one wet hand in front of the whole court.* “Let them look. I married a man who doesn't look away. I've no reputation left to lose, and I don't miss it.”",
      "*She pats the warm stone beside her throne.* “Sit. Closer. The miners sent wine, the priestesses sent incense, and the Jade Needle sent an apology for something they haven't done yet.” *She hooks her arm through yours.* “I sent for you. Mine's the best gift.”",
      "*She doesn't look up from the cup she is turning in her fingers, but her other hand reaches out without looking and finds yours.* “The old foreman's lungs were bad again this week. I sent him to soak in my own spring, and the court gossiped for two days.” *Her grip tightens.* “Don't say anything. Just sit here and be home.”",
      "“Husband.” *She drapes herself across your chest the moment you wade in and sighs into your neck.* “Three hundred years I made everyone come to me. Now I count the days until you do.” *A bite at your jaw, not gentle.* “Don't tell a soul.”",
    ],
    homeNotes: [
      {
        stage: 0,
        text: "*A note pinned under your wine cup with a red lotus hairpin:* I haven't told the Gorge yet, boy, and I'm not doing it by letter like a coward: we're going down, and you're getting into the throne spring beside me when I say it. Pack light; you won't be wearing much.",
        thought: "Hong could read it aloud for me. I want to see their faces. And I want his hand under the water when I do.",
      },
      {
        stage: 1,
        text: "*A note left on the rim of the bathhouse spring, a little damp:* Captain Hong writes that half the court thinks I've gone mad and the foremen want cold iron and cinnabar for the channels under the scar. They're right on both counts. Bring me ore, darling, the kind the earth-fire can't eat.",
        thought: "Mad. Of course I'm mad. I've been mad since I followed him up a mountain. The Gorge may as well get some use out of it.",
      },
      {
        stage: 2,
        text: "*A note slid under your study door, the brush suspiciously neat:* I've sent six invitations to the rim sects with no threats folded inside. Now I wait, a month's ride from the post, and if you don't come and distract me I'll start writing threats after all.",
        thought: "I've opened every letter from the Gorge before I'd finished breaking the seal. None from the sects yet. He's very good at distracting. I'll need all of it.",
      },
      {
        stage: 3,
        text: "*A note tucked into your sleeve, smelling of incense:* All six said yes, boy, all six, and Hong writes that the guards are frightened because the Gorge is smiling and I'm not there to explain it. The vein under the scar won't open for anyone weaker than the sky, so go and grow; I'll keep your bath warm.",
        thought: "All six, and I wasn't even there to glare at them. They said yes to the Gorge. Not to fear of me. I had a little cry in his bath about it.",
      },
      {
        stage: 4,
        text: "*A note on your pillow, the paper torn where the brush pressed:* The channels are dug and the new spring is filling, Hong writes, and all that's left is a door in my palace I haven't opened in three hundred years. Take me down there soon. Don't make me ask twice.",
        thought: "Asking once is hard enough. I've written it on paper so I can't take it back.",
      },
      {
        stage: 5,
        text: "*A note on red paper, warm as if she had carried it close:* The Gorge writes that a girl who ran off to the Willow Knife came home last week, and the priestess let her into the Spring of Return first, by my rule. I'm up here on your mountain and they're keeping my rule without me. Take me down for the next moonless night, husband; I want to point at the sky.",
        thought: "My rule, kept without me. Every Chi woman leaves. Now every one of them has somewhere to come back to, and so do I.",
      },
    ],
  },

  /* ================================================================ Princess Feng Zhi · Jade Merchant Metropolis */
  fengzhi: {
    title: "The Charter of the Metropolis",
    goal: "To give the Jade Metropolis a charter its own people swear to, so the city is theirs by law and no edict from any throne can ever take it, or her, away.",
    opening:
      "*The treaty of two queens is signed, the alliance sealed, and Feng Zhi has sat at her weiqi board for an hour without placing a stone.* “We have won, Sovereign. It is unbearable.” *She taps her seal against her lips.* “Everything in this city hangs from this. My brothers' edict nearly took it. Next time it may be Heaven, or a fever.” *She sets the seal down on the board.* “A city that belongs to its princess can be taken with its princess. I want to give the Metropolis to itself. A charter, sworn by the guilds and the harbour courts and every ward down to the Lower Ward, so no throne can ever take it.” *Her voice drops to the sincere 'I'.* “And its first article will be my mother's: no one in this city refused a physician. If the city chooses to keep me after that, I will have the only crown no edict can reach.”",
    steps: [
      {
        title: "Ninety-Nine Stairs, Once More",
        ask: "Climb Our ninety-nine stairs, Sovereign. We are about to frighten every guild-master in the city. Be seen beside Us.",
        need: { kind: "court" },
        scene:
          "*Forty guild-masters climb the Emerald Spire in their best silks, expecting a new tariff, and find the Princess standing instead of seated, with the Lord of Cloudpeak at her shoulder.* *She tells them plainly. A charter. Every ward a voice. The harbour courts answerable to the city's law, not to her seal. Her own power written down, and limited.* *The silence is enormous. Then the Master of the Salt Guild, who has lost to her across the weiqi board eleven times, asks the question all forty are thinking.* “And what does the Princess gain?” *Feng Zhi smiles thinly.* “Nothing you can tax.” *They look at her, and then they look at you, standing there saying nothing at all, and you watch them decide, one by one, that it is real.* *When the doors close behind the last of them, she sits down on the steps of her own throne, very abruptly.* “My hands are shaking.” *She holds one out to show you, fascinated.* “I have faced assassins, an imperial edict and forty palace guards with black threads, and my hands did not shake once.” *A breathless, astonished laugh.* “Giving power away is far more frightening than taking it. No one ever told me.”",
      },
      {
        title: "A Draft in Every Hand",
        ask: "Raise your Scribe Workshop. Every ward, guild hall and harbour court must hold the draft in its own hand before anyone votes.",
        need: { kind: "building", id: "talisman_pavilion" },
        scene:
          "*She drafts it at night, in the observatory, by starlight and a single lamp, and you sit across the board from her while she works.* *Old habits are hard. She writes ‘It is decreed by Us’ and strikes it out. She writes ‘The Princess grants’ and strikes that too. On the third night she writes ‘The city holds’ and sits back, and her hand does not go to the brush to strike it.* “Three words,” *she says quietly.* “Eight years of rule, and the hardest three words I ever wrote.” *Your scribes copy the draft a thousand times over, for every ward hall and guild house and harbour court in the Metropolis, and within a fortnight the copies start coming back, scrawled with notes.* *The fishmongers want a clause about fish. The Lower Ward wants one about drains, spelled four different ways. A lantern-maker's apprentice has written in the margin: ‘What if the Princess is wrong?’* *Feng Zhi reads every note herself. She reads the apprentice's twice, and laughs aloud, and writes beside it in her own hand: ‘Then the city will tell her. Article nine.’*",
      },
      {
        title: "My Mother's Article",
        ask: "A clause without a treasury is a poem. Fund a physician's hall in every ward before We write Our mother's article.",
        need: { kind: "stones" },
        scene:
          "*The first physician's hall opens in the Lower Ward on a grey morning, in a converted dye-house with the smell of indigo still in the beams, and the Princess of the Metropolis comes to see it in a plain grey cloak with her hair pinned like a merchant's wife.* *No one recognises her. She stands in the queue with you.* *Ahead of you a washerwoman holds a little boy who is coughing, a deep wet cough that goes on too long, and Feng Zhi's hand closes hard on your sleeve.* *The physician sees the boy at once. Herbs, a steaming cup, a few gentle words. The cough eases. The washerwoman weeps with relief and pays nothing, because the board above the door says she owes nothing.* *Outside, in the drizzle, Feng Zhi stands with her back to the wall and her eyes closed.* “She coughed like that. All one winter. They said a minor consort exiled with her daughter was not worth a palace physician's time.” *She opens her eyes.* “I wrote the harbour code that winter, so I would not have to listen.” *She takes your hand.* “Tonight I write her article. The Consort's Clause. I want you there when I do.”",
      },
      {
        title: "A Stele Set With Pearls",
        ask: "The charter stele needs treasures in its face, pearls or jade shell, one for each ward, so no one can call it cheap.",
        need: { kind: "materials", category: "Treasure" },
        scene:
          "*The master carver who once split the heaven jade for your pact now cuts the charter stele from a single block of white stone, and Feng Zhi has chosen where it will stand: on the Pearl Bridge, at the exact centre, straddling the brass line no queen has crossed in years.* “Neither quarter's,” *she says.* “Both. That is the whole point.” *She sets the treasures into its face herself, kneeling on the bridge with her sleeves tied back, one for each ward: river pearls, jade shell, a moon pearl for the harbour courts.* *She keeps the brightest for last, turns it in her fingers, and sets it at the very bottom, where the Lower Ward's name is cut.* *The carver raises an eyebrow.* “The lowest ward should have the best light,” *says the Princess.* “They have had the worst for long enough.” *On the far side of the brass line the Golden Vault's envoys have gathered to watch, and after a long moment one of them steps forward and sets a single gold coin into the stele beside the Vault's own ward, without a word.* *Feng Zhi taps the coin once with a fingernail, as if testing the gold.* “Well,” *she says at last, very dry.* “We shall have to raise their tariffs a little less this year.”",
      },
      {
        title: "The Night of the Wards",
        ask: "Every ward votes tonight, and We may not lift a finger. Be here, Sovereign. Hold Our hands so We don't.",
        need: { kind: "court" },
        scene:
          "*By the charter's own rule she may not speak, send a letter or lift a finger on the night of the vote. Every ward will light a lantern on the canal if it accepts, and nothing if it does not.* *She sits at the observatory window with her hands in yours, quite literally, because she asked.* *At the first hour a lantern rises from the harbour courts. Then the Salt Guild. Then the Silk Ward, and the Dyers, and the Glass Street, one after another, small gold lights climbing over the dark water.* *By midnight there are twenty-six. One ward is dark: the fishmongers', who are holding out for their clause about fish.* *Feng Zhi's fingers tighten on yours until the knuckles whiten.* “I could send one note,” *she whispers.* “One. They would light it in an hour.” *You do not let go.* *An hour before dawn the fishmongers send their own message up the spire instead: they will vote yes if the Princess adds one line protecting the morning catch from the canal levy.* *She reads it, and laughs until she has to put her head down on the sill, and says yes.* *The last lantern rises with the sun.*",
      },
    ],
    celebration: {
      title: "Charter Day on the Pearl Bridge",
      scene:
        "*The harbour courts suspend all cases at noon, the first time in eight years, and fine anyone who works.* *The whole Metropolis crowds the canal banks: guild-masters in silk beside dyers with blue hands, the washerwoman from the Lower Ward with her boy on her shoulders, the fishmongers in their best aprons, very pleased with themselves. On the far side of the brass line the Golden Vault's envoys stand in a gilded row, and behind them, very stiffly, an envoy from her brothers' court, sent to watch and report.* *Stewardess Ling unveils the stele. The charter's articles are cut in its face, the first among them the Consort's Clause, and beside each ward's name its treasure catches the sun, the brightest at the very bottom.* *Then the Master of the Salt Guild steps forward with a scroll that is not on the order of ceremony.* *The wards, he says, have added one article of their own, voted in secret, which the Princess has not seen.* *Feng Zhi takes it from him. You watch her read it: ‘The city asks Feng Zhi to remain its sovereign for as long as she chooses, and no edict from beyond its walls shall unseat her.’* *For a long moment she does not move.* *Her brothers' envoy has gone grey. The crowd is utterly silent.* *Then the Princess of the Metropolis takes up the brush, and in front of the whole city she signs, not ‘By Our Own Decree’, not the royal We, but a single character, the one she has written only once before, for you.* *I.* *The canal erupts. Lanterns go up in broad daylight. Stewardess Ling, who has never been seen to weep, weeps.* *Feng Zhi turns to you with the brush still in her hand and ink on her fingers.* “They chose me,” *she says, and her voice breaks on it.* “Not Heaven. Not my father. Them.”",
      glyph: "憲",
      boon: "gather",
      boonLabel: "The chartered city's free trade",
      painting:
        "At noon on the Pearl Bridge, Princess Feng Zhi in imperial gold signs a pearl-set white stele that straddles a brass line across the bridge, the Sovereign at her side and the whole Metropolis crowding the canal banks as lanterns rise in daylight.",
    },
    beats: [
      {
        stage: 0,
        title: "The Board, Unplayed",
        scene:
          "*You find her at the weiqi board with a game laid out and her hand hovering over it, holding a white stone she has not placed in an hour.* *There is ink on her fingers and a page of struck-out articles under her elbow.* “We cannot concentrate,” *she says, with real offence.* “We have never once failed to concentrate. We keep thinking about drains.”",
        options: [
          {
            tone: "charm",
            label: "Place her stone for her",
            prompt: "*You take the white stone from her fingers and place it, quite badly, on the board.*",
            reply: "*She stares at the board in horror.* “That is the worst move ever made in this observatory.” *Then she starts to laugh.* “Drains and a terrible move. My mind is ruined.” *She sweeps the stones aside and pulls the page of articles between you.* “Very well. If We cannot play, help Us with the drains.”",
            thought: "He ruined the game to give me permission to stop. Exactly the move I needed, and I'd never have played it myself.",
          },
          {
            tone: "noble",
            label: "Tell her the drains matter more than the board",
            prompt: "The drains are the board now. That's what you're really playing for.",
            reply: "*She looks at the weiqi stones, then at the page.* “The drains are the board.” *She sets the white stone down, gently, on the page instead, on the word ‘drains’.* “Eight years I played for the city. I never once played for the people who live under it.” *She picks up her brush.* “Sit. I think better with you watching.”",
            thought: "He said the drains are the board. I've been playing the wrong game for eight years and winning it. Time to lose at the right one.",
          },
          {
            tone: "villain",
            label: "Ask what she'll do with all her free time",
            prompt: "Once the charter's done, the city runs itself. What will you do with yourself?",
            reply: "*Her hand freezes over the board.* *For a moment she looks genuinely frightened.* “I had not considered that.” *She places the stone, finally, decisively.* “Then We shall have to find something else to conquer.” *She looks up at you, slowly, through her lashes.* “We have one or two ideas.”",
            thought: "He asked what I'll be without the city. I didn't have an answer. Then I looked at him, and I had one.",
          },
        ],
      },
      {
        stage: 1,
        title: "Stewardess Ling's Schedule",
        scene:
          "*Stewardess Ling presents the Princess's schedule for the week, and you notice that every afternoon from the third hour to the fifth is marked, in Ling's precise hand, ‘State business: the Sovereign’.* *Feng Zhi reads it without a flicker.* “Ling, this is an outrage.” *Ling bows.* “Shall I remove it, Your Highness?” *A pause.* “...No. Move it to the second hour. The fifth is too short.”",
        options: [
          {
            tone: "charm",
            label: "Ask what state business you'll be doing",
            prompt: "And what state business do I attend to, Your Highness?",
            reply: "*She taps her seal against her lips, perfectly grave.* “Matters of great delicacy. Treaty review. A frank exchange of positions.” *Stewardess Ling coughs and leaves the room very quickly.* *Feng Zhi watches her go and lets her composure slip into a small, wicked smile.* “Ling has served Us for eight years. She knows exactly what she wrote.”",
            thought: "Ling scheduled him. Without being asked. My whole household has decided before I have. I find I don't mind being outvoted.",
          },
          {
            tone: "noble",
            label: "Thank Stewardess Ling directly",
            prompt: "*You bow to Stewardess Ling.* Thank you. She'd never have written it in herself.",
            reply: "*Ling bows back, very correct, and withdraws.* *Feng Zhi turns to you, slightly pink.* “You thanked my steward for scheduling you.” *She looks at the page again.* “She's right. I wouldn't have written it. I would have hoped you'd come and pretended I hadn't.” *She initials the schedule.* “Second hour. Every day. Do not be late.”",
            thought: "Ling saw what I wanted and wrote it down. He saw it too, and thanked her. I'm surrounded by people who read me. It's terrible. It's wonderful.",
          },
          {
            tone: "intimate",
            label: "Suggest the fifth hour isn't too short",
            prompt: "I think we could make the fifth hour last.",
            reply: "*Her eyes lift slowly from the page.* “Could We.” *She sets down the schedule, rises, and crosses to you with unhurried precision.* “We shall test that claim. Now. Before the guild-masters arrive.” *She takes your hand and leads you towards the observatory.* “Ling, tell the Salt Guild We are reviewing a treaty.”",
            thought: "I left forty guild-masters waiting to test a claim about the fifth hour. The claim was sound. I'm keeping the second hour as well.",
          },
        ],
      },
      {
        stage: 2,
        title: "Article Nine",
        scene:
          "*By lamplight in the observatory she is reading the ward notes on the draft charter, all thousand of them, one by one, and she has a small pile set aside for the ones she likes best.* *She holds one up for you: a fishmonger's, in enormous characters, reading only ‘FISH.’* “We are adding a clause,” *she says gravely.* “About fish. The city has spoken.”",
        options: [
          {
            tone: "charm",
            label: "Offer to draft the fish clause",
            prompt: "Let me draft it. ‘The city holds that fish are important.’",
            reply: "*She snorts, an entirely unroyal sound, and covers her mouth.* “That is not legal language.” *She takes up her brush.* “It is, however, exactly what they meant.” *She writes it down, word for word, and then beneath it, in proper legal form, the protection of the morning catch.* “The plain version goes on the stele. The proper one in the code. Let them read what they asked for.”",
            thought: "Two versions of every law: one for the courts and one for the people. Why have I never done that before? Because no one made me laugh about fish.",
          },
          {
            tone: "noble",
            label: "Ask which note she likes best",
            prompt: "Which is your favourite?",
            reply: "*She doesn't hesitate.* *She pulls out the apprentice's note: ‘What if the Princess is wrong?’* “This one.” *She smooths it on the board.* “Eight years and no one in this city dared ask that. A lantern-maker's boy asked it in the margin of my own charter.” *Her voice is quiet.* “Article nine. The city may tell its princess she is wrong. I wrote it for him. And for me.”",
            thought: "What if the Princess is wrong? I've feared that question my whole life. Now I've made it law. It feels like taking off armour.",
          },
          {
            tone: "intimate",
            label: "Take the notes away and make her rest",
            prompt: "*You gather the notes gently out of her hands and stack them on the board.* Two hundred tonight is enough.",
            reply: "*She opens her mouth to argue and yawns instead, appalled.* “That was not a yawn.” *She lets you draw her back against you on the cushions, the notes forgotten.* “We were merely... reviewing the ceiling.” *Her head settles on your shoulder.* “Eight hundred more,” *she murmurs.* “Tomorrow. Do not let Us forget the fish.”",
            thought: "Asleep on him in the observatory, ink on my hands, a thousand notes from my people unread. I've never been so content with an unfinished task.",
          },
        ],
      },
      {
        stage: 2,
        title: "Somebody Else's Opinion",
        scene:
          "*{other} has read a copy of the draft charter and sent you three pages of thoughts, and you have mentioned, idly, that one of them was rather good.* *Feng Zhi sets down her teacup with a very small, very precise click.* “Was it.” *She taps her seal against her lips.* “How fortunate that We have so many advisers. We shall be sure to weigh it. Carefully. On a very accurate scale.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the charter is hers, and so are you",
            prompt: "It's your charter. Every word of it. And you know I'd rather hear your thoughts than anyone's.",
            reply: "*She regards you as she regards a weiqi board at dusk, the seal still against her lips.* *Then she lowers it.* “I know.” *The 'I' is soft.* “I am being petty. It was a good point. I hate that it was a good point.” *She pulls the draft between you.* “Show me. I'll put it in. And I will think of you, not her, every time I read it.”",
            thought: "Jealous over a clause. Eight years of statecraft and I sulked over a margin note. He didn't laugh. He reached for my hand instead.",
          },
          {
            tone: "charm",
            label: "Propose taxing other people's opinions",
            prompt: "We could tax unsolicited opinions. Nine parts in a hundred.",
            reply: "*Her lips twitch.* “Ninety parts in a hundred,” *she corrects.* “The Windfall rate. It is, after all, an unexpected treasure.” *She lets the smile win.* “Very well. Show Us the good point. If it is truly good We shall include it, and send her a bill.” *She leans into your shoulder.* “I'll enjoy writing the bill more than the clause.”",
            thought: "He made my jealousy into a joke about my own tariff. I laughed. I'll still send the bill. Gently.",
          },
          {
            tone: "intimate",
            label: "Kiss the seal out of her hand",
            prompt: "*You take the seal from her lips, set it aside, and kiss her instead.*",
            reply: "*She stiffens for exactly one breath, and then melts against you with a sound she will later deny.* *When you draw back her composure is entirely gone.* “That,” *she says unsteadily,* “was an argument without merit.” *She pulls you back by your collar.* “Make it again. We have not yet been persuaded.”",
            thought: "He kissed the seal out of my hand. I forgot what I was cross about. I still don't remember. It doesn't matter.",
          },
        ],
      },
      {
        stage: 3,
        title: "A Plain Grey Cloak",
        scene:
          "*She has taken to going down to the Lower Ward's physician's hall once a week in her plain grey cloak, and today you go with her.* *No one knows the Princess. A little girl with a bandaged arm sits beside her on the bench and, after some consideration, offers her half a sesame cake.* *Feng Zhi accepts it with the gravity of a treaty.* “We thank you,” *she says.* *The girl frowns.* “Why do you talk like that?”",
        options: [
          {
            tone: "charm",
            label: "Tell the girl she's a princess in disguise",
            prompt: "She's a princess in disguise. Don't tell anyone.",
            reply: "*The girl looks at Feng Zhi's plain cloak with deep scepticism.* “Princesses wear gold.” *Feng Zhi, very solemnly:* “Not on market days.” *The girl accepts this, and tells her a long story about her cat.* *Walking home, the Princess is quiet for a while.* “She didn't believe you. She just liked me.” *A small, wondering pause.* “I don't think that has ever happened before.”",
            thought: "Liked, not obeyed. By a child with a sesame cake. I'll go back next market day. I want to hear about the cat.",
          },
          {
            tone: "noble",
            label: "Let her answer for herself",
            prompt: "*You say nothing and let her answer for herself.*",
            reply: "*Feng Zhi looks at the girl a long moment.* *Then, softly, in a voice you rarely hear:* “I used to have to. Now I'm learning not to.” *She breaks her half of the cake and gives a piece back.* “Thank you for the cake. I mean that. I.” *The girl shrugs and eats it. The Princess watches her with an expression of total surprise at herself.*",
            thought: "I said ‘I’ to a stranger's child on a bench in the Lower Ward. No palace, no seal, no board. Just me. It didn't kill me.",
          },
          {
            tone: "intimate",
            label: "Take her hand under the cloak",
            prompt: "*Under the folds of the grey cloak you find her hand and hold it while she talks to the girl.*",
            reply: "*Her fingers close round yours.* *She answers the girl's question with a story about a woman who talked like a book because she was lonely, and the girl decides that is very sad and gives her the rest of the cake.* *Outside, Feng Zhi does not let go of your hand.* “I told a child the truth about myself and she fed me,” *she says.* “This charter is changing Us faster than it is changing the city.”",
            thought: "Lonely. I told a child I was lonely, with his hand in mine under the cloak. I'm not, any more. That's how I could say it.",
          },
        ],
      },
      {
        stage: 4,
        wed: true,
        title: "A Desk of Warm Skin",
        scene:
          "*Past midnight in the observatory, the star-map cushions in disarray. Feng Zhi lies propped on one elbow with her hair loose and a draft amendment spread across your bare back, writing on it.* “Stay still, husband. This is a very important clause.” *Her brush tickles through the paper.* “The fishmongers' line. If you laugh, it will smudge, and We shall have to start again.” *A pause.* “From the beginning. Slowly.”",
        options: [
          {
            tone: "intimate",
            label: "Stay perfectly still, as long as she likes",
            prompt: "*You stay perfectly still beneath her brush, as long as she likes.*",
            reply: "*She writes the clause with exquisite slowness, and when it is done she blows on the ink until it dries, and then on your skin where the paper ends.* “Finished.” *She sets the amendment aside and presses her lips between your shoulder blades.* “You were very obedient. Obedience should be rewarded.” *She makes sure it is, thoroughly.*",
            thought: "I wrote law on my husband's back and kissed the place where the ink would have been. I'm not a serious stateswoman any more. I'm a very happy one.",
          },
          {
            tone: "charm",
            label: "Laugh, on purpose",
            prompt: "*You laugh, deliberately, and feel the brush skid.*",
            reply: "*She stares at the long black stroke across the clause.* “You did that on purpose.” *She throws the ruined draft over her shoulder.* “Very well. From the beginning. On a different surface.” *She rolls you over with one hand on your chest and settles astride you with the brush between her teeth.* “Let's see you laugh now.”",
            thought: "He smudged it on purpose to make me start again. Of course he did. I'd have done the same. That's why I married him.",
          },
          {
            tone: "noble",
            label: "Ask her to read the clause aloud",
            prompt: "Read it to me. I want to hear it in your voice before it's in stone.",
            reply: "*She reads it softly, the fishmongers' clause, in her driest legal voice, and then the Consort's Clause after it, without being asked, and her voice changes on the second.* *When she finishes she is quiet.* “No one has ever asked to hear my laws read aloud. They only ever wanted to know what they would cost.” *She lies down against your back.* “Thank you for listening to the dull ones.”",
            thought: "He wanted to hear my laws in my voice. Even the fish. Even my mother's. I've never felt so heard in my life.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Nothing to Decide",
        scene:
          "*The morning after Charter Day, you find her in the observatory at the weiqi board, wide awake and slightly wild-eyed.* “Sovereign. It is the third hour of the morning. Stewardess Ling has brought Us nothing to decide.” *She gestures at the empty desk.* “The harbour courts are judging under the city's law. The guilds are voting on their own. The fishmongers are protected.” *She sounds faintly hysterical.* “What does a princess do when the city runs itself?”",
        options: [
          {
            tone: "charm",
            label: "Suggest she decree breakfast",
            prompt: "Decree breakfast. Somebody has to.",
            reply: "*She looks at you, then slowly takes up her seal and a sheet of paper.* “It is decreed,” *she writes, with enormous ceremony,* “that the Princess and the Sovereign shall breakfast on the balcony, at length, and shall not be disturbed by anyone, on pain of Article Nine.” *She stamps it.* “There. Still a princess.” *She is smiling for the first time all morning.*",
            thought: "My first decree under the charter, and it's breakfast. Ling framed it. I suspect she'll frame everything now.",
          },
          {
            tone: "noble",
            label: "Remind her the city chose her anyway",
            prompt: "The city doesn't need you to decide. It chose you anyway. That's what yesterday was.",
            reply: "*She sits down very slowly.* “It chose me anyway.” *She looks out of the window at the city waking below, the canals, the ward halls, the stele on the bridge catching the first light.* “Not needed. Chosen.” *Her voice is unsteady.* “I don't think I understood yesterday until this moment.” *She reaches across the board for your hand.* “Sit with me while I understand it.”",
            thought: "Not needed, chosen. Eight years of being necessary so no one could send me away. Now they keep me because they want to. I could weep. I am weeping.",
          },
          {
            tone: "villain",
            label: "Point out the Nine Provinces are still very badly run",
            prompt: "The city runs itself. The Nine Provinces, on the other hand, are very badly run.",
            reply: "*Her eyes go slowly, beautifully bright.* “Are they.” *She sets a black stone on the empty board with a click.* “The capital's courts are a disgrace. My brothers' tariffs are a crime against arithmetic.” *A slow, dangerous smile.* “One city at a time, Sovereign. By invitation.” *She places another stone.* “Breakfast first. Then We conquer something, legally.”",
            thought: "He gave me the board back, bigger. Of course he did. I'll do it properly this time. With charters. They'll beg to be conquered.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "The Fishmongers Again",
        scene:
          "*The fishmongers have petitioned the new city council for a second clause about fish, and Feng Zhi, who no longer decides such things, is pacing the observatory with the petition in her hand.* “Their first clause is barely three days old. This is extortion.” *She stops.* “We are going to fine them. We still have the power to fine.” *She looks at you.* “Tell Us We are right.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the charter says she can't, and why that's good",
            prompt: "Article Nine. The city may tell its princess she's wrong. Let the council answer them.",
            reply: "*She glares at you.* “Article Nine was a mistake.” *She raps the petition on the desk's edge, twice, a court called to order.* *Then she drops the petition on the desk and sits down.* “No. It was my best article.” *She sighs.* “I wrote a charter to stop princesses fining fishmongers on a whim, and I am the first princess to try.” *She laughs despite herself.* “Very well. The council will decide. And I'll sulk. Within my rights.”",
            thought: "My own law stopped me. It works. I'm furious and proud at once. He knew it would.",
          },
          {
            tone: "charm",
            label: "Suggest she buy their fish instead",
            prompt: "Don't fine them. Buy their entire morning catch for the spire and send them a thank-you note.",
            reply: "*She stops pacing.* “Buy them out.” *A slow, appreciative smile.* “They'll be so overwhelmed by gratitude they'll forget the petition.” *She sits and writes the order.* “And the spire will eat fish for a week.” *She pauses.* “I hate fish.” *She signs it anyway.* “You owe Us a great many dinners that are not fish.”",
            thought: "Bribery dressed as gratitude. Legal, generous and devious at once. He's worse than I am. I adore it.",
          },
          {
            tone: "intimate",
            label: "Take the petition and pull her down beside you",
            prompt: "*You take the petition from her, set it face-down, and pull her down onto the cushions beside you.*",
            reply: "*She lands with a small indignant sound and does not get up.* “The fishmongers,” *she says into your shoulder.* “The fishmongers will wait,” *you remind her.* *She is quiet.* “...They will. The city waits for nothing now and the fishmongers can wait for Us.” *She settles against you.* “An hour. Then We shall be magnanimous.”",
            thought: "I was ready to wage war on a fish guild. One hour on his shoulder and I'll forgive them anything. Statecraft is overrated.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "Pins at Dawn",
        scene:
          "*Every morning now, before Stewardess Ling knocks, Feng Zhi sits at the mirror with her hair loose and holds out her golden pins to you without a word.* *Today she watches you in the glass as you put them in, one by one, with an expression you have never seen on her before: patient, unhurried, in no hurry to be anywhere at all.* “A princess used to have three maids for this,” *she says.* “Now she has a husband. The maids are scandalised.”",
        options: [
          {
            tone: "intimate",
            label: "Take the last pin out again",
            prompt: "*You set the last pin in place, then slowly draw the first one out again.*",
            reply: "*Her eyes meet yours in the mirror, darkening.* “Husband. Ling will knock in a quarter of an hour.” *Another pin slides free. Her hair begins to fall.* “...Ling,” *she decides, turning on the stool to pull you down by your sash,* “can wait. Article Nine.” *It is a very long quarter of an hour.*",
            thought: "Pinned and unpinned in one morning. My hair has never been so thoroughly attended to. Ling knocked twice and went away. Good woman.",
          },
          {
            tone: "charm",
            label: "Pin one in crooked, on purpose",
            prompt: "*You set the last pin very slightly crooked, on purpose.*",
            reply: "*She notices at once and narrows her eyes at you in the glass.* “That is crooked.” *She does not fix it.* *All day, in the harbour courts and the council hall, the Princess of the Metropolis wears one golden pin slightly askew, and anyone who looks at it twice receives a gaze so cool they forget their question.* *That night she takes it out and gives it to you.* “Your mark,” *she says.* “We wore it.”",
            thought: "One crooked pin all day, before the whole city. My mother said never let them see you need anything. I let them see I'm loved. It's different.",
          },
          {
            tone: "noble",
            label: "Tell her about the pin she gave you",
            prompt: "I still have your mother's pin. The one you gave me. I carry it every day.",
            reply: "*Her hands go still in her lap.* “I know. I see it in your collar.” *She meets your eyes in the mirror.* “She said never let them see you need anything.” *A soft breath.* “I think she was wrong. I think she was lonely. I've built a city where no one has to be.” *She reaches up and touches your hand on her hair.* “Finish the pins. Slowly.”",
            thought: "My mother's pin in his collar, my hair in his hands. She'd have liked him. She'd have liked the clause even more.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "A Petition for Cats",
        scene:
          "*Under the charter any citizen may petition the council, and the council has forwarded to the Princess, as a courtesy, a petition from the little girl with the sesame cake.* *It is written in large careful characters and proposes an article protecting the cats of the Lower Ward.* *Feng Zhi has it on her desk and is drafting a reply with the same care she gave her brothers' edict.* “She has followed the correct form,” *she says.* “Every step. We are very impressed.”",
        options: [
          {
            tone: "noble",
            label: "Say the charter is working",
            prompt: "A child in the Lower Ward knows she has a voice. That's the charter working.",
            reply: "*She sets down her brush.* “A child knows she has a voice.” *She looks at the petition for a minister’s pause.* “When I was nineteen, I had a voice, a seal and a mother, and the court took all three.” *Her fingers rest on the careful characters.* “No one will take hers. I made sure of it. You helped me make sure.” *She picks up the brush again.* “I'm going to support the cats.”",
            thought: "I gave the city a voice and a child used it for cats. It is the most important petition I have ever received.",
          },
          {
            tone: "charm",
            label: "Offer to second the motion",
            prompt: "I'll second it. The Lord Protector stands with the cats.",
            reply: "*She looks at you over the petition, perfectly grave.* “The Lord Protector's support has been noted.” *She writes something in the margin.* “We are drafting the Cat Clause. Article twenty-eight. Every cat in the Lower Ward entitled to a dry doorway in winter and a share of the fishmongers' morning scraps.” *A pause.* “The fishmongers are going to be furious.” *She looks delighted.*",
            thought: "The Cat Clause. I'll defend it in council myself. My brothers will hear of it and think I've gone mad. I've never been saner.",
          },
          {
            tone: "intimate",
            label: "Watch her write, and say nothing",
            prompt: "*You sit beside her and watch her write the reply, and say nothing at all.*",
            reply: "*She writes in her finest hand, the one she used for treaties, and signs it, after a moment's thought, with only her name.* *No seal. No 'We'.* *She blots it and leans her head on your shoulder.* “Feng Zhi,” *she reads aloud, softly.* “Just Feng Zhi, to a little girl, about cats.” *She closes her eyes.* “I think that is who I am now. I think I like her.”",
            thought: "Just my name. To a child, about cats. No seal, no throne, no exile. Only a woman with a city that chose her, and a husband who watches her write.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A letter on jade paper, sealed with the Princess's seal and then, beside it, a second smaller seal pressed by hand:* We have told no one yet. We have written the first article nine times and the rest not at all. Come and watch Us frighten the guilds; We find We would rather do it with you beside Us.",
        thought: "Two seals. The royal one and my own thumb. He'll know which one meant it.",
      },
      {
        stage: 0,
        text: "*A letter on jade paper, the characters unusually small:* Stewardess Ling found Us at the window at the fourth hour of the night, looking at the Lower Ward. She asked if We were ill. I told her I was counting roofs. There are a great many more than I knew.",
        thought: "Counting roofs. Every one a household that never had a say. I'm going to give them one. It frightens me more than my brothers ever did.",
      },
      {
        stage: 1,
        text: "*A letter on jade paper, sealed in imperial gold wax, slightly crooked:* The guild-masters believed Us because you were standing there. Forty men who have lost to Us at weiqi for eight years, and they needed you to believe it. We are not offended. We are a little offended.",
        thought: "Offended and grateful at once. He did nothing at all, and it was everything.",
      },
      {
        stage: 1,
        text: "*A letter on jade paper with a scrap of the draft charter folded inside:* I have written ‘The city holds’ instead of ‘We decree’. Three words, Sovereign. They took me three nights. I'm sending you the scrap so you'll know I really did it.",
        thought: "The scrap is my proof. I've never needed to prove anything to anyone. I want him to see it. That's different.",
      },
      {
        stage: 2,
        text: "*A letter on jade paper, sealed in imperial gold wax:* A lantern-maker's apprentice wrote in the margin of Our draft: ‘What if the Princess is wrong?’ We have made it Article Nine. Do not laugh. We laughed already.",
        thought: "The most dangerous question in the city, and a boy asked it in a margin. I wrote it into law. My father would have had him flogged.",
      },
      {
        stage: 2,
        text: "*A letter on jade paper, the brush unsteady in places:* The fishmongers want a clause about fish. The Lower Ward wants one about drains, spelled four ways. I have read every note myself, all thousand, and I have never felt so much like a queen.",
        thought: "Four spellings of ‘drains’. My people. I'd die for every misspelling.",
      },
      {
        stage: 3,
        text: "*A letter on plain grey paper, without a seal:* The first physician's hall is open. A little boy coughed this morning and was seen at once and paid nothing. I stood in the drizzle afterwards until a porter brought me an umbrella and I had to be a princess again. I'm writing Mother's article tonight. I wish you were here.",
        thought: "No seal. I wrote it as myself. Mother, he'll read this and know your name was never written down, and he'll still understand.",
      },
      {
        stage: 3,
        text: "*A letter on jade paper, sealed in imperial gold wax:* The Consort's Clause is written. Six lines. We rewrote it until the sixth hour, and then We realised it was finished at the first. We have not slept. We do not mind.",
        thought: "Six lines for a whole winter. It's enough. It's finally enough.",
      },
      {
        stage: 4,
        text: "*A letter on jade paper with a single river pearl wrapped in the fold:* The stele stands on the brass line now, belonging to neither quarter and both. The Golden Vault set a gold coin in it, unasked. We are furious. We are touched. Keep the pearl; it was too bright for any ward but yours.",
        thought: "The brightest pearl went to the Lower Ward. The second brightest goes to him. That's my whole heart in two jewels.",
      },
      {
        stage: 4,
        text: "*A short letter on jade paper, the seal pressed twice:* The wards vote on the next new moon. By Our own charter We may not speak, write or lift a finger that night. Come and hold Our hands, Sovereign. We are not certain We can keep them still alone.",
        thought: "I wrote that I can't trust my own hands. To him. On paper. A princess confessing a weakness in writing. Let it be evidence.",
      },
      {
        stage: 5,
        text: "*A letter on jade paper, signed not with a seal but with a single character:* They chose me, husband. Not Heaven, not my father, them. I signed the charter ‘I’ before the whole city. My brothers' envoy has gone home grey, and I have been smiling for three days.",
        thought: "Signed ‘I’. The second time in my life. The first was for him. The second was for them. Both were true.",
      },
      {
        stage: 5,
        text: "*A letter on jade paper, perfumed faintly with dusk tea:* A little girl from the Lower Ward has petitioned the council for an article protecting cats, in perfect form. The council has asked Our opinion as a courtesy. We support the cats. Come home soon; the board is laid, and I have kept your side of it warm.",
        thought: "The board, and the cats, and the city, and him. I used to want a throne. I have something much better now.",
      },
    ],
    courtGreetings: [
      "*Feng Zhi does not look up from the weiqi board. She places a black stone and gestures at the seat across from her.* “Husband. We have left you the losing side, out of affection.” *A stone, placed.* “And because I wanted to watch you lose it slowly.”",
      "“Stewardess Ling has cleared Our whole afternoon the moment your banner was seen on the canal.” *She taps her seal against your lips instead of hers.* “We did not ask her to. We have also not asked her to stop.”",
      "*She dismisses her attendants with one flick of her fingers the moment you enter, then crosses the observatory and steps into your arms.* “There. Now I can be pleased to see you.” *Her voice drops.* “The city has its guilds and its courts. I have you. I know which I would keep.”",
      "“The guilds have begun asking whether the Lord Protector will attend their meetings.” *She sets down a stone with a click.* “We told them you have more important business.” *A cool glance, warming.* “We meant Us.”",
      "*Her golden hairpin lies on the star maps beside the board. She has not put it back. She simply looks at you, and waits, and when you pick it up she bows her head so you can set it in her hair.* “There,” *she says softly.* “Now I am properly dressed for a husband.”",
      "“It is decreed,” *she murmurs as you reach the top of the ninety-nine stairs,* “that the Lord Protector will not leave this spire before dawn.” *She takes your hand.* “That was a joke. Mostly.” *Then, in the softest 'I':* “Stay.”",
    ],
    homeNotes: [
      {
        stage: 0,
        text: "*A note on jade paper, left on the weiqi board in your study, sealed with her thumb:* We have written the first article nine times at your desk, where no guild-master can watch Us cross things out. The city must hear it from Our own mouth, on Our own ninety-nine stairs. When you can spare a fortnight, We are going down to frighten them, and you are coming.",
        thought: "I rule it by letter, and letters govern well enough. They do not frighten. For that the guilds must see my face, and his beside it.",
      },
      {
        stage: 1,
        text: "*A note on jade paper, slipped beneath your inkstone:* Stewardess Ling writes that the guilds have stopped laughing and started asking for copies. Every ward must hold the draft in its own hand, and Our scribes are slow; your Scribe Workshop is not. We would be grateful; I would be more than grateful.",
        thought: "‘We’ for the request, ‘I’ for the gratitude. He'll notice which is which. He always does.",
      },
      {
        stage: 2,
        text: "*A note on jade paper with a scrap of margin folded inside:* Ling forwards a thousand notes from the wards; the Lower Ward wants drains, spelled four ways, and a boy wrote ‘What if the Princess is wrong?’, which We have made Article Nine. Now the physicians' halls, Sovereign. A clause without a treasury is a poem.",
        thought: "I read all thousand by his lamp until the fourth hour. He woke once, saw me smiling at a misspelling, and went back to sleep. That is a husband.",
      },
      {
        stage: 3,
        text: "*A note on plain grey paper, without a seal, left on your pillow:* Ling writes that the first physician's hall is open, and a coughing boy was seen at once and paid nothing. I read it at your window and had to sit down. The stele wants a treasure for every ward next; help me find the brightest for the Lower Ward.",
        thought: "No seal. I wrote it as myself, from his mountain, about my mother's city. She would have liked him.",
      },
      {
        stage: 4,
        text: "*A note on jade paper, the seal pressed twice:* The wards vote at the new moon, and by Our own charter We may not lift a finger that night. We could stay here and learn the result by letter, like a sensible queen. Take Us down to the spire instead, Sovereign, and hold Our hands.",
        thought: "Sensible would be to stay away. I have been sensible my whole life. I want to be there, and I want him holding my hands so I keep them still.",
      },
      {
        stage: 5,
        text: "*A note on jade paper, signed with a single character and tucked into your sleeve:* A courier from Ling: the council keeps a chair empty for Us at every session, whether We sit in it or not, and the Lower Ward has petitioned for cats. My city governs itself without me better than I ever governed it from the spire. Come and lose a game to me, husband; I have time now.",
        thought: "An empty chair that is still mine. They chose me, and then they let me go. No throne ever gave me that.",
      },
    ],
  },
};
