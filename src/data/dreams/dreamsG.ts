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
        ask: "The deep springs need a stronger vein to push against. Raise Cloudpeak's Spirit Vein; the Spring Heart will lean on it.",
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

  // =============================================================================================
  // QUEEN LENG SHUANG: formal, spare, glacial; royal “We”, dropping to “I” when something gets through;
  // “That is all.”; “Kneel…” stopped short. Her tale ended by the hearth, warm hands, “I chose.”
  // Her dream: a hearth in every hold of Frostveil, so no one freezes alone as she once did.
  // =============================================================================================
  lengshuang: {
    title: "A Hearth in Every Hold",
    goal: "To light a hearth in every hold of Frostveil, so that no one in her kingdom ever again freezes alone, as she once did.",
    opening:
      "*Three nights after the rite, the Queen takes you up to the highest battlement of the Frozen Citadel with her hands bare, and points out across the glacier.* *Scattered over the white for a hundred li lie the highland holds: stone huts, and a thread of smoke from perhaps one in ten.* “Every winter We lose a hold or two. A family runs out of fuel in the ninth snowfall, and is found in spring.” *Her breath falls as crystals.* “For ten years I sat beside the one warm hearth in this citadel and told no one it was there.” *She turns her hand over in the starlight: warm, alive.* “No more. We will light a hearth in every hold of Frostveil. It will take years.” *A pause, and then the ‘I’:* “I would like you beside me for all of it. That is all.” *It is not all. Her fingers have found yours.*",
    steps: [
      {
        title: "Before the Silent Court",
        ask: "Stand at Our right hand when We tell the court where the starsteel tithe goes now. They will not argue with two of Us.",
        need: { kind: "court" },
        scene:
          "*The court of Frostveil assembles in perfect silence, as it has for ten years. The Queen sits the ice throne; you stand at its right hand, where no one has ever stood.* “The starsteel tithe,” *she says,* “goes to hearths. Not walls. Fuel for every hold, a brazier for every hearth, an array beneath this citadel to carry warmth along the glacier veins.” *The Minister of the Treasury, who has not spoken out of turn in a decade, does so now.* “Majesty, the star-beasts...” *Frost begins to creep from her boots. Then she glances at you, and it stops.* “The star-beasts kill a few of Our people each winter,” *she says.* “The cold kills more. I know. I have been cold.” *The ‘I’ drops into the throne room like a stone into a still lake.* *Snow Guard Captain Ruan, of the old highland clans, is the first to kneel. Then the treasury minister, slowly. Then all of them.* *Afterwards, in the warm room, she sits down very suddenly.* “I said ‘I’ before the court.” *She stares at her hands.* “They did not die of it. Neither did I.”",
      },
      {
        title: "Wood That Burns Long",
        ask: "Frostveil's pines are glass to the heart. The holds need timber from the south, the kind that burns through a night.",
        need: { kind: "materials", category: "Timber" },
        scene:
          "*The first timber wagons grind up the north pass in a blizzard, and the Queen rides out to meet them at the nearest hold, which no monarch of Frostveil has visited in living memory.* *The hold elder, a woman older than the citadel's oldest minister, does not know where to put herself. The Queen settles that by taking off her gauntlets and kneeling at the cold hearth.* “Show Us how,” *she says.* *The old woman, after a terrified pause, does.* *It takes the Queen of Frostveil four tries to light a fire. You do not help. She would never forgive you.* *On the fourth the kindling catches, and the hut fills with smoke and warmth, and three children who have been hiding behind a curtain creep out to hold their hands to it.* *Leng Shuang watches them with an expression you have seen only once before, by the hearth in the warm room, the morning after the rite.* “Ten years I have only ever made things colder,” *she says quietly on the ride home.* “That was the first fire I have lit in my life.” *A long silence.* “We shall need a great deal more wood.”",
      },
      {
        title: "Matched Strength",
        ask: "Lighting the hearth-array takes two cultivators of matched strength. Climb higher, Sovereign. We will not do it alone.",
        need: { kind: "realm" },
        scene:
          "*When word of your breakthrough reaches Frostveil, the Queen does not write. She is waiting on the ice terrace of the Frozen Citadel when you arrive, blade drawn.* “Prove it.” *The spar lasts until the terrace is cracked in nine places and you are both breathing hard and laughing, and only one of you will admit to laughing.* *Then she takes you down, deep beneath the throne room, to the array the masons have cut into the glacier's root: rings within rings of starsteel, cold and dark, running out through the ice toward the holds.* *She takes both your hands. It is the rite again, turned outward: her cold and your warmth circling between you, and then, as she lets go of something she has held for ten years, out into the rings.* *The starsteel glows a dull red. Somewhere above, water runs down the citadel walls for the first time in a century.* *She does not let go of your hands.* “It held,” *she says, very low.* “You are strong enough. We are.” *A breath.* “I wanted you to be.”",
      },
      {
        title: "Nine Hundred Braziers",
        ask: "Every hold needs a starsteel brazier to catch the warmth. Only a forge hotter than Ours can work that much starsteel.",
        need: { kind: "building", id: "artifact_forge" },
        scene:
          "*The braziers come north from Cloudpeak's forge on sledges: nine hundred of them, squat and black and gleaming, each stamped not with the Frost Crown but with the name of the hold it is meant for.* “Our crest would frighten them,” *the Queen says, when Glacier Quartermaster Han asks why.* “Their own name will not.” *She inspects every one. It takes four days. She finds a single flaw in all nine hundred, a hairline crack in the bowl meant for the hold of Three Wolves, and sends it back with a note to your forge that makes the smith go pale and then, oddly, frame it.* *On the fifth day Snow Guard sledges carry them out across the glacier in long lines, and the Queen watches from the battlement until the last line is a smudge on the white.* “I used to watch from here for star-beasts,” *she says.* *Then, without looking at you, she leans her shoulder into yours in full view of the battlement guard.* “This is better. That is all.”",
      },
      {
        title: "Petitioners From the Holds",
        ask: "The holds are sending petitioners to the citadel for the first time in Our reign. Be at Our side when We receive them.",
        need: { kind: "court" },
        scene:
          "*For the first time in her reign, the petitioners who climb to the Frozen Citadel are not nobles. They are hold elders in patched furs, forty of them, with snow on their boots and their hats in their hands, and they have not come to complain.* *The old woman from the first hold speaks for them. She has brought a gift wrapped in sackcloth: a pair of mittens, grey wool, a little lopsided, knitted by the children of nine hundred holds, one row each.* “For the Queen's hands,” *she says.* “We heard they were cold once.” *The court does not breathe. The Queen looks at the mittens for a very long time. Then she takes off her starsteel gauntlets, both of them, sets them on the arm of the ice throne, and puts on the mittens before her whole court.* “Thank them,” *she says, and her voice is not steady.* “Thank every one of them. That is...” *She stops. She does not say ‘all’.* *Later the elders ask whether the Queen will come out to the holds on the longest night, when every hearth will be lit at once. She looks at you. You nod.* “We will come,” *she says.* “We both will.”",
      },
    ],
    celebration: {
      title: "The Longest Night of Frostveil",
      scene:
        "*On the longest night of the year all of Frostveil waits in the dark.* *The Queen stands on the frozen lake below the citadel, where the stars once wrote her wedding to another man, in white and silver and a pair of lopsided grey mittens. The Snow Guard ring the ice with unlit torches. The star-readers, recalled from the outer passes for one night, stand with their charts rolled under their arms and nothing to read.* *At midnight she pulls off one mitten, kneels and lays her bare palm on the ice, and you lay yours beside it.* *The array beneath the citadel wakes. Warmth runs out along the glacier veins in long red threads, and one by one, then ten by ten, then all at once, nine hundred hearths kindle across the white, until the whole glacier is scattered with light like a second sky laid on the ground.* *The eldest star-reader drops his charts in the snow.* “Majesty,” *he says,* “there are more stars below than above.” *Captain Ruan is weeping openly at his post, and nobody will ever mention it.* *Then the Queen of Frostveil does what no monarch of the domain has done in three hundred years: she rides out into the holds on the longest night, sits on a stool at a hold fire, and eats mutton stew from a wooden bowl with her mittens on, while three children argue over who gets to sit next to her.* *On the ride back, under both skies, she laughs aloud, once, for no reason at all.* “Everyone said I would melt,” *she says.* “I did not melt.” *She looks back at the glittering glacier.* “I lit it.”",
      glyph: "爐",
      boon: "qi",
      boonLabel: "The hearth-array beneath the glacier",
      painting:
        "Queen Leng Shuang in white and silver and lopsided grey wool mittens, kneeling beside the Sovereign on a frozen lake at midnight with their bare palms on the ice, as hundreds of hearth-fires kindle across the dark glacier beyond like a second starry sky.",
    },
    beats: [
      {
        stage: 0,
        title: "The Map of Holds",
        scene:
          "*In the warm room behind the throne the Queen has spread a map of the glacier across the furs, and is marking holds with a fine brush: nine hundred and four of them by her count, each a dot of ink.* *Some dots she rings in red.* “The ones We lost,” *she says, without looking up.* “I know every name.”",
        options: [
          {
            tone: "noble",
            label: "Kneel and help her mark them",
            prompt: "Kneel beside her and take up a second brush. Read me the names; I'll mark them.",
            reply:
              "*She reads; you mark. It takes until the fire burns low, and she does not once say ‘We’.* *At the end she sits back on her heels and looks at the map, dense with ink.* “Nine hundred and four,” *she says.* “It is not so many, with two.”",
            thought: "He knelt on my furs and marked my holds as if they were his. They will be. Ours.",
          },
          {
            tone: "charm",
            label: "Ask which hold she'd visit first",
            prompt: "If you could ride to one of them tomorrow, which would it be?",
            reply:
              "*She considers it with great seriousness, then touches a dot far out on the glacier near the north pass.* “Three Wolves. Their hold elder once sent Us a complaint about the tithe, in verse.” *A pause.* “It was very bad verse. We have kept it ten years.”",
            thought: "He asked which hold I would visit, as though I could simply go. I can. I keep forgetting that I can.",
          },
          {
            tone: "villain",
            label: "Point out what warmth will buy her",
            prompt: "Warm holds don't rebel, Shuang. This will bind the highland clans to the crown for a century.",
            reply:
              "*She looks at you a long moment.* “Yes.” *She dips the brush.* “We had thought of that. It is not why We are doing it.” *Another dot.* “But We are not so warm that We cannot see it. That is all.”",
            thought: "He sees the policy inside the kindness. So do I. I am glad one of us said it aloud.",
          },
        ],
      },
      {
        stage: 1,
        title: "A Page of Crossed-Out Words",
        scene:
          "*In her study you find the Queen bent over a proclamation for the holds. Every ‘We’ in it has been crossed out and replaced with ‘I’; then half of those have been crossed out again.* *The page looks like a battlefield.* “Do not laugh,” *she says, without turning.* “I am being very brave.”",
        options: [
          {
            tone: "noble",
            label: "Tell her both words are hers",
            prompt: "Write whichever is true. Both of them are you.",
            reply:
              "*She sits back.* “Both.” *She looks at the page a long while, then takes a fresh sheet and writes it through once, cleanly: ‘We’ for the crown's decrees, and ‘I’ only once, at the very end: ‘I will come to you.’* “There,” *she says.* “That is the truth.”",
            thought: "We for the crown, I for the promise. He made it simple. He makes everything simple, and it never is.",
          },
          {
            tone: "charm",
            label: "Offer to cross out a few",
            prompt: "Give it here. I'm an expert at crossing out your ‘We’. I've been doing it for months.",
            reply:
              "*Frost blooms on the inkstone.* “You have been doing nothing of the sort.” *A pause.* “...You have.” *She hands you the brush with enormous dignity.* “Carry on, then. You are evidently skilled.”",
            thought: "He has been crossing out my ‘We’ for months, one smile at a time. I am the last to know. Typical.",
          },
          {
            tone: "intimate",
            label: "Kiss the ink off her fingers",
            prompt: "Take her hand, black with ink to the knuckle, and kiss the ink away.",
            reply:
              "*She goes very still.* “That is ink, Sovereign.” *You agree that it is.* *A long silence.* “...There is more on the other hand,” *she says, holding it out, and does not look at you, and her ears are pink.*",
            thought: "Ink on his lips now. The proclamation can wait. The whole kingdom can wait.",
          },
        ],
      },
      {
        stage: 2,
        title: "Smoke in Her Hair",
        scene:
          "*Back from the first hold, the Queen has refused to let her maids wash her hair.* *She sits by the hearth with it loose about her shoulders, and every so often lifts a strand and breathes in.* “Woodsmoke,” *she says, as if reporting on the border.* “From a hold fire. One that I lit.”",
        options: [
          {
            tone: "intimate",
            label: "Breathe it in with her",
            prompt: "Bury your face in her hair and breathe it in.",
            reply:
              "*She leans back into you at once, as though she has been waiting.* “It smells of the hold,” *she murmurs.* “Of the children. Of three failed tries.” *Her bare hand finds yours.* “I want to smell like this every winter of my life.”",
            thought: "Smoke, and him. The two warmest things in Frostveil. I shall never wash my hair again. The maids will resign.",
          },
          {
            tone: "charm",
            label: "Remind her it took four tries",
            prompt: "It took you four tries, you know.",
            reply:
              "*Frost spreads across the hearthstone.* “It took Us three.” *You hold up four fingers.* *A very long silence.* “The first was a rehearsal,” *she says icily, and then the corner of her mouth goes, and goes further, and she has to look into the fire.*",
            thought: "Four. He counted. Of course he counted. I nearly laughed in front of the hearth guard.",
          },
          {
            tone: "noble",
            label: "Ask what the hold elder told her",
            prompt: "What did the old woman say to you at the end, when I was outside with the horses?",
            reply:
              "*She is quiet.* “She said her mother told her the queen in the citadel was made of ice and had no hands.” *She turns her bare hands in the firelight.* “I told her that was nearly true, for ten years.” *A pause.* “She gave Us bread.”",
            thought: "Ice with no hands. That is what my people were told of me. Next winter they will be told something else.",
          },
        ],
      },
      {
        stage: 2,
        title: "Not in This Blizzard",
        scene:
          "*A blizzard has shut the north pass, and the Queen is in the courtyard in full furs, ordering the timber sledges loaded anyway.* “Three Wolves has two days' fuel. We will take it Ourselves.” *Frost cracks under her boots when she sees your face.* “Do not tell Us to wait, Sovereign. We have waited ten years.”",
        options: [
          {
            tone: "noble",
            label: "Call it foolish, and go with her",
            prompt: "It's foolish, and you know it. So I'm coming with you.",
            reply:
              "*She stares at you, and the frost stops spreading.* “You think it foolish.” *You tell her yes.* *A long pause.* “...And you are coming anyway.” *She turns to the sledges.* “Then We are two fools. That is acceptable. Ride on the left.” *She has put herself on the windward side, and does not mention it.*",
            thought: "He called me foolish to my face and came anyway. That is what an equal does. I had forgotten I had one.",
          },
          {
            tone: "villain",
            label: "Order the Snow Guard to stand down",
            prompt: "Captain Ruan. The sledges stay until the storm breaks. Your Queen may be angry with me.",
            reply:
              "*The courtyard goes silent. Frost races across the flagstones to your boots and stops there.* “You give orders in Our citadel.” *Captain Ruan, very wisely, does nothing at all.* *The Queen stares at you through the snow for a long, terrible moment.* “...The storm breaks tomorrow,” *she says at last.* “We ride at dawn.” *Then, low:* “I shall be cold to you for one hour. Then I shall forgive you. Do not do it again.”",
            thought: "He countermanded me before the Snow Guard, and he was right, and I hate it. One hour of cold. Perhaps half.",
          },
          {
            tone: "charm",
            label: "Point out she'd make a poor statue",
            prompt: "The holds are getting a hearth this winter. They'd like a queen to go with it, not a statue in the pass.",
            reply:
              "*She opens her mouth to freeze you, and closes it.* *Snow settles on her lashes.* “...A statue,” *she repeats.* “Of ice. In a pass.” *She lets out a breath that is very nearly a laugh.* “The bards would adore it.” *To the Snow Guard:* “First light. Not before.” *Then, to you alone:* “Come and keep me from going before first light.”",
            thought: "He made me laugh in a blizzard I meant to ride into. I am glad I am not riding, which is infuriating.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "Still Ours",
        scene:
          "*Since the array woke, water runs down the citadel walls and every hall is warm enough to go without furs.* *The Queen has brought you to the hidden warm room anyway, and stands at its hearth unlacing her silver mantle with slow fingers.* “It is no longer the only warm room in the citadel,” *she says.* “It is still the only one that is ours.”",
        options: [
          {
            tone: "intimate",
            label: "Lock the door behind you",
            prompt: "Close the door and turn the lock, very deliberately.",
            reply:
              "*She hears the lock turn and does not look round.* “Good.” *The mantle falls.* “The whole citadel is warm now, husband.” *She turns, bare-shouldered in the firelight.* “I find I want the heat in here to be... excessive.” *The frost on the window, out of habit, tries to form, and gives up.*",
            thought: "The whole kingdom has warmth now. This room has more. That is a queen's prerogative.",
          },
          {
            tone: "charm",
            label: "Suggest giving it to the court",
            prompt: "Now the whole citadel's warm, we could give this room to the court.",
            reply:
              "*She turns very slowly.* “Give Our room. To the court.” *The temperature drops a full degree, which in this room is remarkable.* “You are teasing Us.” *You are.* *She crosses to you and seizes your collar.* “Then you will be punished in it. At length.”",
            thought: "Give it to the court. I nearly froze him where he stood. Then I did something far worse to him. He deserved both.",
          },
          {
            tone: "noble",
            label: "Ask what it was like here alone",
            prompt: "Tell me what it was like here, the years you came alone.",
            reply:
              "*She sits on the furs and is silent so long you think she will not answer.* “I came to feel my fingers,” *she says at last.* “Once a month. For an hour. Then I put the gauntlets back on and went out and was cold.” *She draws you down beside her.* “Stay longer than an hour, husband. Stay until I forget how long an hour was.”",
            thought: "He asked about the lonely years. No one ever has. I told him, and it did not hurt. Only the remembering did, and then he was there.",
          },
        ],
      },
      {
        stage: 4,
        title: "Counting Smoke",
        scene:
          "*Every dawn now the Queen climbs to the highest battlement before her court rises and counts the threads of smoke on the glacier.* *You find her there with frost on her lashes and her lips moving.* “Four hundred and twelve on the western glacier,” *she says.* “Do not interrupt; I shall have to start again.”",
        options: [
          {
            tone: "noble",
            label: "Count the eastern holds for her",
            prompt: "Stand beside her and count the eastern glacier, in silence.",
            reply:
              "*At the end you give her your number. She adds it to hers twice, to be sure.* “Six hundred and three.” *She stands very still.* “Six hundred and three families are warm this morning.” *Her gauntleted hand finds yours on the battlement.* “I used to count star-beasts from here.”",
            thought: "Six hundred and three. He counted without being asked and did not get it wrong. Few things are so romantic.",
          },
          {
            tone: "charm",
            label: "Interrupt her, on purpose",
            prompt: "Kiss her cheek at three hundred and something.",
            reply:
              "*She stops dead.* “Three hundred and...” *She turns her head and regards you with glacial reproach.* “I shall have to start again.” *She does. You let her reach four hundred, and do it again.* *She starts a third time, and does not tell you to stop.*",
            thought: "I have never counted so badly in my life. I did not reach the end once. I may come up again tomorrow.",
          },
          {
            tone: "villain",
            label: "Ask about the holds with no smoke",
            prompt: "And the holds with no smoke: cold, or saving fuel, or hiding something from the crown?",
            reply:
              "*Her eyes sharpen.* “Cold, some. Saving, most.” *She points.* “Black Ridge has smoked every dawn this month but the days the tithe-collectors called.” *A thin, satisfied smile.* “We have always suspected. Now We can see it from the battlement. Warmth is very informative.”",
            thought: "He sees the dark ones. I see them too. We will warm them, and watch them, both.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Under Both Skies",
        scene:
          "*In the small hours after the longest night, the Queen cannot sleep.* *You find her out on the frozen lake in her furs and mittens, alone, looking from the glacier's scattered hearth-lights to the broken stars overhead and back again.* “I keep checking that they are still lit,” *she says.* “They are. Every time.”",
        options: [
          {
            tone: "intimate",
            label: "Wrap her inside your cloak",
            prompt: "Open your cloak and draw her inside it, her back to your chest.",
            reply:
              "*She leans into you without a word, and you stand like that a long time, between two skies.* “Ten years I stood on this lake alone,” *she murmurs.* “The ninth snowfall. The stones. The swordsman.” *Her mittened hands cover yours.* “It is a different lake now.”",
            thought: "Two skies and his heartbeat at my back. If the stars want to write something, let them write that.",
          },
          {
            tone: "charm",
            label: "Ask if she's counting again",
            prompt: "Counting again?",
            reply:
              "*A pause.* “Eight hundred and ninety-one,” *she says, with dignity.* “Thirteen are behind the ridge. I have assumed them.” *She turns her head.* “Do not smile. A queen must know her kingdom.” *She is smiling.*",
            thought: "He caught me counting. I counted to the end this time. He let me.",
          },
          {
            tone: "noble",
            label: "Tell her she did this",
            prompt: "You did this, Shuang. The kingdom will remember it.",
            reply:
              "*She is silent.* “We did it,” *she corrects, very quietly.* “Two of matched strength. The rite says so.” *She looks back at the lights.* “But I will let the kingdom remember it as mine. You may remember it as ours.”",
            thought: "He gave me the credit. I gave half of it back. That is the first treaty I have ever enjoyed negotiating.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        wed: true,
        title: "Mittens",
        scene:
          "*Three nights after the longest night, you come into the warm room to find the Queen of Frostveil on the furs in a white silk under-robe, reading a hold elder's letter, and wearing the lopsided grey mittens.* *She does not look up.* “They are warm,” *she says, daring you to comment.*",
        options: [
          {
            tone: "charm",
            label: "Say nothing, loudly",
            prompt: "Say nothing at all, very loudly, with your face.",
            reply:
              "*She lowers the letter.* “You are laughing at Our mittens.” *You deny it.* *She studies you, then holds out a mittened hand, regal as a sceptre.* “Then you will take them off Us. One at a time. With respect.” *You do. It takes much longer than mittens should.*",
            thought: "He laughed at my mittens. Then he took them off as though they were a crown. The court must never know either thing.",
          },
          {
            tone: "intimate",
            label: "Kiss her wrist above the wool",
            prompt: "Take her mittened hand and kiss the bare wrist above the wool.",
            reply:
              "*Her breath stops.* “Husband.” *The letter slides off her knee, forgotten.* “Ten years no one touched my wrists without starsteel between.” *She draws you down onto the furs by your collar, one mitten on, one off.* “Do not stop at the wrist.”",
            thought: "One mitten on, one off, and a letter from Three Wolves lost somewhere under the furs. I will answer it tomorrow. Perhaps the day after.",
          },
          {
            tone: "noble",
            label: "Ask what the letter says",
            prompt: "What does the hold say?",
            reply:
              "*She hands it to you.* *In a careful, labouring hand: ‘Majesty. Our hearth has not gone out once. My grandson asks if the Queen is warm too.’* *She takes it back and folds it.* “I am going to write back,” *she says.* “I am going to say yes.” *She leans against your shoulder, mittens and all.* “It has taken Us nine drafts so far.”",
            thought: "Yes, I am warm. One word. Ten drafts, I expect. He will sit with me through all of them.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        title: "A Petitioner of Six",
        scene:
          "*A week after the longest night, a child from one of the holds walks into the throne room in the middle of the tariff hearing, having apparently followed the timber sledges all the way to the citadel.* *The court freezes in horror.* *The Queen looks down at the small figure in patched furs, and then at you.*",
        options: [
          {
            tone: "noble",
            label: "Let the child come up",
            prompt: "Let her come up. She's walked a long way.",
            reply:
              "*The Queen holds out a bare hand. The child climbs the throne steps and takes it, and announces that her grandmother says the Queen has warm hands now and she wanted to check.* *She checks. They are.* *Leng Shuang lets her sit on the step by the throne for the rest of the hearing, and the tariff minister, for the first time in ten years, keeps it short.*",
            thought: "She checked my hands. I passed. It is the only verdict I have ever been nervous of.",
          },
          {
            tone: "charm",
            label: "Call her as a petitioner",
            prompt: "We should hear from the holds on the timber tariff, Majesty. A petitioner.",
            reply:
              "*The court gasps. The Queen does not.* “Approach,” *she says gravely.* *The child gives her opinion on the timber tariff, which is that it should be free, because wood is for being warm.* “So ruled,” *says the Queen of Frostveil, to the tariff minister's despair, and something in her face is very nearly a laugh.*",
            thought: "The timber tariff, abolished by a child of six and her Queen. The treasury will weep. I will not.",
          },
          {
            tone: "villain",
            label: "Warn her the court is watching",
            prompt: "Careful. The whole court is watching to see whether the Snow Queen has gone soft.",
            reply:
              "*She knows.* *She looks at the court, one face at a time, until every one of them is studying the floor.* *Then she lifts the child onto the arm of the ice throne.* “We have not gone soft,” *she tells the room.* “We have gone warm. Learn the difference, or count snowflakes in the outer passes until you do.”",
            thought: "Soft. Let them think it, and see how long they keep their seats. Warm is not soft. He knows. Now they do.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "No Longer Counting Decades",
        scene:
          "*Two weeks after the longest night, the Queen's physicians come before the court to report on her meridians, as they have every season for ten years with long faces.* *This time they are smiling.* *Afterwards she finds you on the battlement.* “They used to give Us decades,” *she says.* “Now they cannot tell Us when. I have never not known before.”",
        options: [
          {
            tone: "intimate",
            label: "Promise to spend them all with her",
            prompt: "Then we'll spend all of them. However many there are.",
            reply:
              "*She looks out over the glacier for a long time.* “For ten years I counted what I had left.” *Her bare fingers lace through yours on the frozen stone.* “Now I count holds, and smoke, and how long you stay.” *A pause.* “That last number is too small. Mend it.”",
            thought: "No end to count down to. Only him, and the kingdom, and the warmth. I am almost afraid of so much time. Almost.",
          },
          {
            tone: "noble",
            label: "Ask what she'll do with the time",
            prompt: "What will you do, with that much time?",
            reply:
              "*She thinks about it as she thinks about everything: gravely, completely.* “The array could reach the outer passes. The star-readers' outposts. The tomb country in the far north, where no one has lit a fire in a thousand years.” *She looks at you.* “An empire of cold to warm. It will take the rest of my life.” *A pause.* “Good.”",
            thought: "The rest of my life. I used to say it like a sentence. Now it sounds like a plan.",
          },
          {
            tone: "charm",
            label: "Point out she's stuck with you",
            prompt: "That means you'll be putting up with me for centuries.",
            reply:
              "*She gives you a long, cold look.* “Centuries.” *She weighs it as though it were a border dispute.* “That is a very long time to endure an impertinent man.” *Her mouth moves.* “We accept the terms. That is all.” *It is not all. She kisses you on the battlement in front of the dawn guard.*",
            thought: "Centuries of him. I accepted at once. I should have negotiated. I did not want to.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A letter sealed in frost-blue wax, in a stiff and perfect court hand:* “We have drafted the proclamation of the hearths eleven times. The court will hear it at the next audience. Stand at Our right hand. That is all.”",
        thought: "Eleven drafts. Fewer than thirty-one. I am improving.",
      },
      {
        stage: 0,
        text: "*A letter sealed in frost-blue wax, carried by a Snow Guard rider who will not say how hard he rode:* “Captain Ruan asked which hold will have the first fire. We told him his own. He has not stopped standing very straight.”",
        thought: "Ruan's family lost a grandmother to the ninth snowfall when he was a boy. I read the records. He does not know I know.",
      },
      {
        stage: 1,
        text: "*A letter sealed in frost-blue wax:* “The court has survived the word ‘I’, and two ministers have taken to using it themselves, badly. Frostveil's pines are glass to the heart, Sovereign; the holds need southern timber, the kind that burns through a night.”",
        thought: "Ministers saying ‘I’. It is like watching oxen learn to dance. I enjoy it more than I should.",
      },
      {
        stage: 1,
        text: "*A letter sealed in frost-blue wax, a single line beneath the seal:* “Glacier Quartermaster Han calculates that a hold burns four cords a winter. We have asked him to calculate again, with more.”",
        thought: "Han counts cold the way a miser counts coins. I want him to count warmth like a fool.",
      },
      {
        stage: 2,
        text: "*A letter sealed in frost-blue wax, smelling faintly of woodsmoke:* “Two hundred holds have fuel; the rest must wait for the array, and the array must wait for you. It needs two of matched strength, and We will not light it with anyone else.”",
        thought: "Matched strength. Not a stronger man, not a weaker one. Only him.",
      },
      {
        stage: 2,
        text: "*A letter sealed in frost-blue wax:* “The hold elder sent Us a bundle of kindling with a note: ‘For practice.’ We are told this is a joke. We have kept the kindling.”",
        thought: "My people are making jokes about their queen. For ten years they would not say my name aloud.",
      },
      {
        stage: 3,
        text: "*A letter sealed in frost-blue wax, the paper damp at one corner:* “Water runs on the citadel walls; the ministers call it an omen, and We call it plumbing. The holds need nine hundred starsteel braziers to catch the warmth, and only your forge burns hot enough to make them.”",
        thought: "I wrote ‘plumbing’ in a royal letter. He will laugh. I wanted him to laugh.",
      },
      {
        stage: 3,
        text: "*A letter sealed in frost-blue wax:* “I sleep with the window open now. Do not tell the court.”",
        thought: "The window open, snow drifting in, and I am not cold. I lie awake enjoying it.",
      },
      {
        stage: 4,
        text: "*A letter sealed in frost-blue wax, in a hand less perfect than usual:* “The braziers are lit, and the holds are sending petitioners to the citadel: not to complain, Captain Ruan says. We do not know what else petitioners do. Come and find out with Us.”",
        thought: "Petitioners who do not complain. I do not know how to receive gratitude. He does. He always has.",
      },
      {
        stage: 4,
        text: "*A letter sealed in frost-blue wax:* “Four hundred and twelve threads of smoke on the western glacier at dawn. I counted twice.”",
        thought: "Tomorrow there will be more. I have started looking forward to dawn.",
      },
      {
        stage: 5,
        text: "*A letter sealed in frost-blue wax, a tuft of grey wool caught under the seal:* “The holds have asked that the longest night be kept as a feast every year. We have decreed it. We did not decree that We should look forward to it.”",
        thought: "A feast, every year. I decreed it in my coldest voice so that no one would see how much I want it.",
      },
      {
        stage: 5,
        text: "*A letter sealed in frost-blue wax:* “The physicians report that Our meridians are those of a woman who will live a very long time. I have decided to spend it. Come soon.”",
        thought: "I used to count the decades left. Now I don't count at all. It is the strangest freedom.",
      },
    ],
    courtGreetings: [
      "*Smoke rises from every chimney of the citadel as you cross the glacier, and the Queen is waiting at the gate with her gauntlets tucked into her belt.* “Husband. Our chimneys are smoking. The ministers find it unseemly.” *Her bare fingers lace through yours.* “I have stopped caring what is seemly. That is all.”",
      "“Kneel…” *She stops, as always, and the court waits.* “...beside Us. At the hearth. The petitions can be heard from there.” *She does not let go of your hand while she hears them.*",
      "*The throne room is full of hold elders in patched furs, and the Queen is hearing every one of them.* *She sees you, and her voice warms a single degree.* “Lord of the Frost Crown. Sit at Our right hand. These people have walked three days. We will hear them first, and you last, and longest.”",
      "*A hold child is sitting on the steps of the ice throne eating a honey cake, and no one in the court has dared remove her.* “She was cold,” *the Queen says, without apology.* “Come here, husband. We are warm enough for three.”",
      "*She meets you in the snow garden by the three unmarked stones, and does not mention them.* “I come here less,” *she says.* “There is more to do in the living parts of the kingdom.” *She takes your arm.* “Most of it involves you.”",
      "“Ten years no one touched Our hands.” *She holds them out, bare, before the whole Snow Guard.* “Now you have warmed them in front of the court so often that the ministers have stopped fainting. It is a great loss to Us.” *A pause.* “Do it again.”",
    ],
  },
};
