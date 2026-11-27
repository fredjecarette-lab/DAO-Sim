// Dreams, part G: the realm sovereigns Matron Xuan Ji (Emerald Bamboo Sanctuary), Queen Leng Shuang (Frostveil)
// and War-Queen Feng Ling (Ashen Blade Wastes). See types.ts for the contract.
import type { Dream } from "./types";

export const DREAMS_G: Record<string, Dream> = {
  // =============================================================================================
  // MATRON XUAN JI: slow, warm, dryly amused; “Mm.”, “We'll see”; pours before answering; “young man”.
  // Her tale ended with Song Heng's letter: “Live loudly.” Her dream: every bitter spring sweet again,
  // and the loudest festival the Sanctuary has heard in two centuries.
  // =============================================================================================
  xuanji: {
    title: "Sixty Springs, Running Sweet",
    goal: "To bring every bitter spring of the Sanctuary back to sweet water, and give its thousand households the loudest festival the bamboo has ever heard.",
    opening:
      "*A week after the letter, Xuan Ji walks you along the old channel below the Sunken Spring Pavilion, where Elder Herbalist Lu's bamboo tally hangs from a post: sixty notches, and a handful still stained black for the springs that run bitter.* *She dips a cup at one of them, tastes, and makes a face.* “Mm. Still sulking.” *She pours it out on the roots.* “Two hundred years I kept these springs running quietly, young man. Nobody noticed, which is how I knew I'd done it well.” *She turns the empty cup in her hands.* “Live loudly, he said. So. I want every one of them sweet again, and when the last one turns, I want a festival: lanterns, drums, every village in the Sanctuary drunk on spring water and gossip. The first in two centuries.” *A slow smile.* “And I want you there for all of it. That's the scandalous part.”",
    steps: [
      {
        title: "Tea for Every Village",
        ask: "Come to the Sunken Spring in person and sit beside me while I tell the villages what I mean to do.",
        need: { kind: "court" },
        scene:
          "*The headmen of three villages climb to the Sunken Spring Pavilion expecting a petition hearing, and find two hundred cups set out on the floor and the Sovereign at the Matron's side with the kettle.* *By custom no one speaks before tea, so you pour, cup after cup, while Xuan Ji watches with deep enjoyment and does not lift a finger.* “Drink,” *she tells them, when the last cup is full.* “Then listen. The last bitter springs will be sweet before the bamboo flowers again, and when the last one turns we are going to have a festival so loud the Alliance hears it in their beds.” *Silence. Then Widow Fu, at the back, sets down her cup.* “My orchids will grow round the bitter mouths. They'll drink anything.” *Elder Lu hangs a second tally post beside the first, this one for the festival.* *When they have gone, Xuan Ji leans against your shoulder.* “Mm. Two hundred cups, young man. Nobody has ever poured at my court but me.” *She closes her eyes.* “I could get used to it.”",
      },
      {
        title: "Roots That Drink Bitterness",
        ask: "Herbs, the hardy kind. Planted round a bitter spring, their roots drink the sourness out of the water.",
        need: { kind: "materials", category: "Herb" },
        scene:
          "*You bring the herbs down to the first bitter spring in baskets, and the Matron is already there, skirts knotted at the knee, ankle-deep in grey mud with Widow Fu and half the apothecary pupils of the Sanctuary.* “Mm. Good. Roots first, young man, talk later.” *You plant until noon, a ring of herbs pressed into the cold earth round the spring's mouth, while Apothecary Pupil Tang takes wagers on how long the Sovereign's boots will survive. They do not.* *At dusk Xuan Ji dips a cup, tastes, and goes still.* “Hm.” *She tastes again.* “Still bitter. But bitter the way medicine is, not the way grief is.” *She hands the cup to Widow Fu, who sips and bursts into tears, and then into laughter.* *On the way back up the path Xuan Ji flicks a fingerful of mud at your cheek, very precisely, and does not apologise.* “That's for every guest who ever stood on my bank in clean shoes,” *she says.* “You're the first who didn't.”",
      },
      {
        title: "A Vein to Lean On",
        ask: "The deep springs need a stronger vein to push against. Raise Cloudpeak's Spirit Vein, and the Spring Heart can lean on it.",
        need: { kind: "building", id: "spirit_vein" },
        scene:
          "*Beneath the Sunken Spring Pavilion the Spring Heart beats in its cradle of living stone, slower than it should, like an old woman climbing stairs.* *Xuan Ji kneels beside it with her palms flat on the rock.* “Two hundred years it has pushed water uphill alone,” *she says.* “Tonight it has something to lean on.” *Far to the north Cloudpeak's Spirit Vein answers, and you feel it through the soles of your feet: a long, deep pull, like a breath drawn by a mountain.* *The Spring Heart flares green. Somewhere above, in the groves, three of the deepest springs cough, gurgle and begin to run.* *The Matron does not get up at once. When she does, she sways, and you catch her elbow, and for once she does not tell you she isn't fragile.* “Mm. That was heavier than it looked.” *She leans on you all the way up the steps.* “Two old veins holding each other up. Don't you dare say anything, young man.” *You don't. At the top she says it for you.* “It's rather romantic.”",
      },
      {
        title: "Nine Days at the Last Spring",
        ask: "The last bitter spring is the oldest and the most stubborn. It only answers to patience. Wait with me.",
        need: { kind: "time" },
        scene:
          "*The last bitter spring lies at the heart of Song Heng's groves, where the cauldron drank first and deepest. Herbs will not take there; the vein can push no harder. Xuan Ji sets two cushions on its bank and a kettle on a brazier.* “Now we wait. Water remembers, young man. It has to be reminded, slowly, that it used to be sweet.” *So you wait. Nine days. She teaches two apprentices to read the colour of a spring by lamplight; she teaches you a card game from her girlhood and cheats at it with perfect serenity; she tells you about the summer Song Heng planted this grove and walked in circles inside his own array until supper.* *On the ninth morning she wakes with her head on your shoulder and does not move it.* “Listen,” *she whispers.* *The spring is making a new sound: thinner, brighter, like a laugh caught in a throat.* *She does not dip a cup. She only holds your hand tighter.* “Not yet,” *she says.* “Tomorrow. I want to taste it with everyone.”",
      },
      {
        title: "The Night Before the Lanterns",
        ask: "Come to the Sanctuary for the festival eve. The villages are coming, and I want you at the spring gate beside me.",
        need: { kind: "court" },
        scene:
          "*On the festival eve the Sanctuary is unrecognisable. Paper lanterns hang from every third bamboo; the village aunties have taken over the pavilion kitchens; somebody's drum is being tested, badly, in the grove.* *And the Matron, who has never hurried a sentence in two hundred years, is hurrying.* “The lanterns on the east path are crooked. Lu hasn't brought the tally down. There aren't enough cups, young man, there are never enough cups.” *You take the lantern out of her hands, sit her on the spring-gate step, pour her tea and wait.* *She drinks. She breathes. She laughs at herself into her sleeve.* “Mm. Look at me. Fretting like a bride.” *Elder Lu comes down the path with the tally post on his shoulder. Every notch is green.* *He sets it beside the gate without a word, bows to her and to you, and goes away wiping his eyes.* *Xuan Ji looks at it for a long time.* “Hang the last lantern with me,” *she says at last.* “Over the gate. I want to be able to say we did it together.”",
      },
    ],
    celebration: {
      title: "The Festival of Sweet Water",
      scene:
        "*By noon the whole Sanctuary has come: three villages, a thousand households, pill-gardeners in their best aprons, children with paper fish on sticks, and grandmothers who remember the last festival, two centuries ago, when a young spring-keeper in emerald silk stood at the back and poured for everyone.* *Elder Lu strikes the tally post with a bamboo rod, once for every spring, sixty times, and after each stroke a different village shouts the spring's name.* *Then the Matron steps up to the spring gate to pour the first cup, as custom demands, and finds the kettle gone. The Sanctuary has hidden it.* *Widow Fu comes forward first, with a cup from her own spring. Then Apothecary Pupil Tang. Then the headmen, the herb-cutters, the bamboo wardens, a girl of six with a cup bigger than her face: a thousand people in a line that winds out of the gate and down through the groves, each carrying a cup of sweet water for the woman who poured for them all her life.* *Xuan Ji stands very still. Then she drinks the first, and the second, and by the tenth she is laughing so hard she has to hold your arm.* “I can't possibly drink a thousand cups, young man.” *You hand her the eleventh. She looks at it, then at you.* “Mm. We'll see.” *When the lanterns are lit she does the loudest thing anyone in the Sanctuary has ever seen her do: she climbs onto a table and sings Song Heng's old grove song, badly, at the top of her voice, and the whole Sanctuary sings it back.* *Late that night, in the pavilion, she lays her head in your lap.* “I lived loudly today,” *she murmurs.* “The aunties will talk for a hundred years.” *A contented hum.* “Good.”",
      glyph: "甘",
      boon: "gather",
      boonLabel: "The Sanctuary's sweet springs",
      painting:
        "Matron Xuan Ji in emerald silk at the lantern-hung spring gate of the Emerald Bamboo Sanctuary, laughing with a cup in each hand while a line of villagers winds up through the bamboo to offer her cups of spring water, the Sovereign at her side.",
    },
    beats: [
      {
        stage: 0,
        title: "Laundry in Her Sleeve",
        scene:
          "*At the Sunken Spring Pavilion you find the Matron writing a list in very small characters, her brush moving faster than you have ever seen her move anything.* *She slides it into her sleeve when she sees you, perfectly serene.* “Mm. Laundry, young man. An old woman's laundry.”",
        options: [
          {
            tone: "charm",
            label: "Steal it from her sleeve",
            prompt: "Reach into her sleeve, very politely, and take the list.",
            reply:
              "*She lets you, which is how you know she wanted you to.* *Lanterns. Drums. The good cups, all of them. And, item seven, underlined twice: ‘Make him dance.’* “Item seven,” *she says, pouring,* “is not negotiable.”",
            thought: "He went into my sleeve like a pickpocket and coloured at item seven. Mm. Worth writing the list for.",
          },
          {
            tone: "noble",
            label: "Ask about the last festival",
            prompt: "What was the last festival like, the one two centuries ago?",
            reply:
              "*She pours, and thinks.* “I was a girl. I poured tea all night at the back and never once danced.” *She sips.* “This time I intend to dance very badly, in public, with you. Put that on your own list, young man.”",
            thought: "Two hundred years and I can still smell those lanterns. This time I'm not standing at the back.",
          },
          {
            tone: "villain",
            label: "Invite the Alliance, with a bill",
            prompt: "Invite the Righteous Alliance. Charge them for every cup, at the price of every pill garden they ever let go dry.",
            reply:
              "“Mm.” *A slow, delighted smile.* “An invitation with a bill folded inside it.” *She takes the list back out and adds a line.* “Song Heng would have written the bill in verse. I'll write it in figures. They hate figures.”",
            thought: "He makes my kindness sharp. I used to think that was a fault. It's rather useful.",
          },
        ],
      },
      {
        stage: 1,
        title: "Too Long by a Breath",
        scene:
          "*The morning after the villages climbed to her court, you wake to find the tea things set out and the Matron sitting across them with her hands folded in her lap.* “You poured two hundred cups yesterday, young man. Some of them were adequate.” *She nods at the kettle.* “Pour me one. I'll tell you which kind it is.”",
        options: [
          {
            tone: "noble",
            label: "Pour slowly, the way she does",
            prompt: "Warm the cup first and pour slowly, the way she does it every morning.",
            reply:
              "*She sips. She closes her eyes.* “Too long by a breath.” *She sips again.* “Mm. Don't look so crushed. I said that to Song Heng for a hundred and forty years. He never once got it right, and I never once wanted him to stop trying.”",
            thought: "It was perfect. I'll tell him so in a century or two.",
          },
          {
            tone: "charm",
            label: "Pour it badly on purpose",
            prompt: "Pour far too fast, splash and all, and watch her face.",
            reply:
              "*She watches the tea slop into the saucer with an expression of profound grief.* “You did that deliberately.” *She drinks it anyway, every drop.* “Mm. Two hundred years I've waited for someone to be a menace at my tea table. I didn't expect to enjoy it.”",
            thought: "He spilt my tea to make me laugh. I laughed. I'm sure that's against some custom.",
          },
          {
            tone: "intimate",
            label: "Kiss her before she can judge",
            prompt: "Pour the cup, set it down, and kiss her before she can taste it.",
            reply:
              "*She is quiet for a long moment afterwards, her fingers resting on your collar.* “That,” *she says,* “is cheating.” *She lifts the cup without looking at it.* “The tea's gone cold. Pour another. Do it the same way.”",
            thought: "Two hundred and thirty years old and he can still make me forget the tea. Mm. I'll allow it.",
          },
        ],
      },
      {
        stage: 2,
        title: "Dirt Under Her Nails",
        scene:
          "*She is sitting on the pavilion step in the evening sun, turning her hands over in her lap.* *Spring mud is grained into the creases of her knuckles and dark under every nail.* “Look at that, young man.” *She sounds quite astonished.* “I haven't had dirt under my nails since I was a girl. I'd forgotten I was allowed.”",
        options: [
          {
            tone: "noble",
            label: "Clean them for her",
            prompt: "Sit beside her, take a little water from the spring, and clean her hands one finger at a time.",
            reply:
              "*She lets you, watching your face rather than her hands.* “Two hundred years I've washed other people's wounds,” *she murmurs.* “Mm. Nobody's ever washed my hands.” *When you finish she does not take them back.*",
            thought: "He washed my hands as if they were precious. I'm going to dig in the mud every day now.",
          },
          {
            tone: "charm",
            label: "Show her yours, filthier",
            prompt: "Hold out your own hands beside hers. Yours are worse.",
            reply:
              "*She compares them gravely, finger to finger.* “Mm. Yours are a disgrace.” *She laughs, the low warm one.* “The Sovereign of Cloudpeak, mud to the wrist. The aunties will talk.” *A pause.* “Let them. I like you grubby.”",
            thought: "Two pairs of muddy hands on my step. I don't think the Sanctuary has ever looked better.",
          },
          {
            tone: "intimate",
            label: "Kiss her muddy knuckles",
            prompt: "Take her hand and kiss the muddy knuckles, one by one.",
            reply:
              "*Her breath catches, which it very rarely does.* “Young man. They taste of spring mud.” *You agree that they do.* *She looks at you for a long, slow moment.* “Mm. I'm going to go and get much dirtier,” *she says,* “and you're going to have to do that again.”",
            thought: "He kissed the dirt. Song Heng never would have. I loved him anyway. I love this too.",
          },
        ],
      },
      {
        stage: 2,
        title: "Three Pages",
        scene:
          "*A letter from {other} reaches you while you are taking tea at the Sunken Spring: three pages thick.* *Xuan Ji pours with perfect serenity and reads the seal upside down.* “Mm. Three pages. She writes a great deal, doesn't she.” *She sips.* “I'm not jealous, young man. I'm two hundred and thirty. I'm merely counting.”",
        options: [
          {
            tone: "noble",
            label: "Put it away unread",
            prompt: "Fold the letter into your sleeve unread. You're at her court today, and nowhere else.",
            reply:
              "*She watches it vanish.* “Mm. That was very correct of you.” *She pours you more tea than you need.* “Read it later, of course. She'll want an answer.” *A pause.* “Tell her the Matron says hello. Warmly. Make sure it sounds warm.”",
            thought: "He put it away for me. I'd have read it in his place. I'm a terrible old woman and I feel wonderful.",
          },
          {
            tone: "charm",
            label: "Read it aloud to her",
            prompt: "Then I'll read it to you, every page, and you can judge her handwriting.",
            reply:
              "*She settles back, delighted, and hears all three pages with her chin on her hand.* “Mm. Her characters lean to the left. Ambitious girl.” *She pats your knee.* “Write back that the springs are lovely and the company's better. I'll check the spelling.”",
            thought: "Three pages read aloud in my pavilion. A compliment to her and to me. I'll be generous. Later.",
          },
          {
            tone: "villain",
            label: "Tell her she is jealous",
            prompt: "You're jealous, Ji.",
            reply:
              "“Mm.” *She sets her cup down very precisely.* “Two hundred and thirty years and I've never once been jealous. I was always the sensible one.” *A slow, wicked smile.* “I'm finding it very invigorating. Kiss me, so I can stop.”",
            thought: "Jealous. At my age. Song Heng would laugh himself sick. Live loudly, he said. This is loud.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "The Spring Runs Warmer",
        scene:
          "*Since the Spring Heart leaned on Cloudpeak's vein, the old spring beneath the pavilion floor runs a little warmer, and the Matron has noticed.* *When the last petitioner leaves she lowers the bamboo screens one by one, unhurried, and loosens her sash.* “Mm. Husband. Someone must check the temperature properly. I've appointed you.”",
        options: [
          {
            tone: "intimate",
            label: "Be very thorough",
            prompt: "Then I'd better be thorough about it.",
            reply:
              "*She steps into the water with a sigh and holds out her hand.* “Thorough. Yes. Two hundred years I've known exactly how long things should steep.” *She draws you in after her, slowly.* “Tonight I'd like to forget.” *The lamp gutters, and neither of you troubles to relight it.*",
            thought: "Warmer than it used to be. So am I. Live loudly. The screens can listen.",
          },
          {
            tone: "charm",
            label: "Ask for a second opinion",
            prompt: "Too hot, I think. I'll need a second opinion. Yours, at close range.",
            reply:
              "“Mm. A second opinion.” *She laughs into your shoulder as she pulls you down into the water.* “You're a very poor physician, husband. All your examinations take hours.” *Her robe floats off across the spring.* “I'm not complaining.”",
            thought: "He jokes when he wants me. Song Heng read me poetry. I prefer the jokes. Don't tell Song Heng.",
          },
          {
            tone: "noble",
            label: "Carry the tea down first",
            prompt: "Bring the tea things down to the water's edge first, the way she likes it.",
            reply:
              "*She watches you set two cups on the warm stone, and pour.* “Mm. You remembered. Tea first.” *She takes hers into the water with her and sips it, her other hand in your hair.* “Judgement afterwards. I'll be very fair.”",
            thought: "Tea first, even now. He knows my laws better than my disciples do. I'm going to break all of them with him.",
          },
        ],
      },
      {
        stage: 4,
        title: "The Wrong Path on Purpose",
        scene:
          "*The last spring is running sweet, and the Matron proposes a walk through Song Heng's groves, where every path but the right one leads you in circles until supper.* *Ten steps in, she turns left where she should turn right.* “Mm. Oops.” *She doesn't sound sorry at all.*",
        options: [
          {
            tone: "charm",
            label: "Get lost with her",
            prompt: "Turn left with her, and keep walking.",
            reply:
              "*You walk in circles until the lanterns come on, and she talks the whole way: about the summer the grove was planted, about a fox that once slept on her lotus all winter, about nothing at all.* “I've wanted to get lost with somebody for three years,” *she says at last.* “Mm. Thank you for not finding the way.”",
            thought: "Lost all afternoon in Song Heng's grove, and I wasn't sad once. He planted it for exactly this. He'd be insufferable.",
          },
          {
            tone: "noble",
            label: "Ask if Song Heng got lost here",
            prompt: "Did he ever lose himself in his own arrays?",
            reply:
              "*She laughs aloud.* “Constantly. He'd plant a new pattern and forget it by lunch. I'd find him at dusk, still walking, perfectly happy, talking to the bamboo.” *She tucks her arm into yours.* “Mm. I always pretended I'd been searching for hours. I always knew exactly where he was.”",
            thought: "I told him a story about Song Heng and it didn't hurt. It only felt like telling a story. That's new.",
          },
          {
            tone: "villain",
            label: "Read the array and wait for her",
            prompt: "Read the array, take the true path anyway, and wait for her at the grove's mouth.",
            reply:
              "*She arrives a quarter of an hour later, slightly out of breath and deeply affronted.* “You read his arrays. Nobody reads his arrays.” *A pause.* “Mm. He'd have liked you enormously, which is extremely annoying.” *She takes your arm.* “Again. And this time get lost properly.”",
            thought: "He walked through Song Heng's work as if it were a garden gate. Show-off. I'm proud of him.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "A Thousand Cups Later",
        scene:
          "*The night of the festival, you find the Matron lying full length on the pavilion floor with a cold cloth over her eyes and her red robe in a heap beside her.* “Mm. Young man. I drank four hundred and twelve cups of spring water today. Lu counted.” *A groan.* “Never let me be loud again.”",
        options: [
          {
            tone: "intimate",
            label: "Lie down beside her",
            prompt: "Lie down beside her on the warm boards and take her hand.",
            reply:
              "*She laces her fingers through yours without lifting the cloth.* “Mm. That's better.” *The springs murmur beneath the floor.* “Do you hear them? Sixty of them, all sweet.” *Very softly:* “I did that. With you.”",
            thought: "Sixty springs singing under the floor and his hand in mine. I could lie here another two hundred years.",
          },
          {
            tone: "charm",
            label: "Promise to stop her next year",
            prompt: "Next year I'll stop you at three hundred.",
            reply:
              "“Next year.” *She lifts a corner of the cloth to look at you.* “You think there'll be a next year.” *A long pause.* “Mm. There will be, won't there.” *She lets the cloth fall.* “Five hundred, then. I'll train.”",
            thought: "Next year. He said it as if it were simple. With him, it seems to be.",
          },
          {
            tone: "noble",
            label: "Tell her they're still singing",
            prompt: "Listen. They're still singing Song Heng's song in the groves.",
            reply:
              "*She is quiet, listening. Far off in the bamboo a hundred voices are still bellowing the grove song, very badly.* “Mm.” *Her voice is thick.* “He wrote that for our wedding, you know. Nobody had sung it since.” *She lifts the cloth and wipes her eyes with it.* “Loud enough for him to hear, I think.”",
            thought: "He wanted me to live loudly. Tonight the whole Sanctuary lived loudly for him. I hope the old fool was listening.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        wed: true,
        title: "Red Silk on the Line",
        scene:
          "*Three days after the festival the village aunties report, scandalised and thrilled, that the Matron has hung her red robe out to dry on the pavilion line, where the whole Sanctuary can see it, beside one of yours.* *You find her on the step, sipping tea and watching the two of them flutter.* “Mm. Husband. Let them look. I want them to know exactly what kind of widow I'm not any more.”",
        options: [
          {
            tone: "intimate",
            label: "Draw her back inside",
            prompt: "Take her cup, set it down, and draw her back inside behind the screens.",
            reply:
              "*She goes with you, laughing low.* “The aunties will see the screens come down. At noon.” *She unties your sash with unhurried, certain fingers.* “Mm. Good. I want them to have a great deal to say.”",
            thought: "Red on the line and the screens down at noon. The Sanctuary will need a week to recover. So will I.",
          },
          {
            tone: "charm",
            label: "Knot your sash to her robe",
            prompt: "Hang your own sash on the line beside her robe, and knot the two together.",
            reply:
              "*She watches you tie the knot and laughs until she has to set her cup down.* “Two hundred years they called me ‘the poor widow’,” *she says.* “Now they'll call me ‘that woman’.” *She pulls you down beside her by the knotted end.* “Mm. I like ‘that woman’ much better.”",
            thought: "Knotted on the line for the whole Sanctuary to see. Childish. Perfect. I'll leave it there a week.",
          },
          {
            tone: "noble",
            label: "Say she looks twenty years younger",
            prompt: "The aunties say you look twenty years younger since the festival.",
            reply:
              "“Twenty.” *She considers it over her cup.* “Mm. Only twenty? I'm two hundred and thirty, husband. I was hoping for at least a century.” *She leans against your shoulder.* “Still. Twenty years younger, and loud. I'll take it.”",
            thought: "Twenty years younger. Lies, but kind ones. I feel a hundred younger. I won't tell the aunties.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "The Apprentice Tastes First",
        scene:
          "*A week after the festival, at dawn, the Matron does something she has not done in two hundred years: she stays on her cushion while an apprentice tastes the springs.* *Through the screens you can hear the girl arguing with Elder Lu about the colour of the third spring.* *Xuan Ji's fingers are white round her teacup.* “Mm. She's wrong. It's a shade greener than that.”",
        options: [
          {
            tone: "noble",
            label: "Hold her sleeve until it's over",
            prompt: "Take a fold of her sleeve between your fingers and keep her on the cushion.",
            reply:
              "*She looks at your hand on her sleeve, and at you, and breathes out.* “Mm. Yes. Thank you.” *Outside, the girl corrects herself: a shade greener.* *Xuan Ji's whole face lights.* “There. She found it herself.” *She sips.* “That's so much better than if I'd told her.”",
            thought: "Two hundred years I thought the springs needed me. They needed someone. Now they have several. I'm going back to bed.",
          },
          {
            tone: "charm",
            label: "Wager a kiss on the girl",
            prompt: "A kiss says she corrects herself before Lu does.",
            reply:
              "*She takes the wager at once, being two hundred and thirty and no fool.* *The girl corrects herself.* *Xuan Ji pays without the least sign of reluctance, and then rather more than the wager.* “Mm. I lost on purpose,” *she says.* “The springs and I both did very well out of it.”",
            thought: "I lost a wager to keep my mouth shut. Best tea I've had in weeks.",
          },
          {
            tone: "villain",
            label: "Dare her to go and correct them",
            prompt: "Go and tell her. You know you want to.",
            reply:
              "*She half rises; then she sees your face, and sits back down very slowly.* “You're testing me.” *Her eyes narrow.* “Mm. Wicked young man.” *She sips, grim, until the girl outside finds the right shade on her own.* “I passed,” *she says.* “Now I'm going to sulk until lunch.”",
            thought: "He knew I'd want to and knew I mustn't. I'll have my revenge at the tea table. Slowly.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "Next Year's List",
        scene:
          "*Two weeks after the festival the list is back: a fresh sheet, even smaller characters, the Matron's brush moving fast.* *She doesn't hide it in her sleeve this time.* “Mm. Next year, young man: fireworks. The Jade Metropolis makes them in colours the Alliance thinks vulgar.” *She looks up.* “I've decided to have a festival every year until I'm four hundred. Then I'll decide whether to stop.”",
        options: [
          {
            tone: "intimate",
            label: "Promise to be at every one",
            prompt: "Every year. I'll be there for every one.",
            reply:
              "*She sets down the brush.* “Every one. That's a hundred and seventy festivals, young man.” *She reaches across the list and rests her palm on your cheek.* “I've buried everyone I ever planned a future with. You're the first I've dared to write into a list.”",
            thought: "A hundred and seventy festivals with his name on every one. I'm not afraid. That's the strange part.",
          },
          {
            tone: "charm",
            label: "Add an item of your own",
            prompt: "Take the brush and add a line: ‘Item seven, again.’",
            reply:
              "*She reads it upside down and laughs.* “You danced terribly this year.” *She takes the brush back and underlines it twice.* “Mm. So did I. We'll practise. Every evening, until next spring.” *A pause.* “That's a great many evenings. Good.”",
            thought: "Item seven, again. He wants to dance with me every year. I'll make sure he regrets nothing.",
          },
          {
            tone: "noble",
            label: "Tell her four hundred is too modest",
            prompt: "Four hundred? Far too modest, Ji. Plan for a thousand.",
            reply:
              "*She stops writing.* “A thousand.” *Her eyes narrow, very interested.* “Every spring-keeper of my line has died at four hundred. It was thought unseemly to want more.” *She dips the brush and crosses out ‘four hundred’.* “Mm. I've been unseemly for a whole season now. I find I've acquired the taste.”",
            thought: "A thousand years of festivals. He said it as if Heaven had no say. With him, perhaps it hasn't.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A letter folded round a dried lotus petal, in the Matron's unhurried hand:* “Young man. I've told Elder Lu about the festival and he has wept twice and drawn up a list of everything that can go wrong. Come and sit beside me while I tell the villages; I'd rather be laughed at in company.”",
        thought: "I've only ever asked anyone to stand beside me for bad news. Asking for good news feels very forward. Mm. I like forward.",
      },
      {
        stage: 0,
        text: "*A letter sealed with a smear of green wax and a thumbprint:* “Widow Fu asked me today whether it's true I'm planning something loud. I said yes. She dropped a whole tray of seedlings.”",
        thought: "The whole Sanctuary knows now. Good. I can't back out, and I don't want to.",
      },
      {
        stage: 1,
        text: "*A letter on bamboo paper, smelling faintly of mud:* “The villages have started bringing me their bitter water in jars, as if I could cure it by looking at it. I can't. Herbs can, young man: bring the hardy kind, and old boots.”",
        thought: "Old boots. He'll bring new ones and ruin them. I'll scold him, and enjoy it.",
      },
      {
        stage: 1,
        text: "*A letter tied with a strip of emerald silk:* “The aunties say the Sovereign poured two hundred cups at my court and never spilt one. I've let them believe it. You spilt three. I drank those.”",
        thought: "He spilt three. I counted, and drank them. That's a love letter, if he can read it.",
      },
      {
        stage: 2,
        text: "*A letter with a pressed herb leaf stuck to one corner:* “The herbs round the first bitter spring have taken, and Lu says the water tastes of medicine now instead of grief. The deep springs won't move for roots, though. They want something stronger to push against.”",
        thought: "Medicine, not grief. Lu said it like a physician. I heard it like a widow.",
      },
      {
        stage: 2,
        text: "*A letter in the Matron's hand, the brush pressed hard with laughter:* “Apothecary Pupil Tang has started selling mud from the herb rings as a beauty cure. I've decided not to know. Your boots are drying on my porch.”",
        thought: "Let the girl sell mud; the orphans eat on it. And his boots look very well on my porch.",
      },
      {
        stage: 3,
        text: "*A letter sealed in green wax, smelling of the deep spring:* “Three of the deep springs are running since the vein leaned on yours. Only one is left, the oldest, in Song Heng's grove. Mm. It will want patience, young man, and company.”",
        thought: "One spring left, and it's the one where I last heard Song Heng laugh. Of course it is.",
      },
      {
        stage: 3,
        text: "*A letter on bamboo paper, unhurried as ever:* “The groves hum differently since the two veins touched. Elder Lu says it's the arrays tuning themselves. I say it's gossip.”",
        thought: "Two veins gossiping under my pavilion. I'm not jealous of a mountain. Much.",
      },
      {
        stage: 4,
        text: "*A letter folded twice, the characters a little hurried:* “The last spring is sweet. I tasted it with the villages, as I promised, and Lu dropped his tally in the water. Now there's a festival to throw and I've forgotten how. Come for the eve, please; I'm fretting, and I never fret.”",
        thought: "Two hundred years of calm, and one festival undoes it. I need him here to make me sit down.",
      },
      {
        stage: 4,
        text: "*A letter tied with a thread of red silk:* “The aunties have sewn me something red for the festival. I told them I'm too old for red. They told me I'm too old to argue, and I'm afraid they have a point.”",
        thought: "Red. Song Heng always said green made me look sensible. I'm done looking sensible.",
      },
      {
        stage: 5,
        text: "*A letter wrapped round a sprig of bamboo, smelling of tea:* “A woman came all the way from the Jade Metropolis to ask when the next festival is. I told her next year, and every year after. Mm. I appear to have started a tradition, and it's terribly loud.”",
        thought: "I've kept old traditions all my life. Starting one is much louder. Much nicer.",
      },
      {
        stage: 5,
        text: "*A letter in the Matron's hand, a tea ring on the corner:* “The apprentices tasted the springs this morning without me. I stayed on my cushion and listened to them argue, and nobody needed me at all. Come and be idle with me, young man.”",
        thought: "The springs don't need me every morning now. He does. So do I. That's a better reason to get up.",
      },
    ],
    courtGreetings: [
      "*Two cups are poured at the Sunken Spring, and a village child is asleep against the Matron's knee, sticky with peach.* “Hush, husband. Widow Fu's grandson. He came to petition for a puppy and stayed for the tea.” *She pats the cushion.* “Sit. Quietly. Then kiss me quietly.”",
      "“Lord of the Emerald Springs.” *She says it with relish, pouring.* “The villages use the title now as if they'd invented it. Drink, husband. The springs taste better when you're here; I'm quite sure of it, and Lu can't prove otherwise.”",
      "*She is at the spring gate with her skirts knotted at the knee, testing the nearest spring with a cup.* “Mm.” *She hands it to you.* “Every spring I taste, I think of who kept it company with me. Then I come and find you.”",
      "*The petitioners on the pavilion steps rise and bow to you all together, and the Matron looks enormously pleased with herself.* “I've told them the lord of the springs hears petitions after tea.” *Mm.* “And after me. Tea first, husband. Then me. Then them.”",
      "“The aunties have a new name for me, husband.” *She pours.* “Not ‘the poor widow’. ‘That woman’. As in ‘Did you hear what that woman did now?’” *She looks delighted.* “Two hundred years to earn it. Sit, and help me keep it.”",
      "*She meets you halfway down the grove path, which she never used to do, and Song Heng's bamboo leans aside to let you both through.* “Mm. Even the arrays like you.” *She tucks her arm into yours.* “Come home, husband. The tea's steeping, and so am I.”",
    ],
  },
};
