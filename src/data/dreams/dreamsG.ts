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
          "*The headmen of three villages climb to the Sunken Spring Pavilion expecting a petition hearing, and find two hundred cups set out on the floor and the Sovereign at the Matron's side with the kettle.* *By custom no one speaks before tea, so you pour, cup after cup, while Xuan Ji watches with deep enjoyment and does not lift a finger.* “Drink,” *she tells them, when the last cup is full.* “Then listen. The last bitter springs will be sweet before the bamboo flowers again, and when the last one turns we are going to have a festival so loud the Alliance hears it in their beds.” *Silence. Then Widow Fu, at the back, sets down her cup.* “My orchids will grow round the bitter mouths. They'll drink anything.” *Elder Lu hangs a second tally post beside the first, this one for the festival.* *When they have gone, Xuan Ji leans against your shoulder.* “Mm. Two hundred cups, young man, and not one of them poured by me.” *She closes her eyes.* “I could get used to it.”",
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
          "*On the festival eve the Sanctuary is unrecognisable. Paper lanterns hang from every third bamboo; the village aunties have taken over the pavilion kitchens; somebody's drum is being tested, badly, in the grove.* *And the Matron, who has never hurried a sentence in two hundred years, is hurrying.* “The lanterns on the east path are crooked. Lu hasn't brought the tally down. There aren't enough cups, young man, there are never enough cups.” *You take the lantern out of her hands, sit her on the spring-gate step, pour her tea and wait.* *She drinks. She breathes. She laughs at herself into her sleeve.* “Mm. Look at me. Fretting like a bride.” *Elder Lu comes down the path with the tally post on his shoulder. Every notch is green.* *He sets it beside the gate without a word, bows to her and to you, and goes away wiping his eyes.* *Xuan Ji lets the silence steep, as she would tea.* “Hang the last lantern with me,” *she says at last.* “Over the gate. I want to be able to say we did it together.”",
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
              "*She lets the quiet go on, unhurried as the spirit springs afterwards, her fingers resting on your collar.* “That,” *she says,* “is cheating.” *She lifts the cup without looking at it.* “The tea's gone cold. Pour another. Do it the same way.”",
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
              "*She lets you, watching your face rather than her hands.* “Two hundred years I've washed other people's wounds,” *she murmurs.* “Mm. I'd forgotten it could be done the other way round.” *When you finish she does not take them back.*",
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
              "“Next year.” *She lifts a corner of the cloth to look at you.* “You think there'll be a next year.” *Steam drifts up between you from the cup she has forgotten.* “Mm. There will be, won't there.” *She lets the cloth fall.* “Five hundred, then. I'll train.”",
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
    homeNotes: [
      {
        stage: 0,
        text: "*A note tucked under your teacup, in the Matron's unhurried hand:* “I've written to Lu about the festival, young man, and he's written back eleven reasons it can't be done. I'd like to tell the villages myself, at the Sunken Spring, with you beside me. Pack something you don't mind getting muddy.”",
        thought: "I could tell them by letter. But a widow who sends her good news on paper isn't living loudly. She's hiding behind it.",
      },
      {
        stage: 1,
        text: "*A note left on your herb terrace, weighted with a trowel:* “Lu writes that the villages bring him their bitter water in jars, as if he could cure it by looking; herbs can. Mm. I've marked the hardiest rows on your terraces, husband, and if you ask nicely I won't dig them up myself.”",
        thought: "His herb terrace is beautifully kept. It would be a shame to ruin it. I'm going to anyway, and he's going to help.",
      },
      {
        stage: 2,
        text: "*A note folded into your robe, smelling of mud and tea:* “The herb rings have taken, Lu writes, and the shallow springs taste of medicine instead of grief. The deep ones want something stronger to push against. Your Spirit Vein hums under my feet every night here; raise it, and my springs will lean on it from all this way off.”",
        thought: "I lie awake listening to his mountain breathe. It's a deep, steady sound. My springs would like it. So do I.",
      },
      {
        stage: 3,
        text: "*A note under your teacup, the brush as unhurried as ever:* “Three deep springs are running, Lu says, and only the oldest is left, in Song Heng's grove. It won't answer to herbs or veins, only to patience and company. I'd like to go down and sit beside it for nine days, and I'd like you to come and be bored with me.”",
        thought: "That grove. Of course it's that grove. I can go back to it now, if he walks in beside me.",
      },
      {
        stage: 4,
        text: "*A note pinned to your door with a thread of red silk:* “The aunties write that my festival dress is sewn, and it's red, and I'm not permitted to argue. The festival eve is coming, husband. Tell your elders you'll be away, and tell them it's my fault; I'd like the credit.”",
        thought: "Red, at my age, in front of every village. I tried it on in his mirror to be sure. I'm sure.",
      },
      {
        stage: 5,
        text: "*A note left beside two cups, one already poured:* “Lu writes that the apprentices taste the springs every morning now, and argue, and nobody needs me. A woman came all the way from the Jade Metropolis to ask when the next festival is. Mm. Next year, husband, and drink your tea before it steeps too long.”",
        thought: "The springs don't need me. He does, every morning, before his tea goes bitter. That's a much better reason to get up.",
      },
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
          "*This winter, the petitioners who climb to the Frozen Citadel are not nobles. They are hold elders in patched furs, forty of them, with snow on their boots and their hats in their hands, and they have not come to complain.* *The old woman from the first hold speaks for them. She has brought a gift wrapped in sackcloth: a pair of mittens, grey wool, a little lopsided, knitted by the children of nine hundred holds, one row each.* “For the Queen's hands,” *she says.* “We heard they were cold once.” *The court does not breathe. The Queen looks at the mittens for a very long time. Then she takes off her starsteel gauntlets, both of them, sets them on the arm of the ice throne, and puts on the mittens before her whole court.* “Thank them,” *she says, and her voice is not steady.* “Thank every one of them. That is...” *She stops. She does not say ‘all’.* *Later the elders ask whether the Queen will come out to the holds on the longest night, when every hearth will be lit at once. She looks at you. You nod.* “We will come,” *she says.* “We both will.”",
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
              "*She regards you from the height of the Frost Throne.* “Yes.” *She dips the brush.* “We had thought of that. It is not why We are doing it.” *Another dot.* “But We are not so warm that We cannot see it. That is all.”",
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
              "*Frost creeps across the desk from under her other palm, and stops.* “That is ink, Sovereign.” *You agree that it is.* *A long silence.* “...There is more on the other hand,” *she says, holding it out, and does not look at you, and her ears are pink.*",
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
              "*She stares at you, and the frost stops spreading.* “You think it foolish.” *You tell her yes.* *A single snowflake forms in the air between you, and falls.* “...And you are coming anyway.” *She turns to the sledges.* “Then We are two fools. That is acceptable. Ride on the left.” *She has put herself on the windward side, and does not mention it.*",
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
              "*She leans into you without a word, and you stand like that until the frost has silvered both your sleeves, between two skies.* “Ten years I stood on this lake alone,” *she murmurs.* “The ninth snowfall. The stones. The swordsman.” *Her mittened hands cover yours.* “It is a different lake now.”",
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
              "*The Queen holds out a bare hand. The child climbs the throne steps and takes it, and announces that her grandmother says the Queen has warm hands now and she wanted to check.* *She checks. They are.* *Leng Shuang lets her sit on the step by the throne for the rest of the hearing, and the tariff minister, to the astonishment of the court, keeps it short.*",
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
              "*She looks out over the glacier, counting smoke-threads under her breath.* “For ten years I counted what I had left.” *Her bare fingers lace through yours on the frozen stone.* “Now I count holds, and smoke, and how long you stay.” *A pause.* “That last number is too small. Mend it.”",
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
        text: "*Frost-blue wax, the Frostveil seal, and a stiff, perfect court hand:* “We have drafted the proclamation of the hearths eleven times. The court will hear it at the next audience. Stand at Our right hand. That is all.”",
        thought: "Eleven drafts. Fewer than thirty-one. I am improving.",
      },
      {
        stage: 0,
        text: "*A Snow Guard rider brings this one, and will not say how hard he rode:* “Captain Ruan asked which hold will have the first fire. We told him his own. He has not stopped standing very straight.”",
        thought: "Ruan's family lost a grandmother to the ninth snowfall when he was a boy. I read the records. He does not know I know.",
      },
      {
        stage: 1,
        text: "*Folded in three, the Frostveil way, so the seal sits over the heart of the page:* “The court has survived the word ‘I’, and two ministers have taken to using it themselves, badly. Frostveil's pines are glass to the heart, Sovereign; the holds need southern timber, the kind that burns through a night.”",
        thought: "Ministers saying ‘I’. It is like watching oxen learn to dance. I enjoy it more than I should.",
      },
      {
        stage: 1,
        text: "*A single line beneath the blue seal:* “Glacier Quartermaster Han calculates that a hold burns four cords a winter. We have asked him to calculate again, with more.”",
        thought: "Han counts cold the way a miser counts coins. I want him to count warmth like a fool.",
      },
      {
        stage: 2,
        text: "*The paper smells faintly of woodsmoke, which Frostveil paper never used to:* “Two hundred holds have fuel; the rest must wait for the array, and the array must wait for you. It needs two of matched strength, and We will not light it with anyone else.”",
        thought: "Matched strength. Not a stronger man, not a weaker one. Only him.",
      },
      {
        stage: 2,
        text: "*A splinter of kindling falls out of the fold:* “The hold elder sent Us a bundle of kindling with a note: ‘For practice.’ We are told this is a joke. We have kept the kindling.”",
        thought: "My people are making jokes about their queen. For ten years they would not say my name aloud.",
      },
      {
        stage: 3,
        text: "*One corner of the page is damp; something near her desk has been thawing:* “Water runs on the citadel walls; the ministers call it an omen, and We call it plumbing. The holds need nine hundred starsteel braziers to catch the warmth, and only your forge burns hot enough to make them.”",
        thought: "I wrote ‘plumbing’ in a royal letter. He will laugh. I wanted him to laugh.",
      },
      {
        stage: 3,
        text: "*The shortest letter she has ever sent:* “I sleep with the window open now. Do not tell the court.”",
        thought: "The window open, snow drifting in, and I am not cold. I lie awake enjoying it.",
      },
      {
        stage: 4,
        text: "*Her court hand, less perfect than usual:* “The braziers are lit, and the holds are sending petitioners to the citadel: not to complain, Captain Ruan says. We do not know what else petitioners do. Come and find out with Us.”",
        thought: "Petitioners who do not complain. I do not know how to receive gratitude. He does. He always has.",
      },
      {
        stage: 4,
        text: "*Sent before breakfast, the ink still beaded with cold:* “Four hundred and twelve threads of smoke on the western glacier at dawn. I counted twice.”",
        thought: "Tomorrow there will be more. I have started looking forward to dawn.",
      },
      {
        stage: 5,
        text: "*A tuft of grey hold-wool caught under the blue seal:* “The holds have asked that the longest night be kept as a feast every year. We have decreed it. We did not decree that We should look forward to it.”",
        thought: "A feast, every year. I decreed it in my coldest voice so that no one would see how much I want it.",
      },
      {
        stage: 5,
        text: "*The last letter of the winter, the wax pressed firm:* “The physicians report that Our meridians are those of a woman who will live a very long time. I have decided to spend it. Come soon.”",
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
    homeNotes: [
      {
        stage: 0,
        text: "*A note in a stiff, perfect court hand, left folded on your pillow:* “We have drafted the proclamation of the hearths eleven times at your desk. It must be spoken from the Frost Crown, before the silent court, with you at Our right hand, so We will ride north for the next audience. That is all.”",
        thought: "A proclamation read by a rider is a rumour. Read by the Queen, with him beside her, it is law.",
      },
      {
        stage: 1,
        text: "*A note left by the hearth in your rooms, beside a split log:* “Glacier Quartermaster Han writes that Frostveil's pines are glass to the heart and will not burn through a night. Yours burn very well; We have been testing them. The holds need southern timber, Sovereign, a great deal of it.”",
        thought: "I have sat by his fire every evening for a month and called it research. It is research. It is also the warmest I have ever been.",
      },
      {
        stage: 2,
        text: "*A note sealed in frost-blue wax, slipped under your door:* “Two hundred holds have fuel, Han writes; the rest must wait for the hearth-array, and the array needs two of matched strength. Go into seclusion, husband. We will keep the door, and We will not knock.”",
        thought: "I will knock. Once, at midnight, very softly, only to hear him answer.",
      },
      {
        stage: 3,
        text: "*A note in frost-blue ink, left on your forge bench:* “Nine hundred starsteel braziers, one to catch the warmth in every hold. Your forge burns hotter than Ours. We have told your forge-master so Ourselves, and he has gone quite pale.”",
        thought: "I only looked at him. In Frostveil that is considered courteous. Here, apparently, it is alarming.",
      },
      {
        stage: 4,
        text: "*A note sealed in frost-blue wax, the seal pressed twice:* “The holds are sending petitioners to the citadel, the first of Our reign, and Captain Ruan writes that they do not mean to complain. We do not know what else petitioners do. Take Us north to receive them; I would like you to see it.”",
        thought: "Petitioners who do not complain. I do not know how to receive gratitude. He does. I will watch him, and learn.",
      },
      {
        stage: 5,
        text: "*A note tucked under your teacup, a tuft of grey wool caught in the fold:* “A letter from the holds: on the longest night every chimney in Frostveil smoked, and an elder counted them from the citadel wall and found none missing. We read it here, by your fire, and did not need to count. That is all.”",
        thought: "That is not all. I wept on his sleeve, and he pretended to be asleep so that I could.",
      },
    ],
  },

  // =============================================================================================
  // WAR-QUEEN FENG LING: barked commands, camp jokes, belly laughs; imperial “we” when angry or playful;
  // “villain”, “pretty one”. Her tale ended with the crooked thirteenth banner's first march. Her dream:
  // a town on the black glass, and a ledger of the living to stand beside her ledger of the dead.
  // =============================================================================================
  fengling: {
    title: "The Ledger of the Living",
    goal: "To build a town on the black glass where her soldiers can grow old and their children learn to write, and to fill a ledger with the living instead of the dead.",
    opening:
      "*Three nights after the thirteenth banner's first march, Feng Ling drops a new book on the map table between the wine and your elbow: blank, bound in red leather, the twin of the widows' ledger.* “Eighteen years I've written down my dead. Every name, every stroke, wrong ones and all.” *She raps the cover.* “I'm sick of it, villain. I want one for the living.” *She unrolls a map. Below the fortress, where the ash fields slope down to the old river bed, she has drawn a lopsided square in charcoal.* “Ash is good soil once you break it. A town. Houses for the widows instead of silver. Fields for soldiers too old to march. A school.” *She scowls at the word.* “Every brat born under my banners learns to write their own name, so nobody has to copy it out for them after.” *Then, gruffly:* “Help me build it. I've never built anything I didn't take.”",
    steps: [
      {
        title: "The Charter Read Aloud",
        ask: "Come to the war tent and read my charter to the twelve banners. I wrote it. The long words are yours.",
        need: { kind: "court" },
        scene:
          "*The twelve banner captains crowd into the war tent expecting a campaign. What they get is the Sovereign at the map table with a sheet of paper in the War-Queen's handwriting: huge, crooked, three words crossed out and written again larger.* *She stands behind you with her arms folded, glaring at anyone who smirks.* “Read it. All of it. Slow.” *So you read. A town below the fortress, on the ash fields. A house for every widow in the ledger who wants one. A field for every soldier who has marched twenty years. A school, where every child born under the banners learns to write.* *At ‘school’, the captain of the Gold Crows laughs.* *Feng Ling's sabre goes into the map table a finger's width from his hand.* “Something funny?” *Nothing is funny.* *Then the captain of the Iron Mothers, the banner founded by widows, rises and strikes her shield once, and her officers strike theirs, and then the Black Sand Riders, and then, sulkily, the Gold Crows.* *Afterwards Feng Ling drains half a wineskin in one pull.* “You read it like a decree,” *she says.* “I wrote it like a shopping list.” *A grin.* “Sounded better your way.”",
      },
      {
        title: "Iron for Ploughs",
        ask: "Spirit iron, or jade ore if you've got it. The ash fields break bronze, and I'm not melting a single sabre.",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*Forgemaster Gang, who has made nothing but blades for thirty years, holds up the first ploughshare from your ore and looks at it as if it might bite him.* “It's very... blunt, Majesty.” “It's meant to be blunt!” *Feng Ling snatches it, hefts it, and marches out to the ash fields with half the camp trailing behind to watch.* *The oxen refuse the black glass. So the War-Queen of the Twelve Banners straps herself into the harness, plants her boots, and pulls.* *The share bites. The ash cracks open, grey on top, dark and rich beneath, and a long, crooked furrow runs out behind her across the field.* *She makes forty paces before she trips over a buried helmet and goes face-first into the furrow.* *The camp holds its breath. She sits up, black from crown to collar, and roars with laughter.* “Crooked!” *She points at the furrow.* “Like the banner! Nobody mention it!” *Nobody does. By sunset the Iron Mothers have cut three more, every one of them crooked on purpose.*",
      },
      {
        title: "Seed Grain and Masons",
        ask: "Masons don't work for glory, and seed grain won't grow on threats. I need spirit stones, villain. A lot of them.",
        need: { kind: "stones" },
        scene:
          "*Masons from the Jade Metropolis arrive by caravan, very nervous, expecting to be paid in threats. Feng Ling pays them in your spirit stones, counted out on the map table in front of everyone, and then pays them a bonus for looking so frightened.* *Seed grain comes up the river road in two hundred sacks. She slits one open herself and lets the grain run through her fingers like coin.* “Never bought anything in my life,” *she tells you.* “Took it, mostly. Buying feels strange. Slower.” *She thinks about it.* “Cleaner.” *The first houses rise below the fortress within a month: low, thick-walled, black glass and timber. The officers expect the first ones. Feng Ling gives the first twelve to the oldest widows in the ledger, and stands at each door to hand over the key, and reads aloud the name of the soldier the house is for.* *When the last widow has gone in, she stands in the new street, very quiet for her.* “Eighteen years of silver,” *she says.* “I never once saw where it went.” *She looks at the lit windows.* “Now I can see.”",
      },
      {
        title: "Primers for the School",
        ask: "The school needs primers, hundreds of them, simple ones. Your Scripture Tower has copyists who can make them.",
        need: { kind: "building", id: "scripture_tower" },
        scene:
          "*The primers come down from Cloudpeak's Scripture Tower in crates: hundreds of them, plain and sturdy, the characters big enough to read by firelight.* *The school is one long room with a slate floor. On its first morning there are forty children of the banners on its benches, a retired quartermaster at the front with a pointer, and, in the back row, knees up round her ears on a bench built for a ten-year-old, the War-Queen.* “Don't look at me,” *she hisses when you come in.* “I'm learning.” *She copies every stroke the quartermaster draws, tongue between her teeth, gets a third of them wrong, and does not care.* *At the end of the lesson each child writes their own name on a slate. A small boy at the front writes ‘Sun’, carefully, with the right heart.* *Feng Ling's hand, halfway to the wineskin at her hip, stops. Then she opens the red ledger and copies his name onto its first page in her own crooked hand, correctly, stroke by stroke.* “There,” *she says, hoarse.* “One I got right.” *She doesn't explain. You don't ask. She takes your hand under the bench like a schoolgirl and does not let go until the quartermaster coughs.*",
      },
      {
        title: "The First Born in the Town",
        ask: "There's a baby coming in the new town, the first. Be at my court when it's born, villain. I'm not pacing alone.",
        need: { kind: "court" },
        scene:
          "*The first child born in the new town comes in the middle of the night, in the third house on the widows' street, to a Black Sand Rider and his wife, and the War-Queen of the Twelve Banners spends the whole labour pacing outside the door like a recruit before his first battle.* “Why's it taking so long? Is that normal? You've seen everything, villain. Is that normal?” *It is normal. You make her sit down. She stands up again.* *At dawn an Iron Mother midwife opens the door on a thin, furious cry, and Feng Ling sits down on the step very suddenly, as if her legs have been cut.* *The father comes out with the baby and asks her, shyly, to name it.* *She shakes her head.* “No. You name her. That's the whole point.” *He names her Xiao Que, Little Sparrow, after the birds that came back to the ash fields this spring.* *Feng Ling opens the red ledger on her knee and writes it, slowly, letter by letter, under the date. Then she holds out the brush to you.* “Witness,” *she says.* “Sign it. Properly. You can write.”",
      },
    ],
    celebration: {
      title: "The Town Beneath the Thirteenth Banner",
      scene:
        "*On founding day the twelve banners march down from the fortress, and plant their poles not in a ring round the war tent but along the edges of the new town, one at each road, facing outward.* “A fortress has walls,” *Feng Ling tells the crowd, at parade-ground volume.* “A town has us.” *The crooked thirteenth banner goes up over the school.* *There are no priests in the Wastes, and no speeches either, because she has forbidden them. Instead every child in the town, forty-three of them now, lines up at a trestle table in the square where the red ledger lies open, and writes their own name in it in their own hand, while mothers and fathers and the widows of the widows' street look on.* *Some of the names are very crooked. Feng Ling, sitting beside the ledger with her chin on her fist, does not correct a single one.* *Then the Iron Mothers raise the children on their shields, and carry them three times round the square while the drums thunder and every soldier in the Wastes bellows insults for luck.* *The town votes, by shouting, to call itself Fengtian: Feng's Field. The War-Queen protests, loudly, for the first time in her life, that it's too much honour. She is outvoted. She looks delighted.* *At sunset she shows you the widows' ledger, closed on the table beside the new one.* “First day in eighteen years I haven't opened it,” *she says.* *Then she runs a calloused thumb down forty-three names in the red one.* “Look at that, villain. A whole page, and nobody had to die to get on it.”",
      glyph: "生",
      boon: "power",
      boonLabel: "Soldiers with a home to fight for",
      painting:
        "War-Queen Feng Ling in gilded war-silks at a trestle table in the square of a new black-glass town, a red ledger open before her as children line up to write their own names, the twelve banners standing at the town's edges and a crooked thirteenth banner above the school, the Sovereign beside her.",
    },
    beats: [
      {
        stage: 0,
        title: "Charcoal on the Map",
        scene:
          "*Feng Ling is redrawing her town on the map table for the fifth time, scrubbing out charcoal with her sleeve.* *Every version looks like a siege camp.* “Streets go straight, don't they, villain? Not in zigzags for archers?” *She glares at it.* “And where does a school even go? I've never been in one.”",
        options: [
          {
            tone: "noble",
            label: "Put the school in the middle",
            prompt: "In the middle. Everything else gets built around it.",
            reply:
              "*She stares at the map, then draws a square in the dead centre, very firmly.* “Middle. Where the war tent would go.” *She sits back.* “Huh. Feels like treason.” *A grin.* “Good treason.”",
            thought: "School where the war tent goes. Eighteen years ago I'd have laughed. Now I want to cry a bit. Not in front of him.",
          },
          {
            tone: "charm",
            label: "Put a tavern next door",
            prompt: "Next to a tavern. The teachers will need it.",
            reply:
              "*She roars with laughter and draws a tavern so large it eats half the street.* “Teachers drink. Soldiers drink. Widows drink, the Iron Mothers most of all.” *She stabs the charcoal down.* “There. Now it looks like a town I'd live in.”",
            thought: "Tavern next to the school. He understands how people actually live. Better than any city clerk.",
          },
          {
            tone: "villain",
            label: "Keep the zigzags",
            prompt: "Keep the zigzags. A town on the black glass will be raided sooner or later. Let the streets fight for you.",
            reply:
              "*She looks at you sideways, delighted.* “You'd turn a school into a killing ground.” *She redraws a street, crooked on purpose.* “Fine. Pretty on top, murder underneath. Like you.” *She jabs the charcoal at your chest like a sabre point, and leaves a black thumbprint on your robe she refuses to apologise for.*",
            thought: "He keeps the zigzags. A town with teeth. My kind of town. My kind of man.",
          },
        ],
      },
      {
        stage: 1,
        title: "Practising the Charter",
        scene:
          "*You come back to the war tent early and find Feng Ling alone at the map table with her charter, reading it aloud to the empty tent with one finger under each character.* “Ad... admin... administer.” *She sees you and goes red to the ears.* “I was checking the spelling. Get out. No. Get in. What's this one?”",
        options: [
          {
            tone: "noble",
            label: "Read it through with her",
            prompt: "Sit beside her and go through it together, one word at a time.",
            reply:
              "*She makes you explain ‘administer’ with a war, so you do: a quartermaster, a siege, forty barrels.* “Oh!” *She jabs the page.* “That's just bossing people about with paper.” *She reads the line again, perfectly.* “I can do that.”",
            thought: "Bossing people about with paper. That's all administering is. Eighteen years I've been afraid of that word.",
          },
          {
            tone: "charm",
            label: "Applaud from the tent flap",
            prompt: "Applaud, slowly, from the tent flap.",
            reply:
              "*She throws a wineskin at you. It's full. You catch it.* “You heard all of it.” *She sits down, scowling, then can't hold it.* “...Was it good?” *You tell her it was very good.* *She turns away to roll up the charter and stays turned a while.* “Good,” *she says gruffly.* “You still read it to them. You've got the voice.”",
            thought: "He clapped. For me, reading. Twelve banners have roared my name and not one ever... Wine. I need wine.",
          },
          {
            tone: "intimate",
            label: "Trace the strokes with her",
            prompt: "Take her hand in yours and trace the hard word with her, stroke by stroke.",
            reply:
              "*She goes still and lets you guide the brush.* “Warm hands, for a villain,” *she mutters.* *You finish the word. She doesn't let go.* “Again,” *she says.* “Didn't learn it. Slower.” *She learned it the first time. You both know it.*",
            thought: "Learned that word the first time. I'd have pretended for a week if he kept holding my hand like that.",
          },
        ],
      },
      {
        stage: 2,
        title: "Black to the Elbows",
        scene:
          "*After the ploughing, Feng Ling wades into the old river in her undershirt to wash off the ash, and comes up black-streaked and grinning.* “Coming in, villain? Or are pretty ones afraid of a bit of river?” *She flicks water at you.* “The Iron Mothers have a bet on.”",
        options: [
          {
            tone: "charm",
            label: "Wade in, boots and all",
            prompt: "Walk straight into the river without taking your boots off.",
            reply:
              "*She whoops. Half the Iron Mothers on the bank whoop with her, and money changes hands.* *She grabs your collar and hauls you under, and comes up laughing.* “You've won them a cask,” *she says, wiping ash off your face with a wet thumb.* “I bet against you. Worth it.”",
            thought: "Boots and all. Like a soldier. Like a lunatic. Lost a cask on him. Best cask I ever lost.",
          },
          {
            tone: "noble",
            label: "Wash the ash from her back",
            prompt: "Wade in and scrub the ash from her shoulders, where she can't reach.",
            reply:
              "*She goes quiet, which for her is a long silence of about four breaths.* “Scars there,” *she says.* “From the baggage train. Before the first banner.” *When your hand comes near them she catches your wrist, not hard.* “Not those. Not yet. Shoulders.” *You do her shoulders.* *She leans back into your hands.* “Last person who washed my back was my mother.”",
            thought: "Told him the scars were there. Not what they are. One day. The river makes you say things. So does he.",
          },
          {
            tone: "villain",
            label: "Collect the winnings first",
            prompt: "Stroll over to the bank, collect the wager on her behalf, then go in.",
            reply:
              "*The Iron Mothers pay up, outraged and impressed.* *Feng Ling watches you wade in with her purse in your teeth and laughs so hard she sits down in the river.* “You robbed my own banner! In front of me!” *She snatches the purse.* “Half. Fair division of labour.”",
            thought: "He robbed my own soldiers and gave me half. If I wasn't keeping him already I'd recruit him.",
          },
        ],
      },
      {
        stage: 2,
        title: "Loser Pours, Winner Keeps",
        scene:
          "*Feng Ling is sharpening her sabre very loudly when you come into the tent.* “Heard {other} had you to herself a whole week,” *she says, not looking up.* “A week, villain. I get four days and a plough.” *Scrape. Scrape.* “Next time she's near the Wastes I'm challenging her to arm-wrestle for you. Loser pours. Winner keeps.”",
        options: [
          {
            tone: "charm",
            label: "Offer to referee",
            prompt: "I'll referee. I'll even let you cheat.",
            reply:
              "*She stops sharpening.* “You'd let me cheat.” *A slow grin.* “Against her.” *She sheathes the sabre with a satisfied snap.* “That's the nicest thing anyone's ever said to me. Sit. I'm not cross any more. Pour.”",
            thought: "He'll let me cheat for him. That's love, in the Wastes. She can have her week. I'll have the cheating.",
          },
          {
            tone: "noble",
            label: "Say the plough days were the best",
            prompt: "Those four days and that plough were the best I've had all season.",
            reply:
              "*Scrape.* *She stops.* “The plough.” *She looks at you sidelong.* “You liked the plough.” *She sets the whetstone down.* “...Fine. Best four days. I'll allow it. She can have her week.” *Then, gruff:* “Stay five this time.”",
            thought: "He liked the plough days best. Mud and ash and me flat on my face. I'll never understand him. Don't want to.",
          },
          {
            tone: "intimate",
            label: "Pull her close by the collar",
            prompt: "Take her by the collar, the way she always takes you, and pull her close.",
            reply:
              "*The whetstone hits the carpet.* *She lets herself be pulled, eyes wide and then narrowing, delighted.* “Oh. Stealing my moves.” *She doesn't resist at all.* “Fine. You can make it up to me. Start now. Take a week.”",
            thought: "He grabbed my collar. Nobody grabs my collar. I'm going to let him do it again tomorrow.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "Under a Roof",
        scene:
          "*The masons have built one house above the widows' street that nobody was told about: small, thick-walled, with a door that locks.* *Feng Ling kicks it open and stands in the doorway, unusually shy.* “Ours,” *she says.* “Never slept under a roof I didn't conquer, husband. Thought I'd try one I paid for.”",
        options: [
          {
            tone: "intimate",
            label: "Carry her over the threshold",
            prompt: "Sweep her off her feet and carry her through the door.",
            reply:
              "*She yells with outrage and laughter all the way in, and then you kick the door shut and she stops yelling.* “No drums,” *she whispers, listening.* “No banners. Just walls.” *Her hands go to your sash.* “I'm going to be very loud. Somebody has to make some noise in here.”",
            thought: "Carried over a threshold like a bride. Me. I let him. I'll kill anyone who heard. Nobody heard. Walls.",
          },
          {
            tone: "charm",
            label: "Inspect the walls for a siege",
            prompt: "Walk the walls, knock on them, and pronounce them inadequate for a siege.",
            reply:
              "*She folds her arms.* “Inadequate.” *You point out that you could breach that wall in an hour.* *She steps close, very close.* “Try it,” *she says.* “Siege me. I've got all night and a door that locks.”",
            thought: "He critiqued my walls on our first night under a roof. I had him on the floor in a minute. Good walls.",
          },
          {
            tone: "noble",
            label: "Ask why she wanted a house",
            prompt: "Why a house, Ling? You've always slept in the tent.",
            reply:
              "*She sits on the bare floor, armour clanking.* “The tent's a war,” *she says.* “Always has been. Pitched wherever the fight is.” *She pats the boards.* “This doesn't move. I wanted one thing that doesn't move.” *She looks up.* “Two. Sit down.”",
            thought: "One thing that doesn't move. Two, with him. Never said that out loud. The floor's comfortable.",
          },
        ],
      },
      {
        stage: 4,
        title: "Homework",
        scene:
          "*Feng Ling is at the map table at midnight with a primer and a slate, writing the same character over and over and swearing at it in three dialects.* “Quartermaster says ten of these by morning.” *She shoves the slate at you.* “Check them. If you laugh, I'll have you flogged. Lovingly.”",
        options: [
          {
            tone: "noble",
            label: "Check them like a battle report",
            prompt: "Go through all ten as seriously as a battle report.",
            reply:
              "*You mark seven right and three wrong, and show her where.* *She fixes them without a word, scowling, tongue between her teeth.* *Then she looks at the slate: ten clean characters in a row.* “Huh.” *Very quiet.* “That's the word for ‘home’. Didn't know, when I started.”",
            thought: "Ten homes on a slate, in my own hand. The quartermaster set it. I didn't know. He did.",
          },
          {
            tone: "charm",
            label: "Slip a rude word in to copy",
            prompt: "Write a rude word in the corner of the slate and see if she notices.",
            reply:
              "*She copies it beautifully, three times, before she realises.* *Then she laughs so loudly the sentries look in.* “You taught me a filthy word in my own homework!” *She wipes it off, then writes it again, perfectly, from memory.* “That's one I'll never forget.”",
            thought: "He made me laugh over homework at midnight. Learned a filthy word in perfect script. Best lesson yet.",
          },
          {
            tone: "villain",
            label: "Ask why a queen bothers",
            prompt: "You're a queen. A scribe could do this for you. Why bother?",
            reply:
              "*She puts down the brush.* “Because every name in that ledger, I couldn't write myself.” *Her voice is flat.* “Eleven, the first night. The quartermaster spelled every stroke and I copied them like a dog fetching sticks.” *She picks the brush up again.* “I'll have scribes for letters. Not for names.”",
            thought: "He asked why I bother. Fair question. Good answer. He wanted to hear me say it. Sly villain.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "The Morning After Founding Day",
        scene:
          "*The morning after founding day, Feng Ling is face-down on the tiger pelt in the war tent with her boots still on.* “Did I really protest?” *Muffled.* “In front of the whole town? I never protest. I conquer.” *She lifts her head an inch.* “Tell me I didn't protest.”",
        options: [
          {
            tone: "charm",
            label: "Say she protested magnificently",
            prompt: "You protested magnificently. At length. Standing on a table.",
            reply:
              "*She groans into the pelt.* “On a table.” *You confirm the table.* *She rolls over, glaring at the tent roof, and then the grin breaks through.* “And they still outvoted me.” *She sounds thrilled.* “Fengtian. My own people outvoted me. That's never happened.”",
            thought: "Outvoted by my own town. In the Wastes that's called respect. I'm going to protest every year.",
          },
          {
            tone: "noble",
            label: "Bring water and a cold cloth",
            prompt: "Bring her water and lay a cold cloth on the back of her neck.",
            reply:
              "*She drinks the whole jug and sighs like a dying horse.* “You're a good man,” *she mumbles.* “Terrible villain. Good man.” *She catches your sleeve before you can go.* “Forty-three names, villain. Did you see? Forty-three.” *Her eyes close.* “Stay till I'm human.”",
            thought: "Forty-three names on the first page. Dreamt of them all night. Every one alive.",
          },
          {
            tone: "intimate",
            label: "Lie down beside her, boots on",
            prompt: "Lie down on the pelt beside her without taking your boots off either.",
            reply:
              "*She wriggles over until her head is on your chest.* “Boots on,” *she approves.* “Proper soldier.” *She's quiet a while.* “I've had a lot of good days, villain. Won a lot of battles.” *She yawns.* “That was the best day of my life, and nobody died.”",
            thought: "Best day of my life, and nobody died. I keep saying it in my head. It sounds like a joke. It isn't.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "Brats in the War Tent",
        scene:
          "*Three days after founding day half the school has crept into the war tent to see the War-Queen, and you find Feng Ling on the carpet teaching six of them to arm-wrestle.* *She's cheating. So are they.* “Look at this one!” *She points at a girl with ash on her nose.* “Hooked my stool! Six years old! Villain, she's a genius!”",
        options: [
          {
            tone: "charm",
            label: "Take on the girl, and lose",
            prompt: "Sit down across from the girl and lose to her, honestly.",
            reply:
              "*The girl hooks your stool. You go over.* *The tent erupts.* *Feng Ling swings the child onto her shoulders and parades her round the map table.* “She beat the villain! Captain! Captain of the brats!” *From the floor, you are informed that you will pour.*",
            thought: "My brats beat him. He went over like a felled tree. Pour, villain. Forever.",
          },
          {
            tone: "noble",
            label: "Ask what they learned at school",
            prompt: "Ask the children what they learned at school today.",
            reply:
              "*Six hands go up at once. They learned to write ‘water’, ‘bread’ and ‘Feng Ling’, which the quartermaster added specially.* *The War-Queen goes red to the ears.* “He did not.” *Six slates are produced. He did.* *She picks up each slate in turn, reads it with a finger under the strokes, and does not say anything clever at all.*",
            thought: "My name. On six slates. In six crooked hands. I'm going to need a minute. Or a year.",
          },
          {
            tone: "villain",
            label: "Teach them a better cheat",
            prompt: "Show the children a better cheat than the stool hook.",
            reply:
              "*You show them the elbow slide. Six children try it on the War-Queen one after another, until she has lost six times.* “Traitor!” *She's laughing too hard to be angry.* “You've armed my own brats against me!” *She pulls the smallest into her lap.* “Teach me too. I've got a war to win at supper.”",
            thought: "He taught them to cheat better than me. Raising a generation of liars. Proud. So proud.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "The Hook by the Door",
        scene:
          "*A week after founding day you come home to the little house above the widows' street and find a new iron hook by the door, with Feng Ling's gold pauldron hanging on it, neatly.* *She is sitting on the bed in her red undershirt, looking very pleased with herself.* “In a town, husband, armour goes on a hook.” *She crooks a finger.* “I've decided. Come and help me with the rest. Neatly.”",
        options: [
          {
            tone: "intimate",
            label: "Help her, neatly",
            prompt: "Unbuckle the rest of her armour one piece at a time, and hang every piece up.",
            reply:
              "*She watches you hang each bracer and greave with exaggerated care, growing visibly less patient.* “Very neat,” *she says at the last buckle, her voice gone low.* “Lovely. Domestic.” *She hauls you onto the bed by your collar.* “That's enough neat for one night.”",
            thought: "He hung every piece on the hook like a proper husband. Took forever. I nearly died. Worth it.",
          },
          {
            tone: "charm",
            label: "Drop a bracer on the floor",
            prompt: "Unbuckle her bracer and drop it on the floor with a clang, out of habit.",
            reply:
              "*She gasps, scandalised.* “Hook! There's a hook!” *You drop the other one.* *She stares, then laughs, and kicks the pauldron off its hook herself.* “Fine. Floor. It's tradition.” *She pulls you down.* “We'll be civilised tomorrow.”",
            thought: "One night of the hook. Back to the floor. Some traditions are worth keeping.",
          },
          {
            tone: "noble",
            label: "Tell her the house suits her",
            prompt: "This place suits you, Ling. You've been smiling since you came through the door.",
            reply:
              "*She considers it.* “Have I?” *She touches her face as if to check.* “Huh.” *She tugs you down beside her and lies back, looking at the ceiling, an actual ceiling.* “Never had one to look at. It's nice. You can't see the stars, but you can't see the next war either.”",
            thought: "Smiling since the door. I have been. Never noticed. He notices everything about me. I like being noticed.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "Two Ledgers",
        scene:
          "*Two weeks after founding day Feng Ling has both ledgers open on the map table side by side: the old one, brown and heavy with eighteen years of the dead, and the red one.* *She runs a finger down the red one.* “Four weddings. Two births. A widow who married a baker.” *She turns to the old one and doesn't turn a page.* “Nothing new in here this season, villain. I keep checking.”",
        options: [
          {
            tone: "noble",
            label: "Close the old one for her",
            prompt: "Close the old ledger, gently, and set it beside the red one.",
            reply:
              "*She watches you do it and doesn't stop you.* “Not forever,” *she says.* “There'll be wars.” *She lays her hand flat on its cover.* “But today it's closed.” *She pulls the red one closer.* “Read me the baker's wedding. Out loud. You read properly.”",
            thought: "He closed it like it was sleeping. It is. Let it sleep a long time.",
          },
          {
            tone: "charm",
            label: "Ask which baker",
            prompt: "Wait. A widow married a baker? Which baker? The one who burns everything?",
            reply:
              "*She bursts out laughing.* “That's the one! Burns everything! Widow Tan says she's never been happier; she likes it crispy.” *She writes in the margin of the red ledger, slowly: ‘Likes it crispy.’* “There. That's history now.”",
            thought: "History. In my ledger. A baker who burns bread and a widow who likes it. Best page I've ever written.",
          },
          {
            tone: "intimate",
            label: "Kiss her across the ledgers",
            prompt: "Lean across both ledgers and kiss her.",
            reply:
              "*She grabs your collar and kisses you back hard enough to knock over the inkstone.* *Ink runs across the map table and stops a finger short of the red ledger.* *She looks at it, breathing hard.* “Close,” *she says.* “Write us in it, villain. Under ‘living’. Before I get ideas about this table.”",
            thought: "Him and me in the red ledger, in his hand and mine. Living. Took me eighteen years to want that page.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "*A letter on rough camp paper, the characters huge and crooked, sealed with a red thumbprint:* “Wrote the charter. Took four nights. Come and read it to the banners, villain, before I lose my nerve, which I haven't got, so hurry.”",
        thought: "Four nights on a charter. Took a banner in one. Writing's harder than war. Don't tell anyone.",
      },
      {
        stage: 0,
        text: "*A letter in a quartermaster's tidy hand, with a postscript in a much larger one:* “The War-Queen requests the Sovereign's presence at the next muster.” *Below, crooked:* “Means come. Means I miss you. Burn this.”",
        thought: "Quartermaster wrote the top. I wrote the bottom. The bottom's the true part.",
      },
      {
        stage: 1,
        text: "*A letter sealed with a red thumbprint and a smear of ash:* “The banners say yes to the town. Now I need iron that won't snap on black glass: spirit iron, villain, or jade ore, and plenty. I'm not melting a single sabre for ploughs; I might need them to guard the ploughs.”",
        thought: "Swords to guard the ploughs. That's the Wastes for you. Still. Ploughs.",
      },
      {
        stage: 1,
        text: "*A letter in crooked characters, one word scratched out and rewritten three times:* “The Gold Crows' captain apologised for laughing at ‘school’. I let him. Then I made him haul stones for it. Charter law.”",
        thought: "He laughed at the school. Now he's building it. Best law I ever made.",
      },
      {
        stage: 2,
        text: "*A letter on rough camp paper, smelling of turned earth:* “Twelve furrows, all crooked. Masons won't come for glory and seed won't grow on threats, so I need spirit stones, villain. Lots.”",
        thought: "Asking for silver. Me. Usually I just take it. Strange, asking him. Good, him saying yes.",
      },
      {
        stage: 2,
        text: "*A letter sealed with a red thumbprint:* “The ash comes up green if you shout at it. The Iron Mothers swear by it. So do I.”",
        thought: "Green. In the Wastes. I sat in a furrow and stared at it for an hour like an idiot.",
      },
      {
        stage: 3,
        text: "*A letter in the War-Queen's crooked hand, the quartermaster's corrections in the margin crossed out again:* “Twelve houses, twelve widows. Now the school: I've got benches, a quartermaster with a pointer and forty brats, and no books. Your Scripture Tower has copyists; make them copy small words.”",
        thought: "Small words for small brats. And one big brat at the back who can't spell. Me.",
      },
      {
        stage: 3,
        text: "*A letter sealed with a red thumbprint, a soup stain on one corner:* “The oldest widow on the street made me soup, in a pot, in a kitchen, and I sat at a table, villain, like a person.”",
        thought: "Sat at a table. Ate with a spoon. Didn't once reach for a sabre. Who am I.",
      },
      {
        stage: 4,
        text: "*A letter sealed with a red thumbprint, the characters smaller and straighter than usual:* “There's a baby coming in the third house on the widows' street. First one born in the town. Be here, villain. I'm not pacing alone.”",
        thought: "Seen a thousand men die and I'm frightened of a baby. Get here, villain.",
      },
      {
        stage: 4,
        text: "*A letter in careful, enormous characters, every stroke correct:* “I wrote this with no help. Count the mistakes. There aren't any. Ha.”",
        thought: "Not one stroke wrong. He'll check anyway. Let him. He'll find nothing. Ha.",
      },
      {
        stage: 5,
        text: "*A letter on rough camp paper, the seal a thumbprint in red wax:* “Fengtian has a well, a school, a bakery that burns everything and a town council that outvotes me. Never been happier. Don't tell the banners.”",
        thought: "Outvoted every week. Terrible queen now. Good... whatever this is.",
      },
      {
        stage: 5,
        text: "*A letter sealed with a red thumbprint, the characters steady:* “Four new names in the red ledger this season. None in the old one. I keep checking, villain. I keep checking.”",
        thought: "None in the old book. I keep opening it to check it's still empty. It is. Every time.",
      },
    ],
    courtGreetings: [
      "*She's at the map table with a stick of charcoal, redrawing something for the fifth time, and doesn't look up until she's done.* “Husband. Sit. Tell me if this looks like a street or a siege line.” *She squints at it.* “Everything I draw looks like a siege line.”",
      "*A gang of banner brats is clinging to her legs as she crosses the black glass to meet you, and she wades through them like a war-horse through a river.* “Off! Off, you vermin! The Banner-Lord's here!” *They cheer. She grins.* “They like you better than me. Traitors. I'll make them all captains.”",
      "“Husband!” *A wineskin hits you in the chest.* “The Iron Mothers want to know when you're coming to dinner. So do the Gold Crows. So do I.” *She hooks your belt.* “I win. I always win. Tent first.”",
      "*She's sitting on an upturned shield outside the war tent with the widows' ledger open on one knee, copying slowly, and she doesn't stop when you sit beside her.* “You read the hard ones.” *She leans her shoulder into yours.* “Then the tiger pelt. Then the rest of the day. All of it's yours.”",
      "*Twelve banners crack in the hot wind as she strides out across the glass in her red undershirt and half her armour.* “You're late. I was going to conquer something without you.” *She hauls you in by the collar and kisses you hard.* “Didn't. Saved it for you.”",
      "*She's teaching a camp child to arm-wrestle on the map table when you come in, and cheating, and the child is cheating back.* “Husband! Look! She hooked my stool!” *The War-Queen of the Twelve Banners has never looked prouder.* “Tomorrow's war is cancelled. I'm busy.”",
    ],
    homeNotes: [
      {
        stage: 0,
        text: "*A note on rough camp paper, stuck to your door with a knife:* “Wrote a charter for a town. Four nights at your desk, all your ink. Now it's got to be read to the banners in the war tent, villain, and the long words are yours, so pack.”",
        thought: "Banners don't take orders from riders. They take them from me, standing in front of them. And him, reading.",
      },
      {
        stage: 1,
        text: "*A note scrawled on the back of a requisition slip, sealed with a red thumbprint:* “Captain Bao writes the banners said yes and the Gold Crows already regret laughing. Now iron, villain: spirit iron or jade ore, a mountain of it. You've got a mountain; I checked.”",
        thought: "I've walked every slope of his mountain looking for ore. Told his disciples it was a patrol. They saluted.",
      },
      {
        stage: 2,
        text: "*A note left on your training post, weighted with a rock:* “Twelve crooked furrows on the ash, Bao says, but masons won't come for glory and seed won't grow on threats. I need spirit stones. This is me asking nicely.”",
        thought: "Asking. Me. In writing. Left it on a post so I didn't have to watch him read it.",
      },
      {
        stage: 3,
        text: "*A note in crooked characters, the quartermaster's corrections crossed out:* “Twelve houses for twelve widows, Bao writes, and forty brats on benches with no books. Your Scripture Tower's copyists sit about all day, so make them copy small words. Not too small; I'm learning off them too.”",
        thought: "Forty brats learning their letters, and one War-Queen at the back. Nobody needs to know I've been practising on his scrap paper.",
      },
      {
        stage: 4,
        text: "*A note in huge, careful characters, pinned to your pillow:* “First baby in the new town's due next month, third house on the widows' street. Take me back to the Wastes for it, villain. I'm not pacing alone, and I'm not pacing your floors, they're too polished.”",
        thought: "Seen a thousand men die and I'm frightened of a baby. Need him there. Need the black glass under my boots too.",
      },
      {
        stage: 5,
        text: "*A note in small, straight characters, every stroke correct, tucked under your teacup:* “Bao writes Fengtian outvoted me again, and I wasn't even there to lose: four new names in the red ledger this season, none in the old one. Wrote this with no help. Count the mistakes, ha.”",
        thought: "Outvoted from a mountain away. My town doesn't need its War-Queen. Best thing I ever built.",
      },
    ],
  },
};
