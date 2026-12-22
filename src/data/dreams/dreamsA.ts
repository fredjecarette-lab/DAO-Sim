// "Her dream", batch A: the sect women of the first chapters (linyue, waner, qingxue, shenlian).
// The contract is src/data/dreams/types.ts; the engine is src/game/dreams.ts.
import type { Dream } from "./types";

export const DREAMS_A: Record<string, Dream> = {
  // ===================================================================================
  // LIN YUE: a herbal meant to take a long life to finish
  // ===================================================================================
  linyue: {
    title: "The Herbal of a Long Life",
    goal: "She dreams of writing a herbal of every healing plant in the Nine Provinces, drawn from life, with a physic garden to keep them all: a book that will take a long life to finish.",
    opening:
      "*The evening she comes back from Azure Mist, Lin Yue sets a thin, battered book on your desk: her herbal, kept since she could hold a brush, its pages fat with pressed flowers.* “I used to write so fast. Do you know why? I thought I'd die before I finished. Every page was a race.” *She opens it to the last entry: a fever-root drawn in a hurry, half its leaves missing.* “I don't want to race any more. I want to write a herbal of every healing plant in the Nine Provinces, drawn from life, and plant a garden on our terraces where every one of them grows. It will take years. Decades, maybe.” *Her chin comes up, short and firm, the way it does now.* “That's the point, {name}. I want a book I can only finish if I grow old.” *A breath.* “Will you help me grow old?”",
    steps: [
      {
        title: "A Hundred Living Specimens",
        ask: "“I can't draw a herb from memory and call it true. I need fresh ones, roots and all, still breathing.”",
        need: { kind: "materials", category: "Herb" },
        scene:
          "*You bring the herbs up still wet, roots wrapped in moss the way she taught you, and Lin Yue clears the whole sickroom floor for them.* *By lamplight she kneels among them with a brush behind each ear, turning every leaf to the light before she lets herself draw it.* “The old herbals copy each other,” *she says, not looking up.* “Somebody drew a root wrong four hundred years ago, and every book since has drawn it wrong, and people dig up the wrong plant and wonder why the fever doesn't break.” *She sets down a page: one stem of grass, every vein of it true, a single drop of dew hanging from the tip.* “Dew grass. It grew by the gate steps the night I came up the mountain. I was too frightened to look at it then.” *Across the top of the first page she writes the rule in her neatest hand: ‘Drawn from life. Nothing copied. Nothing guessed.’* *Then she pauses, and adds smaller, underneath: ‘Begun in my twentieth year. To be finished when I am very old.’* “There,” *she says, pink to the ears.* “Now it's a promise. You saw me write it.”",
      },
      {
        title: "A Garden for Every Page",
        ask: "“The terraces need new beds: shade for the mosses, water for the reeds, a slope for the sun. Raise the Herb Terrace for me?”",
        need: { kind: "building", id: "herb_terrace" },
        scene:
          "*The new terraces go in over a month of mornings: shade beds under oilcloth for the mosses, a stone channel for the water reeds, a south-facing slope for everything that wants to burn.* *Lin Yue lays them out like the chapters of her book, and every bed gets a slate tag in her small, neat hand: fevers, wounds, the lungs, the heart, women's medicine, the dying.* “If a page goes wrong, I can walk out and look again,” *she says, firming the soil around a seedling with both thumbs.* “A book you can walk through. Show me another herbal that lets you do that.” *At the end of the last row lies one empty bed, raked smooth, with a tag that reads: ‘The one I haven't found yet.’* *You ask her what goes there.* “I don't know. That's why it's empty.” *She sits back on her heels, mud to the elbows, and looks over the whole terrace with the face of someone counting years and liking the number.* “There will always be one I haven't found. So I'll always have a reason to go looking. With you.” *She holds out a muddy hand to be pulled up, and does not let go of yours all the way down the steps.*",
      },
      {
        title: "Nine Days in the River Meadows",
        ask: "“The river meadows bloom for nine days a year. Come with me, carry the ink, and sit still while I draw?”",
        need: { kind: "time" },
        scene:
          "*You spend nine days in the river meadows below Cloudpeak with an ink-stone, a stack of paper and a girl who wakes before the larks.* *She draws marsh mallow at dawn, when its flowers open, and moonwort at dusk, when they close; she makes you hold a lantern over a night-blooming creeper for an hour while she counts its petals, twice.* *On the sixth day it rains, and under the oilcloth she draws your hand instead, because, she says, she needs to practise the bones.* *On the ninth evening, packing up, you find a page that has slipped out of her stack: a small, careful drawing of a man asleep in the grass with a straw hat over his face.* *Beneath it, in her herbal's own style: ‘Rare. Not medicinal. Calms the pulse anyway. Found growing beside the healer; does not thrive elsewhere.’* *She snatches it back, scarlet to the throat.* “That's... a study. Of the bones.” *It does not go into the herbal. It goes inside her robe, against her heart, and she spends the walk home pretending you didn't see where.*",
      },
      {
        title: "Woodblocks for Every Village",
        ask: "“A book only I own saves only the patients I see. I need carvers and paper, so every village physician has a copy.”",
        need: { kind: "stones" },
        scene:
          "*The block-carvers' workshop in Qingyun smells of pear wood and ink, and its master has never in forty years been told by a girl of twenty that his root is too thick.* “A hair too thick,” *Lin Yue says, apologetic and immovable.* “I'm sorry. Truly. But if it's thick, a village doctor will think it's the black kind, and the black kind stops a heart.” *The master looks at you. You look at the ceiling. He recuts it.* *By the end of the month sixty blocks are drying in rows, and the first proof comes off the press with the dew grass on it, every vein true.* *She holds it at arm's length until the ink is quite dry, and then a while longer.* “When I was little, I used to imagine somebody, somewhere, reading something I wrote and getting better.” *Her voice wobbles, then firms.* “Not a hero. Just a porter with a fever, in a village I'll never see.” *She takes your wrist, two fingers on the pulse, the old habit.* “Thank you, {name}. You've just paid for a stranger to live. You do that a lot, you know. You just never let anyone watch.”",
      },
      {
        title: "The Flower Above the Clouds",
        ask: "“The last plant grows on the highest crag, where the old wind cuts. I need you strong enough to carry me through it.”",
        need: { kind: "realm" },
        scene:
          "*Above the cloud sea, where Cloudpeak's oldest wind still remembers the man who once sat on this summit, the air cuts like a scalpel. Before your breakthrough it would have flayed her. Now your qi folds around her like a cloak, and inside it she can breathe.* *The cloud-heart orchid grows in a crack no wider than a finger: one white bloom with a pulse of blue at its centre, the colour of a vein under skin.* *She kneels in the shelter of your arms and draws it without a word until the light starts to go, both of you very still.* *Then she closes the ink-stone and does not dig it up.* “Every herbal says it cures heart-sickness. Not one herbal has a drawing of it, so I don't think anyone has ever seen it. They just wanted it to exist.” *She looks out over the cloud sea, the whole of the Nine Provinces somewhere beneath.* “I'll write that it grows here, and that it should be left alone. Some things are medicine just by being where they are.” *She leans back against your chest.* “You carried me all the way up here so I could leave something alone. That's the most Cloudpeak thing I've ever done.”",
      },
    ],
    celebration: {
      title: "The First Volume Goes Down the Mountain",
      scene:
        "*On the first warm morning of spring, forty bound copies of the first volume wait in a cart at Cloudpeak's gate, wrapped in oilcloth against the weather, each stamped on the spine with a single sprig of dew grass.* *Half the sect has come down to see them off: kitchen boys, gate guards, the sickroom girls Lin Yue has been teaching to fold bandages, and the old gardener who kept the physic terraces through the winter and pretends he did it for the pay.* *A mist-crane from Azure Mist circles once over the gate and drops a lotus sprig into the cart, and Lin Yue laughs out loud.* *The first copy does not go in the cart. She carries it herself to a stooped village doctor who walked two days from the border to be here, puts it in his hands, and bows lower than he does.* “Page forty-one,” *she tells him.* “The black root. Please be careful. The old books draw it wrong.” *The old man finds the page, and his eyes fill.* “My wife,” *he says.* “Thirty years ago. I dug the wrong one.” *Lin Yue keeps his hands in hers, two fingers on his pulse the way she holds a patient's, until his breathing steadies.* *When the cart has rolled down the switchbacks and out of sight, she stands on the gate steps with ink on her fingers and dew grass growing at her feet, exactly where it grew the night she climbed them, bruised, her red thread knotted black, and sure she would die.* “Volume one,” *she says, and slips her hand into yours.* “There are going to be eleven. Maybe twelve.” *She smiles up at you with the whole of a long life in it.* “I'm going to be so old, {name}. You'll have to be patient with me.” *On the last page of every copy, below the colophon, very small, it says: ‘For the one who held the lantern.’*",
      glyph: "壽",
      boon: "gather",
      boonLabel: "Her herbal's field notes",
      painting:
        "Lin Yue on Cloudpeak's gate steps on a spring morning, bowing as she hands the first bound herbal to a stooped village doctor, a cart of oilcloth-wrapped books behind her and a mist-crane circling overhead.",
    },
    beats: [
      {
        stage: 0,
        title: "She Apologised to a Book",
        scene:
          "*You find Lin Yue on the infirmary steps rereading her old herbal and wincing.* “Listen to this. ‘Fever-root: bitter, for fevers, no time to draw it, sorry.’” *She lowers the book.* “I apologised to a book, {name}. I wrote ‘sorry’ in a herbal.”",
        options: [
          {
            tone: "noble",
            label: "Tell her to keep that girl's pages",
            prompt: "That girl wrote with a black knot in her thread, and she wrote anyway. Keep her pages.",
            reply:
              "*She smooths the hurried page flat with her palm.* “I was going to copy it out clean and burn the old one.” *A long look at the crooked characters.* “...No. I'll keep her. She was braver than she sounded.”",
            thought: "I was ashamed of her. He wasn't. I think I'll put her book on the shelf beside the new one, like sisters.",
          },
          {
            tone: "charm",
            label: "Ask what else she has apologised to",
            prompt: "Be honest. What else have you apologised to? The kettle? The moon?",
            reply:
              "*She counts on her fingers, going pinker with each one.* “The kettle. A door I walked into. A goat.” *She hides her face in the book.* “...And you, in my head, about four hundred times. You never noticed.”",
            thought: "Four hundred is an estimate. It's probably more. Healers should be accurate. I'm not going to be accurate about this.",
          },
          {
            tone: "villain",
            label: "Have her write ‘No apologies’ on the new cover",
            prompt: "Write it on the cover of the new one: no apologies. Then hold yourself to it.",
            reply:
              "*She takes the brush, hesitates, and writes it, very small.* “No apologies.” *She looks at it.* “Sorry, it's crooked...” *She hears herself and groans.* “That one doesn't count. I start tomorrow.”",
            thought: "He gave me an order and it felt like a gift. I'll manage it. Probably by the second volume.",
          },
        ],
      },
      {
        stage: 1,
        title: "Every Heavy Book Is a Flower Press",
        scene:
          "*You cannot open the sect ledger without a fern falling out of it. Every heavy book in your study now has something pressed inside.* “I'll move them, I will,” *Lin Yue says from the doorway.* “Only the ledger is the perfect weight. And the tax records are even better.”",
        options: [
          {
            tone: "charm",
            label: "Promise to make the ledgers heavier",
            prompt: "Then I'll have to make the sect richer. Thicker ledgers, for the herbal's sake.",
            reply:
              "*She laughs, then considers it seriously.* “The tax records do press beautifully. If you conquered one more county...” *She catches herself.* “That was a joke. Mostly. A small county.”",
            thought: "I just asked the Sovereign to conquer a county for my mosses. My best friend would be so proud of me.",
          },
          {
            tone: "noble",
            label: "Clear a whole shelf for her presses",
            prompt: "*You lift the scrolls off the lowest shelf and stack them on the floor.* This shelf is the herbal's now.",
            reply:
              "*She stares at the empty shelf as if you'd given her a room.* “A whole shelf. In the Sovereign's study.” *She sets the first book down on it, very gently.* “I'll keep it tidy. I'll press them in order. Fevers on the left.”",
            thought: "A shelf in his study with my name on it, near enough. I'm going to visit it more than strictly necessary.",
          },
          {
            tone: "intimate",
            label: "Find the blue flower pressed in your own book",
            prompt: "*In your book of old verses you find a single blue flower, pressed flat on a page about returning home.* This one isn't a specimen.",
            reply:
              "*Her hands find the brush roll and tie it, untie it, tie it again; then she goes very red.* “No. That one's... for you. Blue, because it keeps its colour when it dries.” *She doesn't take it back.* “I chose the page on purpose. Don't read it aloud. Please.”",
            thought: "He found it before I was ready. I'm never ready. It's all right. He held it like it was alive.",
          },
        ],
      },
      {
        stage: 2,
        title: "Asleep in the Fever Beds",
        scene:
          "*At noon you find Lin Yue asleep in the physic garden, curled against the sun-warmed wall of the fever beds, a trowel in one hand and soil on her cheek.* *A bee is investigating her hair ribbon. She has not noticed.*",
        options: [
          {
            tone: "noble",
            label: "Shade her with your sleeve and let her sleep",
            prompt: "*You sit beside her, shoo the bee, and hold your sleeve over her face against the sun.*",
            reply:
              "*She wakes an hour later under your sleeve and blinks up at you.* “How long...” *She sees the angle of the sun.* “You sat there all this time? Your arm must be dead.” *She takes it and rubs the feeling back in, healer first, girl second.*",
            thought: "I woke up in his shadow. I'd like to do that again. On purpose, next time.",
          },
          {
            tone: "charm",
            label: "Wake her by asking a plant's name",
            prompt: "*You crouch and whisper in her ear:* What's the one with the purple bells?",
            reply:
              "“Foxglove, don't touch it, it stops hearts,” *she says, sitting bolt upright before she is properly awake.* *She looks around, finds you grinning, and swats your arm with the trowel.* “That's cheating. You know I'd answer that from my grave.”",
            thought: "From my grave. I said it as a joke. I can say it as a joke now. When did that happen?",
          },
          {
            tone: "intimate",
            label: "Lie down beside her in the warm soil",
            prompt: "*You lie down in the warm earth beside her and close your eyes too.*",
            reply:
              "*She half wakes, finds you there, and burrows into your side without opening her eyes.* “Mm. The Sovereign is lying in the fever beds,” *she mumbles.* “Highly improper. Stay.” *She is asleep again before she finishes the word.*",
            thought: "Soil in my hair, his heartbeat under my ear, bees humming. If there's a better medicine, I haven't drawn it yet.",
          },
        ],
      },
      {
        stage: 2,
        title: "Honey Attracts Wasps",
        scene:
          "*Lin Yue is weeding very hard near the spot where {other} brought you honeyed tea on the terrace this morning.* “I noticed the honey,” *she says, without looking up.* “Purely medically. Honey attracts wasps. And she laughed at everything you said. That attracts... other things.”",
        options: [
          {
            tone: "charm",
            label: "Ask if the healer is jealous",
            prompt: "Is the physician of Cloudpeak jealous? Should I take her pulse?",
            reply:
              "*She stabs a weed.* “My pulse is perfectly normal.” *You take her wrist anyway. It isn't.* *She glares, and then her mouth twitches.* “...Fine. A little fast. Write it down, then. ‘Mild jealousy, self-limiting, cured by the Sovereign sitting in the dirt with her.’”",
            thought: "He made me write my own diagnosis. I wrote it in the herbal, in the margin, very small. The weeds won't tell.",
          },
          {
            tone: "noble",
            label: "Sit and weed beside her until it passes",
            prompt: "*You kneel in the next row and start pulling weeds beside her, saying nothing.*",
            reply:
              "*For a while there's only the sound of roots coming out of soil.* *Then her shoulder bumps yours.* “I know it's silly. She was only being kind.” *A pause.* “But you came out here to weed with me, and you didn't bring the tea. That's the cure. I'm cured.”",
            thought: "He didn't argue. He just came and knelt in the dirt. I can't stay cross at a man with mud on his knees.",
          },
          {
            tone: "villain",
            label: "Offer to have the honey jar mysteriously disappear",
            prompt: "Shall I have the honey jar disappear? Wasps can't be too careful.",
            reply:
              "*She tries very hard to look disapproving.* “That's petty. That's beneath a Sovereign.” *She smooths her sleeve.* “...Leave the honey. Just make sure the next pot of tea comes from my sickroom.” *She finally laughs.* “Mine's bitter. You drink it anyway. That's how I know.”",
            thought: "He'd have done it, too. I don't want that. I only wanted to know he would.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "The Bones of His Shoulder",
        scene:
          "*You wake at dawn to the scratch of a brush. Lin Yue is sitting cross-legged at the foot of the bed in your inner robe, sleeves past her fingertips, drawing your bare shoulder.* “Don't move. I need the collarbone, for the anatomy chapter.” *A pause.* “That's a lie. There isn't an anatomy chapter. Don't move anyway.”",
        options: [
          {
            tone: "intimate",
            label: "Ask her to come and examine it closer",
            prompt: "A healer should study from life, not from across the bed. Come and examine it properly.",
            reply:
              "*She sets the brush down, slowly, and crawls up the quilt to you.* “From life,” *she agrees, and presses her lips to your collarbone, then a little lower.* “For accuracy, husband. I'm very thorough.” *The drawing slides off the bed and is not finished until noon.*",
            thought: "I used to blush at the word ‘wife’. Now I draw my husband's collarbone at dawn and then get distracted. Growth.",
          },
          {
            tone: "charm",
            label: "Hold perfectly, dramatically still",
            prompt: "*You freeze like a temple statue, chin lifted, nostrils flared nobly.*",
            reply:
              "*She bursts out laughing and smears the ink.* “Stop it! Now your collarbone looks like a hero's!” *She tears the page in half, giggling, and starts again.* “Normal. Be normal. You're impossible to draw when you're being a statue.”",
            thought: "Our second morning page is ruined and I'm keeping both halves. That's what this book is really for, I think.",
          },
          {
            tone: "noble",
            label: "Ask to see what she's drawn",
            prompt: "Let me see it. I want to see what you see.",
            reply:
              "*She hesitates, then turns the page around.* *It is your shoulder, and the old scar from the lotus rites, drawn with more care than any herb.* “I draw it every few weeks,” *she admits.* “To see that it's still healing.” *Very softly:* “It is. You are.”",
            thought: "He took a lightning bolt for me. I'm going to watch that scar fade for the rest of our lives, one drawing at a time.",
          },
        ],
      },
      {
        stage: 4,
        title: "Past the Third Watch",
        scene:
          "*It is past the third watch and Lin Yue is still at the proofs, a lamp burned down to a stub, ink on her chin.* “Five more pages,” *she says, before you can open your mouth.* “And don't you dare tell a healer to rest. That's my line. I've said it to you a hundred times.”",
        options: [
          {
            tone: "noble",
            label: "Take the proofs and read them to her",
            prompt: "*You pull the stack toward you.* Then lie down and close your eyes. I'll read them aloud. You tell me what's wrong.",
            reply:
              "*She opens her mouth to argue and finds she is already lying down.* *You read; she corrects a dose with her eyes shut, then a stroke order.* *By page four she is asleep, murmuring ‘thinner root’.* *In the morning page five has your corrections on it, in red, and they are right.*",
            thought: "He finished my work in my voice. I was cross for one breath and grateful for the rest of the day.",
          },
          {
            tone: "charm",
            label: "Bargain: one page for one kiss",
            prompt: "One page, then one kiss. Your terms, physician.",
            reply:
              "*She narrows her eyes.* “That's not a bargain, that's a bribe.” *She finishes a page. She claims her kiss.* *She finishes another. By the third she has stopped finishing pages and is simply collecting.* “All right,” *she sighs into your collar.* “You win. Don't tell anyone how.”",
            thought: "I've been out-negotiated by the cheapest trick in the world. It wasn't cheap at all.",
          },
          {
            tone: "villain",
            label: "Blow the lamp out without a word",
            prompt: "*You lean over and blow the lamp out.*",
            reply:
              "*Total darkness.* “...{name}.” *A long, offended silence.* “That was tyranny.” *Then a sigh, and the scrape of a chair, and her arms around your waist in the dark.* “Fine. Tyrant. But you're carrying me. My legs are asleep.”",
            thought: "I was furious for exactly as long as it took him to lift me. I'm a very weak-willed rebel.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "The Hollow After",
        scene:
          "*That night you find her sitting on the stone edge of the empty bed in the physic garden, the second volume open on her knees, every page blank.* “It's strange. I thought I'd feel finished.” *She runs a thumb over the empty page.* “I feel like the morning after a fever breaks. Light. A little hollow.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the hollow is room for the next one",
            prompt: "That's what a long life feels like from the inside. The hollow is room for the next volume.",
            reply:
              "*She thinks about that seriously, the way she thinks about doses.* “Room.” *She closes the blank book, gently, as if it might bruise.* “I've never had room before. I always had to hurry.” *She leans her head on your shoulder.* “I'll start tomorrow. Slowly.”",
            thought: "Room. He's right. I've never once in my life had room. I'm going to fill it so carefully.",
          },
          {
            tone: "charm",
            label: "Suggest volume two begins with his collarbone",
            prompt: "Begin volume two with something easy. I know a collarbone that sits very still.",
            reply:
              "*She laughs, and the hollow goes out of it.* “It does not sit still. It's the worst-behaved collarbone in the Nine Provinces.” *She uncaps her brush anyway.* “Fine. Page one. ‘A specimen of no medical value, found loitering in the physic garden at night.’”",
            thought: "He made me laugh on the night I needed it. That's the first entry. I'll draw the herbs after.",
          },
          {
            tone: "intimate",
            label: "Sit with her in silence until the stars come",
            prompt: "*You sit down beside her on the cold stone and put your arm around her, and say nothing at all.*",
            reply:
              "*The stars come out over the terraces one by one.* *When the last lamp on the terraces is out she says, very quietly:* “Thank you for not saying anything wise.” *She tucks her cold hands inside your robe.* “I just wanted someone to sit in the hollow with me. You did.”",
            thought: "Some patients need medicine. Some need someone to sit by the bed. I didn't know I was the second kind tonight. He did.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "Reading Lessons",
        scene:
          "*In the sickroom the kitchen boy who weeds the physic garden is sounding out characters from the herbal, one finger under each.* *Lin Yue stands over him with her arms folded, not helping.* “No. Read it again. If you get that dose wrong someday, somebody's grandmother dies. Again.”",
        options: [
          {
            tone: "noble",
            label: "Wait at the door until the lesson ends",
            prompt: "*You lean in the doorway and wait, quietly, until the boy reads the line right.*",
            reply:
              "*When he gets it, she ruffles his hair and sends him off with a sweet.* *Then she sees you, and flushes.* “I was very strict, wasn't I.” *She tucks the herbal under her arm.* “Someone has to be. My teacher was strict with me. It's the kindest thing anyone ever did for my hands.”",
            thought: "He saw me be hard. He didn't look disappointed. He looked proud. I'm going to be strict forever now.",
          },
          {
            tone: "charm",
            label: "Ask if the Sovereign may join the class",
            prompt: "Is there room for one more student? I'm told I'm a terrible patient. Perhaps I'd be a better pupil.",
            reply:
              "*The boy gapes. Lin Yue, without missing a beat, points at the stool beside him.* “Sit. Page three. Read.” *You read. She corrects your tone on the second character.* *The boy is going to tell the whole kitchen, and she knows it, and she is glowing.*",
            thought: "I corrected the Sovereign's reading in front of a kitchen boy. The Script would have a fit. I hope it saw.",
          },
          {
            tone: "villain",
            label: "Tell the boy the healer once poisoned a whole hall",
            prompt: "Pay attention, boy. She once put bitterroot in the soup and poisoned the entire dining hall. On purpose, some say.",
            reply:
              "*The boy's eyes go huge. Lin Yue goes scarlet.* “It was an accident! It was mislabelled!” *She turns on the boy.* “...But yes. That's what happens when you don't read carefully. Page three. Again.” *Behind his back she mouths at you: ‘Thank you. Wretch.’*",
            thought: "He used my worst day as a lesson, and it worked better than any lecture. I'll forgive him. Eventually. Tonight, probably.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "A Tree for When We're Old",
        scene:
          "*Lin Yue is on her knees outside your shared rooms, planting a ginkgo sapling no taller than her hand.* “It won't fruit for twenty years. I'll be nearly forty.” *She pats the soil down and squints up at you.* “And you'll look exactly the same, which is very unfair to your wife.”",
        options: [
          {
            tone: "intimate",
            label: "Promise to grow old with her, in every way that counts",
            prompt: "Then I'll grow old the only way I can: by watching you, every day, until the tree fruits.",
            reply:
              "*She sits back in the dirt and looks at you for as long as it takes to roll a bandage.* “That's a terrible promise. I'm going to make you keep it.” *She pulls you down by your collar and kisses you there in the soil, slow, until her muddy hands have ruined your robe.* “Twenty years, husband. Start now.”",
            thought: "Twenty years of mornings. Then twenty more. I used to count days I had left. Now I count trees.",
          },
          {
            tone: "charm",
            label: "Offer to grow a single grey hair, for fairness",
            prompt: "For fairness, I'll grow one grey hair. Right here. You may inspect it yearly.",
            reply:
              "*She giggles helplessly into her muddy sleeve.* “One grey hair. How generous.” *She reaches up and tucks a strand behind your ear, considering.* “On the left, please. Near the temple. I'll draw it in volume seven.”",
            thought: "I'm going to be a wrinkled old physician scolding a husband who looks thirty. I find I don't mind in the least.",
          },
          {
            tone: "noble",
            label: "Kneel and help her plant the second one",
            prompt: "*You take the second sapling from the basket and kneel beside her.* One tree is lonely. Plant two.",
            reply:
              "*She watches you dig, very quietly.* “Ginkgo need a pair to fruit. A male and a female.” *Her hands find the hem of her apron.* “I only brought the second one in case. I didn't dare ask.” *She presses the soil around both, side by side.* “There. Now they'll fruit together.”",
            thought: "I didn't tell him about the pair. He just knelt down and planted it. Some things you don't have to explain to your husband.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "The Empty Bed Isn't Empty",
        scene:
          "*Lin Yue drags you down to the physic garden before breakfast, still in her sleeping robe, hair unbound.* *In the bed marked ‘The one I haven't found yet’, something has come up overnight: two pale leaves, a stem with a faint blue vein.* “I didn't plant it,” *she whispers.* “I don't know what it is. {name}, I don't know what it is!”",
        options: [
          {
            tone: "noble",
            label: "Tell her the empty bed did its work",
            prompt: "You left a place open for something you didn't know yet. It came. That's what the bed was for.",
            reply:
              "*She kneels and looks at it with both hands pressed to her mouth.* “It came,” *she repeats.* *She takes out her brush right there, in her sleeping robe, and starts the first page of something new.* “I'll have to watch it grow for a year before I know. A whole year.” *She sounds delighted.*",
            thought: "A plant I can't name. A year of not knowing. Once that would have frightened me. Now it's the best morning of the spring.",
          },
          {
            tone: "charm",
            label: "Suggest it blew down from the summit orchid",
            prompt: "That blue vein. Perhaps the flower above the clouds sent you a seed, since you were polite enough not to dig it up.",
            reply:
              "*She gasps, delighted, then makes herself frown.* “That's not how seeds work.” *She looks at the vein again.* “...That might be how seeds work. Oh, it might.” *She grabs your sleeve.* “We'll have to go back up and compare. You'll have to carry me again.”",
            thought: "He gave me a story to wonder about for a whole year. Better than a diagnosis. I'll write both in the margin.",
          },
          {
            tone: "intimate",
            label: "Wrap her in your robe against the morning cold",
            prompt: "*You shrug off your outer robe and wrap her in it, kneeling beside her in the dew.*",
            reply:
              "*She leans back into you without looking away from the seedling.* “I used to think my life was a page someone else had already written,” *she says.* “Now look. Something nobody planted.” *She laces her fingers through yours.* “I want to be very old, and still not know everything. With you.”",
            thought: "Still not knowing everything when I'm old. That's the long life I want. The book will never be finished. Good.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "I bought a new brush today, with a wolf-hair tip. I've never owned anything that's meant to last fifty years before.",
        thought: "The brush-seller said ‘it'll outlive you, miss’. I said ‘I hope not’ and laughed. He didn't understand why.",
      },
      {
        stage: 0,
        text: "The sickroom girls asked what the new book is for. I told them it's for when I'm old. They laughed. I didn't.",
        thought: "I've decided to be old. It's the most daring thing I've ever decided.",
      },
      {
        stage: 1,
        text: "The mint you brought escaped its pot and is invading the fever jars. I've decided to let it. It's the only plant on this mountain braver than me.",
        thought: "Braver than me so far. I'm catching up.",
      },
      {
        stage: 1,
        text: "Page twelve smudged when you turned it. I redrew it four times. Then I put the smudged one back. Your thumb is the best part.",
        thought: "Drawn from life. Nothing copied, nothing guessed. His thumbprint counts. I've decided.",
      },
      {
        stage: 2,
        text: "The empty bed is still empty. I went to look at it this morning anyway. I think I'll look at it every morning for the rest of my life.",
        thought: "Every morning for the rest of my life. I wrote that without flinching. A year ago I couldn't.",
      },
      {
        stage: 2,
        text: "A kitchen boy asked to help with the weeding. He pulled up three seedlings and one weed. I've hired him.",
        thought: "He cried when he saw the seedlings. Anyone who cries over a seedling can be taught.",
      },
      {
        stage: 3,
        text: "I keep finding meadow seeds in my sleeves. I've planted all of them. If something strange comes up by the fever beds, it's your fault for making me laugh in the grass.",
        thought: "Nine days. I'd like ninety. Next year.",
      },
      {
        stage: 3,
        text: "I've redrawn your hand eleven times. The bones are right now. I'm keeping all eleven anyway, for accuracy.",
        thought: "Accuracy. That's the word I'm using. Nobody will check.",
      },
      {
        stage: 4,
        text: "The carver sent a note: ‘Tell your little physician the root is the right width now. I checked it against a real one. Don't tell her I checked.’ So I'm telling you.",
        thought: "A stubborn old man checked my root against the earth. That's the best review a herbal can get.",
      },
      {
        stage: 4,
        text: "I fell asleep on the proofs and woke up with page nine printed backwards on my cheek. Please don't come by for an hour.",
        thought: "He'll come by in a quarter of an hour. He'll laugh. I'll let him.",
      },
      {
        stage: 5,
        text: "A letter came from a village I've never heard of. Someone's grandmother read page forty-one and dug up the right root. I'm crying on volume two, so it will have to dry.",
        thought: "Not a hero. A grandmother. Exactly who I hoped.",
      },
      {
        stage: 5,
        text: "Volume two is the lungs. It will take three years. I've started counting them on my fingers, the happy way.",
        thought: "I used to count the other way. I don't even remember the number any more.",
      },
    ],
  },
  // ===================================================================================
  // YE WAN'ER: a company of the women Heaven wrote as cautionary tales
  // ===================================================================================
  waner: {
    title: "A Company of Wicked Women",
    goal: "She dreams of finding every woman Heaven wrote as a cautionary tale and giving each of them a better part than the one she was cast in.",
    opening:
      "*Wan'er arrives at your desk at midnight with her fan closed and a list unrolled across your papers, long enough to spill onto the floor.* “I've been thinking, which you know is dangerous~” *She taps the first name.* “A courtesan on the Qingyun river boats, written as a fox-demon so some passing hero can exorcise her and feel holy. A marquis's daughter written to cancel her engagement and be slapped for it in front of the whole hall. A junior sister written to be jealous, frame the heroine, and be expelled in the rain.” *Her voice goes quiet, the dangerous quiet.* “Heaven writes us by the dozen, {name}. Cheap villainesses. One scene and a moral.” *She leans across the list, close enough to smell of plum wine.* “You can see their threads. I can see what they could be. I want a company of wicked women, darling. Not saved. Saving is dull. Recast.”",
    steps: [
      {
        title: "The Fox on the River Boat",
        ask: "“A courtesan's contract costs more than any hero ever pays. Buy hers, darling, and I'll do the rest beautifully~”",
        need: { kind: "stones" },
        scene:
          "*The madam of the Velvet Lantern boat counts your stones twice, and Wan'er lets her, smiling the smile that makes merchants check their purses.* *The courtesan they call Lantern is nineteen, with painted fox-eyes and a laugh like a dropped cup. Your Fate Sight shows her thread black and very short.* “You've been cast as a fox-demon, sweetling,” *Wan'er tells her, perched on the table.* “Next spring a righteous young Daoist will come aboard, expose you, burn you with a talisman, and write a very bad poem about it.” *Lantern stares at her, then at you.* “...Then I'd like a better poem.” *Wan'er's fan stops.* *She takes the contract from the madam, holds it over the river lamp, and lets Lantern watch it burn.* *Afterwards, on the dark jetty, her fan stays shut the whole length of the planks.* “Did you see her face when it caught? That's the face I made the night you told me about my page.” *She hooks her arm through yours.* “I wanted to see it from the outside. It's even better than I remembered~”",
      },
      {
        title: "A Purse of Her Own",
        ask: "“Rare finds for their hems, darling. A woman with her own treasure is never anyone's lesson again.”",
        need: { kind: "materials", category: "Treasure" },
        scene:
          "*You find Wan'er by lamplight in the east courtyard with three new robes across her knees, sewing your rare finds into the hems one by one, a needle between her teeth.* “Every girl in my company gets a hem like this. Sewn in. No pocket to pick, no chest a husband can lock.” *She knots a thread and bites it off.* “My mother was a marquis's favourite for nine years. When he tired of her, she owned exactly one hairpin. She sold it for my winter coat.” *She says it lightly, the way she says everything that matters.* “I swore no one would ever be able to put me out of a house with nothing in my hands.” *She shakes out the finished robe; it hangs heavy and perfect, and no one would ever guess.* “So. A purse she wears. If she leaves, it leaves with her.” *She glances up at you, and the fan is nowhere in sight.* “You never asked what it was for. You just brought them. Do you know how rare that is, my saint?” *She pricks her finger, swears beautifully, and lets you kiss it better.*",
      },
      {
        title: "A House With Many Doors",
        ask: "“My company needs locked doors, hidden stairs and one very good mirror. Raise the Shadow Hall for us, my saint~”",
        need: { kind: "building", id: "shadow_hall" },
        scene:
          "*The new wing of the Shadow Hall has fourteen doors, and Wan'er has a rule about them.* “No room in my house has only one way out. A woman should never be cornered where she sleeps.” *In the long rehearsal room with the very good mirror, her company is learning to refuse a hero.* *The fox courtesan practises saying ‘No, thank you, I have read your poem’ until it sounds like a door closing. The junior sister, a sullen girl called Fen, practises tearing up a forged letter with a smile instead of tears.* *Then Wan'er claps her hands.* “Now, with a real villain. Darling, you're the hero. Be insufferable.” *You give them a hero: radiant, earnest, certain of his destiny.* *Fen refuses you so coldly that a guard outside drops his spear.* *Wan'er laughs until she has to hold the doorframe.* “Oh, you were awful. Perfectly awful.” *She lowers her voice for you alone.* “Look at them. Last month they were footnotes. Now they're arguing about their blocking.” *A pause, very soft.* “This is the best thing I've ever stolen.”",
      },
      {
        title: "The Engagement That Wasn't Cancelled",
        ask: "“A proud girl is written to be slapped by a boy Heaven loves. Grow strong enough that Heaven blinks first, darling.”",
        need: { kind: "realm" },
        scene:
          "*The betrothal hall of the Qiao family is packed for the scene the Script has promised: the proud Miss Qiao will cancel her engagement to a ‘useless’ young master, and he will reveal his hidden strength and humiliate her before all her kin.* *The boy arrives on cue, glowing with borrowed luck. Then he feels you, standing quietly behind Miss Qiao's chair, and the glow stutters like a candle in a draught. Your new realm sits on the hall like weather.* *Miss Qiao rises before he can speak.* “Young Master, I release you, with my family's warmest wishes for your future.” *She returns his token wrapped in silk.* “I'm told you're destined for greatness. I'd hate to stand in its way.” *His speech, the one Heaven wrote for him, has nobody left to land on. He stands there holding it like a dropped tray.* *From the gallery comes slow, delighted applause: one pair of hands, then a whole row of masked women.* *Wan'er finds you outside afterwards and takes your face in both hands.* “He looked at you, and his luck flinched. I felt it in my teeth.” *She kisses you hard.* “Do that again sometime. For me~”",
      },
      {
        title: "Opening Night Nerves",
        ask: "“Tomorrow my company chooses their own names. Stay with me tonight. I'm not nervous. Stay anyway.”",
        need: { kind: "time" },
        scene:
          "*You find her on the roof of the Shadow Hall after midnight, without her fan, without the purr, knees drawn up under crimson silk.* “I'm not nervous,” *she says at once.* “Directors don't get nervous. They get thoughtful.” *You sit beside her. The tiles are cold. She leans into you by a degree, then another.* “Tomorrow they stand up one by one and say who they've chosen to be. Not the name Heaven gave them. Not the name I'd give them.” *She picks at a thread.* “What if they don't need me after? A good director makes herself unnecessary. I've always hated that rule.” *You stay. You say very little. Somewhere near the fourth watch she falls asleep against your shoulder, and wakes at dawn with the imprint of your collar on her cheek.* *She looks out at the courtyard, where the company's masks are laid out in rows for the evening.* “If they don't need me,” *she says slowly,* “then I did it right.” *A small, wicked smile returns.* “And I'll still have the best seat in the house. Next to you. Don't move, I'm comfortable~”",
      },
    ],
    celebration: {
      title: "The Company Takes a Bow",
      scene:
        "*The courtyard of the Shadow Hall is hung with crimson lanterns, and every elder of Cloudpeak who was invited has come, mostly to make sure nothing catches fire.* *Twelve women in masks stand in a line on the little stage, the river breeze tugging at hems heavy with treasure.* *One by one they step forward, drop their masks, and say the name they have chosen and the part they mean to play.* *The fox courtesan has bought her own boat and calls herself Mistress Lantern, and she will be the one who writes the poems now.* *Miss Qiao keeps her father's ledgers, and three suitors have already learned to fear her abacus.* *Fen, who was written to be expelled in the rain, has chosen the name Rain, and forges seals so well that the sect's archivist has asked to be her student.* *When the last mask falls, the company does not bow to the elders. They turn, all twelve of them, and bow to Wan'er.* *And then they applaud her.* *Wan'er, who has sat in a hundred audiences and judged every one of them, stands frozen at the side of the stage with her fan half open, as if someone has struck her.* *Nobody has ever clapped for her. Not her father. Not his house. Not Heaven, which wrote her one scene and a sword.* *She turns to you, eyes very bright, and says in the quiet, dangerous voice:* “Don't you dare cry before I do.” *Then she seizes your sleeve and drags you up onto the stage beside her.* “The villain takes a bow with his leading lady,” *she announces to the courtyard,* “or nobody goes home.” *You bow together, and the company roars.* *Later, much later, she will tell you it was the best review she has ever received. Right now she only holds your hand very tightly and does not let go.*",
      glyph: "戲",
      boon: "gather",
      boonLabel: "Her company's light fingers",
      painting:
        "Ye Wan'er in crimson silk on a lantern-lit stage in the Shadow Hall courtyard, frozen with her fan half open as twelve unmasked women bow and applaud her, the Sovereign at her side.",
    },
    beats: [
      {
        stage: 0,
        title: "Casting Notes",
        scene:
          "*Wan'er is lying across your bed on her stomach, the list spread in front of her, chewing the end of a brush.* “Rate them for me, darling. Whose page is the most insulting? The fox, the fiancée or the jealous little sister?” *She kicks her heels idly.* “Be honest. I'm deciding whom to steal first.”",
        options: [
          {
            tone: "villain",
            label: "The fiancée: Heaven humiliates her for having taste",
            prompt: "The fiancée. Heaven punishes her for refusing a boy who looked useless. Her only crime was having eyes.",
            reply:
              "*She rolls onto her back, delighted.* “Yes! Punished for good judgement. It's practically a crime against criticism.” *She circles the name twice.* “I'll save her for when you're stronger. Her scene needs a villain behind her chair.”",
            thought: "He picked the one I'd have picked, for the reason I'd have picked it. I hate how much I like that.",
          },
          {
            tone: "noble",
            label: "The fox: she's the closest to the blade",
            prompt: "The fox. Her scene comes first, next spring. Start where the blade falls soonest.",
            reply:
              "*She sits up, and the play goes out of her face for a moment.* “Closest to the blade.” *She looks at the name.* “That's very sensible, my saint. Annoyingly kind.” *She rolls the list up.* “Fine. The fox first. But I'll make it stylish.”",
            thought: "He thinks in deadlines and blades. I think in costumes. Between us we might actually save someone. Recast. I mean recast.",
          },
          {
            tone: "charm",
            label: "Say the worst page was hers, and look how that went",
            prompt: "The worst page was yours. Look what happened to it.",
            reply:
              "*She goes still, then laughs low in her throat.* “Flatterer.” *She pulls you down onto the bed by your sash, list crumpling under you both.* “It's true, though. Mine was the worst. And I tore it out with my teeth~”",
            thought: "He reminded me I'm the proof. Every girl on this list is going to look at me and see it can be done.",
          },
        ],
      },
      {
        stage: 1,
        title: "The Fox Asked About You",
        scene:
          "*Wan'er drapes herself over the back of your chair and steals your tea.* “Lantern asked me today whether the Sovereign of Cloudpeak is truly a villain.” *She sips.* “I told her you're the worst one alive. I said it with enormous pride. I thought you'd want to know~”",
        options: [
          {
            tone: "charm",
            label: "Ask what else she said about you",
            prompt: "And what else did you tell her? You never stop at one line.",
            reply:
              "*She hums, considering.* “That you're patient, terrifying and very good with your hands.” *A sly look.* “She asked which hands. I said both. She went quite pink. I've ruined her already, darling. Isn't it wonderful?”",
            thought: "I bragged about him to a courtesan for an hour. I've become one of those women. I don't care at all.",
          },
          {
            tone: "villain",
            label: "Correct her: tell the fox you're worse than that",
            prompt: "Tell her she was misinformed. I'm considerably worse.",
            reply:
              "*She shivers theatrically, delighted.* “Oh, don't. I'll have to sit down.” *She slides into your lap instead of the chair.* “I'll tell her. She'll be terrified. Then she'll see you carry my sewing basket and won't know what to believe.”",
            thought: "Worse than the worst alive. He said it with a straight face. I'm going to repeat it to everyone I meet.",
          },
          {
            tone: "intimate",
            label: "Ask what she wanted to say instead",
            prompt: "And what did you want to tell her, before you chose the funny answer?",
            reply:
              "*She is quiet for a moment, cup halfway to her lips.* “That you're the only man who ever told me the truth for free.” *She sets the cup down.* “I didn't say that one. It's mine. I don't share it with the company.”",
            thought: "He always hears the line I cut. Every time. I've stopped trying to cut them.",
          },
        ],
      },
      {
        stage: 2,
        title: "Eleven Pricked Fingers",
        scene:
          "*Wan'er is sucking her finger and glaring at a hem.* “I have poisoned men with a hairpin, darling. I have forged a marquis's seal blindfolded. And this needle,” *she holds it up,* “has drawn blood eleven times. It's personal now.”",
        options: [
          {
            tone: "noble",
            label: "Thread the needle for her and hold the hem",
            prompt: "*You sit, take the hem across your knees, and thread the needle for her.* I'll hold. You sew.",
            reply:
              "*She looks at the Sovereign of Cloudpeak holding a hem like a maid, and something in her face goes soft and unguarded.* “...Don't tell anyone,” *she says, sewing.* “Not that you held it. That I liked watching you hold it.”",
            thought: "He held the hem steady for an hour and asked nothing. My mother sewed alone. I wish she could have seen this.",
          },
          {
            tone: "charm",
            label: "Suggest the needle is a rival enchantress",
            prompt: "Clearly the needle is a rival. Small, sharp, and keeps getting under your skin. You two have a lot in common.",
            reply:
              "*She points the needle at you.* “Careful, my saint. I know where your soft spots are.” *She jabs the hem with renewed malice and, for once, hits it.* “There. Defeated. Villainess, one. Needle, eleven. I'm catching up~”",
            thought: "He made it a duel and I won the twelfth round. I'll never admit he did that on purpose.",
          },
          {
            tone: "intimate",
            label: "Kiss each pricked fingertip",
            prompt: "*You take her hand and kiss each pricked fingertip in turn, slowly.*",
            reply:
              "*By the fourth finger she has stopped pretending to be annoyed.* “That's only eight, darling. I said eleven.” *She offers the other hand.* “I've been very brave. I'll need the rest. And possibly a lie-down.”",
            thought: "Eleven wounds, eleven kisses, and the hem never got finished. I'll prick myself on purpose tomorrow.",
          },
        ],
      },
      {
        stage: 2,
        title: "A Hand on His Sleeve",
        scene:
          "*At dinner {other} laid a hand on your sleeve while she laughed. Wan'er watched it with a smile that made a servant drop a tray.* *Now she is sitting on your desk, swinging one foot.* “I'm not jealous, darling. I'm reviewing. Her performance was adequate. The hand lingered half a beat too long. A director notices these things~”",
        options: [
          {
            tone: "charm",
            label: "Ask for the full review",
            prompt: "Go on. The full review. Don't spare her.",
            reply:
              "*She brightens dangerously.* “Act one: competent. Act two: the sleeve. Amateurish. Act three: she'll find a plum blossom on her pillow and wonder all week whether it's poisoned.” *She leans down and kisses you.* “It won't be. Probably. I'm in a good mood~”",
            thought: "He asked for the review instead of telling me to stop. That's why I'll leave the blossom unpoisoned. Mostly.",
          },
          {
            tone: "intimate",
            label: "Put her hand on your sleeve, and keep it there",
            prompt: "*You take her hand and lay it on your sleeve, and cover it with your own.*",
            reply:
              "*The swinging foot stops.* “Oh, that's unfair.” *She doesn't move her hand.* “You're supposed to argue so I can win.” *A long breath, and the smile turns real.* “Fine. Recast. She's an extra. I'm the lead. Keep holding it.”",
            thought: "One touch and the knife in my sleeve went back to sleep. He knows exactly which scene to rewrite.",
          },
          {
            tone: "noble",
            label: "Tell her she has nothing to fear from anyone",
            prompt: "You saw through me on the first night when no one else did. Nobody gets to take that seat.",
            reply:
              "*She taps one red nail against her cup, keeping time to nothing, very quiet.* “The front row,” *she says.* “Mine.” *She slides off the desk into your lap.* “Good. Then I'll be gracious. I'll even compliment her shoes tomorrow. Watch me be gracious, darling. It'll be terrifying.”",
            thought: "The first night on the wall. He remembers it the way I do. Let her touch his sleeve. She'll never have the wall.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "Rehearsal for Two",
        scene:
          "*In your chamber Wan'er has pushed the furniture against the walls and set one lamp on the floor like footlights.* “The company needs to see refusal done properly. So I'm rehearsing.” *She hands you a paper sword.* “You're the righteous hero who's come to slay the seductress. I'm the seductress. Try to slay me, husband. Badly.”",
        options: [
          {
            tone: "intimate",
            label: "Play the hero, and lose beautifully",
            prompt: "*You raise the paper sword, declaim a terrible heroic line, and let her disarm you with one finger.*",
            reply:
              "*The sword flutters to the floor. She walks you backwards to the bed, one step per word.* “The hero. Hesitates. Fatally.” *She pushes you down and straddles you, unbinding her sash.* “And this is the part where the seductress refuses to die on schedule~” *The lamp on the floor is kicked over somewhere in act two.*",
            thought: "I've rehearsed this scene in my head since I was fifteen. It never once ended with me laughing into my husband's mouth.",
          },
          {
            tone: "villain",
            label: "Refuse the role and play the villain instead",
            prompt: "*You drop the paper sword.* No. I'll play what I am. You play the woman who chose him.",
            reply:
              "*Her breath catches.* “Oh, that's a much better script.” *She steps into your arms, and her voice drops to the quiet that sends elders home.* “The villain, and the woman who chose him on the first night.” *She kisses you slowly.* “No rehearsal needed. We've been performing it for years.”",
            thought: "He rewrote my rehearsal in one line. Again. I'm going to marry him again just to make the point.",
          },
          {
            tone: "charm",
            label: "Overact the hero so badly she can't go on",
            prompt: "*You clutch your chest and denounce her in the most pompous voice you own.* Demoness! Heaven itself has sent me!",
            reply:
              "*She lasts three lines before she collapses on the bed in helpless laughter.* “Stop! Stop, you're too good at it! That's exactly how they sound!” *She wipes her eyes.* “I'm stealing all of it for the company. Do it again. Slower. I need to take notes.”",
            thought: "My husband does a perfect insufferable hero. I'm going to make him perform it at every wedding we attend.",
          },
        ],
      },
      {
        stage: 4,
        title: "She Wanted to Ruin Him",
        scene:
          "*Wan'er paces your study, fan snapping open and shut.* “He walked out of that hall with his pride bruised and his destiny intact. That's not an ending, it's an intermission.” *She stops.* “Let me finish him, darling. Something slow and elegant. He was going to slap that girl in front of her grandmother.”",
        options: [
          {
            tone: "noble",
            label: "Tell her the girl's victory is cleaner without it",
            prompt: "If you ruin him, the story becomes about him again. Leave him bruised. Let the night belong to her.",
            reply:
              "*She stops pacing and glares at you.* “That's annoyingly correct.” *The fan closes.* “If I ruin him, the gossips talk about the boy. If I don't, they talk about the girl who made a hero look foolish with one sentence.” *She sighs.* “Fine. Her night. But I'm writing down his name.”",
            thought: "He was right, and I was cross for a whole cup of wine. Then I wasn't. That's new. I used to stay cross for years.",
          },
          {
            tone: "villain",
            label: "Allow it, tastefully: one small ruin",
            prompt: "One small ruin. Something he'll never trace. Then he goes back to being a footnote.",
            reply:
              "*Her smile could cut glass.* “One small ruin. Tasteful.” *She considers.* “His tailor will discover he owes three times what he thinks. Nothing more. He'll spend a season in ugly robes.” *She kisses your cheek.* “You understand me so well it's indecent~”",
            thought: "He gave me a little blood instead of none. That's how I know he's mine and not a saint.",
          },
          {
            tone: "charm",
            label: "Suggest a crueller fate: leave him wondering",
            prompt: "Crueller to do nothing. He'll spend his whole life wondering why Heaven's favourite scene went wrong.",
            reply:
              "*She stops dead, and slowly begins to smile.* “Oh. Oh, that's vicious.” *She sinks into the chair opposite you.* “Every night, staring at the ceiling, replaying it. And nobody to blame.” *She sighs happily.* “Fine. You win. That's the best revenge I've ever been talked out of.”",
            thought: "He talked me out of it by making it worse. I married a poet of cruelty. I'll sleep well tonight.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Among the Dropped Masks",
        scene:
          "*Long after the lanterns have burned down you find her alone on the little stage, sitting among the dropped masks, picking one up and turning it over in her hands.* “Twelve women clapped for me tonight,” *she says, without looking up.* “I didn't know what to do with my face. I've had a face for everything, darling. Not for that.”",
        options: [
          {
            tone: "intimate",
            label: "Sit beside her and say nothing",
            prompt: "*You sit down on the edge of the stage beside her, close, and wait.*",
            reply:
              "*After a while she sets the mask aside and leans into you.* “My father never clapped. Not once. I was the most entertaining child in the house and he never once clapped.” *Her voice is very small.* “Twelve of them. All at once. I think I'll be hearing it for years.”",
            thought: "I told him about my father on the stage, among the masks. It didn't hurt the way it used to. It just sounded old.",
          },
          {
            tone: "charm",
            label: "Applaud her, slowly, alone",
            prompt: "*You stand, step off the stage into the empty courtyard, and applaud her. Slowly. Alone.*",
            reply:
              "*She stares at you, then laughs, then has to hide her face behind the mask she was holding.* “You absurd man.” *She peeks over it.* “Encore,” *she says, unsteadily.* “I didn't get to enjoy it properly the first time. I was too busy panicking.”",
            thought: "An audience of one, in an empty courtyard. The only review I ever wanted, given twice.",
          },
          {
            tone: "noble",
            label: "Tell her it was earned, not given",
            prompt: "That wasn't flattery. You gave twelve women a second act. They paid you in the only coin you'd accept.",
            reply:
              "*She turns the mask over again.* “Earned.” *The word sounds strange in her mouth.* “Everything I ever had, I stole or charmed out of someone.” *She sets the mask down, face up.* “This one I earned. I think I'll keep it on the wall.”",
            thought: "Earned. I've been priced, promised and bought. Never earned. I'll have it engraved on something. Something sharp.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "Fan Lessons",
        scene:
          "*In the rehearsal room six women are learning how to use a fan, and you have been volunteered as the target.* “Flick, snap, and the eyes do the rest,” *Wan'er instructs, circling.* “A fan is a curtain. Open it to reveal. Close it to dismiss.” *She smiles at you sweetly.* “Stand still, darling. They need to practise dismissing a Sovereign.”",
        options: [
          {
            tone: "charm",
            label: "Refuse to be dismissed by any of them",
            prompt: "*You smile pleasantly through every snap of every fan and stay exactly where you are.*",
            reply:
              "*By the sixth failed dismissal the women are giggling helplessly.* “You see the problem,” *Wan'er sighs.* “Some men can't be dismissed. You simply have to keep them.” *She snaps her own fan shut under your chin.* “Lesson over. Out, all of you~”",
            thought: "Six fans and he didn't blink. Then he blinked for mine. They all saw. Good. Let them learn what the lead looks like.",
          },
          {
            tone: "noble",
            label: "Teach them how to read a man who can't be dismissed",
            prompt: "When the fan doesn't work, watch his feet. A man who means harm shifts his weight before he speaks.",
            reply:
              "*The room goes silent. Six women look at your feet, then at Wan'er.* “Well,” *she says, eyes shining,* “the villain has notes.” *She steps aside and gives you the floor.* “Go on, darling. Teach them something useful. I'll stand here and be insufferably proud.”",
            thought: "He taught my girls how to see a knife coming. That's not a lesson. That's a gift I'll never be able to repay.",
          },
          {
            tone: "villain",
            label: "Steal a fan and dismiss Wan'er instead",
            prompt: "*You pluck the nearest fan from a startled hand, snap it open, and dismiss Wan'er with one perfect flick.*",
            reply:
              "*The room gasps. Wan'er's eyebrows rise slowly.* “Oh, you wretch.” *She does not leave. She walks straight into your space and takes the fan from your hand.* “That,” *she tells her company, without looking away from you,* “is how it's done. Notes, everyone. Notes.”",
            thought: "He dismissed me in front of my own company, perfectly. I've never been more insulted or more attracted. Same thing, really.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "Breakfast, Possibly Poisoned",
        scene:
          "*You wake to Wan'er sitting on the edge of the bed in nothing but your outer robe, holding a breakfast tray with great ceremony.* “Congee, plum wine, and a spiced egg,” *she announces.* “One of them is poisoned. A wife has to keep her husband interested~”",
        options: [
          {
            tone: "villain",
            label: "Eat all three without hesitation",
            prompt: "*You eat the egg, drink the wine and finish the congee, holding her gaze the whole time.*",
            reply:
              "*She watches every spoonful with growing delight.* “Not even a flutter. Not even a sniff.” *She sets the tray on the floor and climbs into your lap.* “None of them were poisoned, of course. I just wanted to watch you trust me.” *She kisses the plum wine off your mouth.* “Delicious~”",
            thought: "He ate it all without a glance. A villain trusting a villainess with his breakfast. That's the most romantic thing in the Nine Provinces.",
          },
          {
            tone: "charm",
            label: "Insist she taste each one first",
            prompt: "A loyal wife tastes the food first. All three. I'll wait.",
            reply:
              "*She narrows her eyes, then takes a sip of wine, a bite of egg, a spoon of congee, very slowly, making a performance of each.* “Satisfied?” *She leans in.* “If one was poisoned, we'll die together. Very romantic. Now feed me the rest, husband. I've earned it.”",
            thought: "He made me taste my own breakfast like a court food-taster. I've never enjoyed being suspected so much.",
          },
          {
            tone: "intimate",
            label: "Set the tray aside; breakfast can wait",
            prompt: "*You take the tray from her hands and set it on the floor.* Breakfast can wait.",
            reply:
              "*Her smile turns slow.* “The congee will go cold.” *She lets the robe slide off one shoulder.* “I suppose I'll have to make another one.” *She pulls the quilt over both your heads.* “Possibly poisoned. You'll never know~”",
            thought: "Cold congee and a warm husband. The best breakfast I've ever ruined.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "Letters From the Company",
        scene:
          "*Wan'er is reading letters on your desk with elaborate boredom: one from a river boat, one in a ledger-keeper's tidy hand, one with a seal forged so perfectly it is clearly a joke.* “They write to me every week, darling. About nothing. The weather. Their suitors. Whether plum wine goes with fish.” *She is holding the letters very carefully, as if they might break.* “Like I'm somebody's... I don't even know the word.”",
        options: [
          {
            tone: "noble",
            label: "Give her the word: elder sister",
            prompt: "Elder sister. That's the word. You've become someone's elder sister. Twelve someones.",
            reply:
              "*She opens her mouth to mock it, and can't.* “Elder sister.” *She looks down at the letters.* “In my father's house there were a hundred of us, and not one ever wrote to another.” *She folds them carefully into her sleeve.* “I'll answer all of them. Tonight. Don't wait up. Wait up.”",
            thought: "Elder sister. I'll pretend I hate it. I'll write it on every letter until the ink runs out.",
          },
          {
            tone: "charm",
            label: "Suggest ‘patroness of the arts’",
            prompt: "Patroness of the arts. Very grand. They'll carve you over a theatre door one day.",
            reply:
              "*She preens.* “Patroness. Yes. That's much more dignified than whatever I was feeling.” *She taps the forged seal.* “Rain wants my opinion on her new forgery. I'll tell her it's adequate.” *She smiles to herself.* “It's magnificent. I'll tell her that in a year.”",
            thought: "He gave me a grand word to hide behind. I'll use it in public. The other word is for when I'm alone with the letters.",
          },
          {
            tone: "villain",
            label: "Point out she's now responsible for twelve women",
            prompt: "Do you realise what you've done? Twelve women who'll write to you until you're old. You're responsible now. Forever.",
            reply:
              "*She stares at you in genuine horror, then laughs until she has to lean on the desk.* “Responsible. Me.” *She wipes her eyes.* “You did this on purpose. You let me collect them knowing they'd collect me back.” *She kisses you hard.* “Villain. I'll make you answer half.”",
            thought: "Responsible for twelve women forever. The cruellest trap anyone ever set for me, and I walked in smiling.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "I've crossed three names off the list and added five. Heaven writes faster than I can steal, darling~",
        thought: "Five new girls with one scene each. Heaven is a hack. I've never had so much material.",
      },
      {
        stage: 0,
        text: "If you see a black thread on a woman with a sharp tongue, tell me first. Before any hero gets near her.",
        thought: "He'll tell me. He always tells me. That still surprises me every time.",
      },
      {
        stage: 1,
        text: "Lantern burned the madam's ledger as well. I didn't tell her to. I may cry. I won't.",
        thought: "She took the match out of my hand and lit the second one herself. That's the whole play, right there.",
      },
      {
        stage: 1,
        text: "The fox asked what she owes me. I said ‘a better ending than mine was going to be’. She said that isn't a price. It is.",
        thought: "It's the only price I've ever charged that I'd pay myself.",
      },
      {
        stage: 2,
        text: "I've pricked my finger again. Do not send a physician, my saint. Send yourself.",
        thought: "He'll come. He'll pretend it's about the finger. We both know it isn't.",
      },
      {
        stage: 2,
        text: "Fen forged my handwriting perfectly on her first try. I'm so proud I could poison someone.",
        thought: "I won't poison anyone. I'll buy her a better brush. Same feeling.",
      },
      {
        stage: 3,
        text: "The Shadow Hall has fourteen doors now, and every girl knows all of them. Nobody in my company will ever be cornered~",
        thought: "I was cornered in a marquis's house for twenty years. Fourteen doors. I counted them twice tonight.",
      },
      {
        stage: 3,
        text: "They rehearsed refusing a hero again today. Fen made a guard cry. Promote her.",
        thought: "She didn't even raise her voice. I taught her that. Or she was born with it. Either way: mine.",
      },
      {
        stage: 4,
        text: "Miss Qiao sent the boy's betrothal token back in silk with a note: ‘Wishing you every success. Elsewhere.’ I wrote that line. She improved it.",
        thought: "My student out-wrote me. Ugh. Wonderful.",
      },
      {
        stage: 4,
        text: "His luck wobbled when you stood behind her. I felt it in my teeth. Do it again sometime, for me~",
        thought: "Heaven blinked first. I want to see that every day for the rest of my life.",
      },
      {
        stage: 5,
        text: "Lantern has bought a second boat and named it after me. It's the fastest on the river and it never stops for anyone~",
        thought: "Named after me. A boat that never stops for anyone. She understood me better than I thought.",
      },
      {
        stage: 5,
        text: "I keep hearing the applause when I close my eyes. Very annoying. Don't you dare make it stop.",
        thought: "Twelve women and one villain. The best house I've ever played.",
      },
    ],
  },
  // ===================================================================================
  // SU QINGXUE: the burned border village raised again, with a sword-yard
  // ===================================================================================
  qingxue: {
    title: "The Village Above the Well",
    goal: "She dreams of raising her burned border village again, with a wall, a clean well and a sword-yard where no child will ever have to hide.",
    opening:
      "*Su Qingxue sits down beside you on the Martial Arena steps at dawn, a measured arm's length away, then closer.* “I have made a list. Point one: I have left Azure Peak. Point two: I said I would protect people, and so far I have protected one Sovereign, who does not need it.” *She turns her notebook toward you: a careful map of a border valley, a river, a ring of burned foundations, and a well at the centre, drawn with special care.* “Point three. My village was called Stonewell. Azure Peak’s annals call it Ash Creek, after the stream, because that is how they filed the raid. It burned when I was six. No one rebuilt it; the Alliance said the border was not worth the timber.” *Her voice does not change. Her ears have gone scarlet.* “I want to raise it again, {name}. Houses, a wall, a clean well. A sword-yard where its children learn three forms before they learn to be afraid.” *A breath.* “Not as my protector. As the other half of the plan.”",
    steps: [
      {
        title: "The Road Back to Stonewell",
        ask: "“I have been back once, for an hour, with lotuses for the shrine. I could not stay. Walk the border road with me this time. I would rather not see it alone.”",
        need: { kind: "time" },
        scene:
          "*The border road takes four days on foot, and she will not let you fly it.* “I want to arrive slowly. I left the first time in an elder's arms, asleep, and the last time I came at a run and left at one.” *Stonewell is grass now: knee-high, silvered with frost, the lines of old walls showing through it like bones under skin.* *She walks the village without speaking. Here, a hearthstone. There, a child's clay whistle, cracked. You follow one step behind, as she asked.* *The well is still at the centre. Its lid is the same lid: oak bound with iron, rotted half through, the iron rusted to lace.* *She stands over it until frost has crept a finger's width across the iron. Then she kneels, takes the iron ring in both hands, and lifts it, not to look in, but to draw.* *Below, a long way down, water catches the sky.* “Still clean,” *she says, very quietly.* “Sixteen years, and still clean.” *She lowers the bucket, draws it up, and drinks from her cupped hands. Then she offers you the second handful, as if it were a vow.* “Point four,” *she says, not quite steadily.* “Last time I came to see what was down there. This time I came to drink from it. Write that down, {name}. I want it on record.”",
      },
      {
        title: "Beams for Seven Houses",
        ask: "“Seven families want to come home. They need timber, bamboo or ironwood, straight and seasoned, for seven roofs.”",
        need: { kind: "materials", category: "Timber" },
        scene:
          "*Seven families come back to Stonewell when word goes down the border: the ones who fled the raid and never stopped being refugees.* *The timber arrives on ox-carts, and Su Qingxue, Sword Prodigy of the Nine Provinces, discovers that carpentry is not a sword form.* *She cuts her first beam with the frost blade, flawlessly, to the width of a hair. It is three fingers too short.* *An old woman sitting on a stump laughs until she wheezes.* “Little Xue! You stole my plums when you were five and you still can't measure anything.” *Qingxue goes perfectly still. Then, very formally, she bows.* “Grandmother Fu. I have no memory of the plums. I apologise for them anyway.” *The old woman pats the stump beside her, and the saintess who cut Heaven's red thread sits down obediently and lets herself be scolded for an hour.* *By dusk the first roof frame stands against the sky.* *She comes to stand beside you, sawdust in her hair, and does not brush it out.* “She remembered my name,” *she says.* “Not the Saintess. Little Xue.” *A pause.* “I had forgotten I was ever called that.”",
      },
      {
        title: "A Wall and a Clean Well",
        ask: "“Masons, a well-digger, and the land deed from a prefect who wants paying twice. I have numbered every cost.”",
        need: { kind: "stones" },
        scene:
          "*The prefect of the border county is a soft man who has never sold anything once if he could sell it twice. Qingxue reads him her costs in numbered points until he begs her to stop and signs the deed out of exhaustion.* *Masons raise a waist-high wall of river stone around the village. The well-digger clears the old shaft and lines it fresh.* *The new lid is her design. She has drawn it nine times.* *It is oak bound with bronze, like the old one, but under it, where no one standing outside would ever see, there is a latch.* “It opens from the inside,” *she explains, demonstrating, very matter-of-fact.* “If a child must hide in it again, she will not have to wait for anyone. She will come out when she decides.” *She says it to you the way she would report an inspection.* *Then her hand stays on the latch a moment too long.* *You cover it with yours. She does not look up.* “I waited a whole night,” *she says, at last.* “I did not know whether the footsteps above me were the raiders or someone kind. I could not open it.” *Her fingers turn under yours and hold on.* “Now no one in Stonewell ever will have to wait.”",
      },
      {
        title: "A Ward Over the Valley",
        ask: "“A border ward is only as strong as whoever binds it. Raiders stronger than its anchor walk through. Rise higher first.”",
        need: { kind: "realm" },
        scene:
          "*The ward-stone stands at the mouth of the valley, a grey pillar older than the village, its runes worn smooth by centuries of wind.* “It takes the imprint of the one who binds it,” *Qingxue says.* “The old one was bound by a minor Alliance elder. The raiders were stronger. It meant nothing.” *She looks at you.* “Whatever you are now, it will remember.” *You lay your palm on the stone. Your qi, newly risen, settles into it like a mountain into its roots, and the runes kindle one by one up the pillar until the whole valley mouth hums like a held note.* *Then she puts her hand beside yours.* “I want my frost in it too. Beside yours. The old vow of equals.” *The stone takes her as well: a thin bright braid of cold running through the warm, two swords on one blade.* *She steps back and regards it with her inspector's frown.* “Point one: nobody will burn this village while you live. Point two: you will live a very long time.” *Her mouth curves, almost a smile.* “Point three: I intend to check. Every winter. Personally.”",
      },
      {
        title: "Three Forms Before Fear",
        ask: "“Stonewell's young wardens train with me before the first winter. Raise the Martial Arena so there is room for them all.”",
        need: { kind: "building", id: "martial_arena" },
        scene:
          "*The Martial Arena has never held so many small, solemn people.* *Twenty of Stonewell's children and youths stand in rows on the new sand, wooden swords at their sides, while Su Qingxue walks the lines with her hands behind her back like a general.* “Form one is not an attack. Form one is standing. Most people who die in a raid die because they could not stand. Again.” *She is strict, and exact, and endlessly patient, and the children adore her in the terrified way children adore the strictest teacher.* *In the last row a girl of six is holding her practice sword the way one holds a kitchen knife.* *Qingxue stops. For a long moment she does not move.* *Then she kneels on the sand and corrects the girl's grip, gently, finger by finger, her ears turning scarlet.* “Who taught you, Elder Sister?” *the girl asks.* *Qingxue glances at the stands, where you sit.* “Someone lifted a lid for me once. After that I taught myself.” *She stands.* “You will not have to. That is the whole point of me. Form one. Again.”",
      },
    ],
    celebration: {
      title: "Stonewell Lights Its Hearths",
      scene:
        "*On the first night of winter, smoke rises from twenty-three chimneys in a valley that had none for sixteen years.* *The seven families became fourteen, then twenty-three, as word travelled down the border that a village with a wall, a ward and a sword-yard was taking anyone willing to plant and stand guard.* *Grandmother Fu has been given the house nearest the well, and has already planted plums.* *At dusk the whole village gathers around the well. Twenty young wardens stand in two rows in the sword-yard, wooden swords raised, and perform the first three forms for their families, not quite in unison, perfectly in earnest.* *The six-year-old in the last row holds her sword correctly. Su Qingxue sees it from across the square and has to look away for a moment.* *Then she lifts the new lid, draws the first bucket of winter, and fills a cup for Grandmother Fu, and a second for the smallest warden, and a third, last, for you.* *She does not make a speech. The village waits for one, and she only bows to them, lower than she ever bowed to any elder of Azure Peak.* *Someone starts a drum. The children break ranks. A fire goes up in the square, and an old man begins a song from before the raid that only half the village remembers and the other half learns by the third verse.* *It begins to snow.* *Qingxue comes to stand beside you at the edge of the firelight, snow catching in her hair, and leans her whole weight against your shoulder.* “The Script said I would fall in the snow,” *she says.* “Point one: I am not falling.” *She laces her fingers through yours.* “Point two: I am standing in my own village. Point three: I would like to stay here until the fire burns down, with you, and not count anything at all.”",
      glyph: "井",
      boon: "power",
      boonLabel: "Stonewell's young wardens",
      painting:
        "Su Qingxue at dusk in a snowy border village, handing a cup of water from a newly lidded well to a small girl with a wooden sword, while young wardens hold their forms in the square and hearth-smoke rises behind them.",
    },
    beats: [
      {
        stage: 0,
        title: "Point Four Is Classified",
        scene:
          "*Qingxue's notebook lies open on the arena bench: ‘Stonewell. Point one: timber. Point two: masons. Point three: a well-digger.’ Point four has been written, scratched out, and written again.* *She sits down on it the moment she sees you looking.* “Point four is classified, {name}.”",
        options: [
          {
            tone: "charm",
            label: "Guess what point four says",
            prompt: "Let me guess. ‘Point four: bring the Sovereign. He is useful for lifting things.’",
            reply:
              "*Her ears go scarlet.* “...It does not say ‘useful’.” *She does not move off the notebook.* “It says something more accurate. I scratched it out because it was not suitable for an official document.” *A pause.* “I wrote it again because it was true.”",
            thought: "Point four: ‘He comes. Not because I need him. Because I want him to see it.’ He will never read it. He already knows.",
          },
          {
            tone: "noble",
            label: "Tell her to keep it until she's ready",
            prompt: "Keep it, then. Show me when the village stands.",
            reply:
              "*She studies you, frowning, as if you've made an unexpected move in a spar.* “You are not curious?” *You admit you are.* “Good,” *she says, satisfied, and finally stands, notebook tucked firmly under her arm.* “Curiosity builds discipline. You will see it when Stonewell has a roof. Not before.”",
            thought: "He let me keep it. I wanted him to ask twice. I am inconsistent today. It is the village. It makes me six again.",
          },
          {
            tone: "villain",
            label: "Steal it out from under her with a flick of qi",
            prompt: "*A breath of qi, and the notebook slides from beneath her into your hand.*",
            reply:
              "*She is on her feet and has the frost blade half drawn before you can open it.* “{fullName}.” *You hand it back unopened. She snatches it, glaring.* “That was a disgraceful technique.” *Her mouth twitches.* “Teach it to me. Tomorrow. At dawn.”",
            thought: "He stole it and gave it back unread. I am furious and I want the technique. Both at once. Very irregular.",
          },
        ],
      },
      {
        stage: 1,
        title: "A Splinter of the Old Lid",
        scene:
          "*On Qingxue's sword rack, between her frost blade and its spare, lies a dark sliver of rotten oak with a curl of rust still clinging to it.* *She sees you notice it.* “It is not sentimental. It is a reference sample. For the new lid.”",
        options: [
          {
            tone: "noble",
            label: "Tell her it deserves its place there",
            prompt: "It held you safe for a whole night. It's earned a place beside your swords.",
            reply:
              "*She turns the splinter in the light, once each way, the way she inspects an edge.* “It held. It did not open. Both are true.” *She straightens it on the rack by a hair.* “Very well. It is sentimental. I am permitted one sentimental object.” *A glance.* “Two. You count.”",
            thought: "Two sentimental objects. A rotten splinter and a Sovereign. I would not trade either.",
          },
          {
            tone: "charm",
            label: "Ask how many reference samples she keeps",
            prompt: "And the plum blossom pressed in your third notebook? Also a reference sample?",
            reply:
              "*The whetstone stops mid-stroke. Then she goes very cold.* “Who told you about the plum blossom.” *You say nothing. Her ears burn.* “...It is a reference sample. For a different project.” *She turns firmly back to her sword.* “That project is also classified.”",
            thought: "He knows about the blossom. Of course he knows. He knows everything, and is kind about it, which is worse.",
          },
          {
            tone: "intimate",
            label: "Hold her from behind and look at it with her",
            prompt: "*You come up behind her and wrap your arms around her waist, and look at the splinter with her.*",
            reply:
              "*She stiffens for one breath, out of sixteen years' habit, and then leans back into you.* “I used to dream of that lid,” *she says.* “Every night for a year. Then I stopped dreaming of anything.” *Her hands rest over yours.* “Last night I dreamed of the new one. It opened.”",
            thought: "I dreamed of a lid that opened. I told him. I have never told anyone a dream. It was easier than drawing a sword.",
          },
        ],
      },
      {
        stage: 2,
        title: "Carpentry Is Not a Sword Form",
        scene:
          "*You find Qingxue in the timber yard at dusk, crouched over a single joint she has been cutting for three hours, a measuring cord in her teeth.* “It is a mortise and tenon,” *she says around the cord.* “It must be perfect. If it is not perfect, a roof falls on a family.”",
        options: [
          {
            tone: "charm",
            label: "Point out the carpenters finished six already",
            prompt: "The village carpenters have finished six of these since noon. They seem to have survived.",
            reply:
              "*She takes the cord out of her mouth and glares at you.* “The carpenters are not trying to be perfect.” *She looks at her joint. She looks at their six.* “...Theirs are also correct. Theirs are merely faster.” *She sighs.* “Do not tell Grandmother Fu.”",
            thought: "Three hours on one joint. It is the best joint in Stonewell. Nobody will ever see it. I will know.",
          },
          {
            tone: "noble",
            label: "Crouch beside her and hold the beam steady",
            prompt: "*You crouch beside her and hold the beam steady without a word.*",
            reply:
              "*With the beam still, the last cut takes a single breath.* *The tenon slides home with a perfect wooden sound.* *She sits back on her heels and looks at it, and then at you, and something in her face eases.* “Two pairs of hands,” *she says.* “I keep forgetting that is permitted.”",
            thought: "I tried to do it alone for three hours. He held the beam and it took one breath. There is a lesson there. I will number it later.",
          },
          {
            tone: "villain",
            label: "Cut it for her in one stroke",
            prompt: "*You draw a finger along the beam, and qi cuts the joint clean in one stroke.*",
            reply:
              "*She stares at the perfect joint, then at you, outraged.* “That was mine.” *She picks up the beam and examines your cut with professional fury.* “...It is flawless. I hate it.” *She hands you the next beam.* “Do the other thirty-nine. Then I will forgive you.”",
            thought: "He stole my joint and then made thirty-nine more. I am going to pretend to be angry until supper.",
          },
        ],
      },
      {
        stage: 2,
        title: "Mistimed Applause",
        scene:
          "*{other} watched this morning's dawn duel and applauded when you won, and only when you won.* *Qingxue is cleaning her blade with unusual force.* “Point one: the applause was mistimed. Point two: my riposte in the fourth exchange was better and went unremarked. Point three: she stood too close to you afterwards.”",
        options: [
          {
            tone: "noble",
            label: "Agree her fourth riposte was the best of the day",
            prompt: "The fourth exchange. You came under my guard from the left. It was the best stroke of the morning.",
            reply:
              "*The cleaning cloth slows.* “You noticed.” *She sheathes the blade.* “Then point two is withdrawn.” *A pause.* “Point three stands. But I will judge it less harshly, since the only opinion that matters was correct.”",
            thought: "He named the exchange and the angle. He was watching my sword, not the applause. Point three can stay unpunished.",
          },
          {
            tone: "charm",
            label: "Ask if the Saintess is jealous",
            prompt: "Su Qingxue. Are you jealous?",
            reply:
              "*She looks at you as if you have proposed a duel with spoons.* “Jealousy is an undisciplined emotion.” *She rubs at a spot on the blade that is already clean.* “...Point four: yes. A small amount. It will pass.” *She steps into you and rests her forehead against your shoulder.* “It is passing. Stand still.”",
            thought: "I admitted it out loud, in points. It is still undisciplined. It is also gone. He is very efficient.",
          },
          {
            tone: "villain",
            label: "Offer a rematch, for her alone to watch",
            prompt: "Then tomorrow we duel again, behind closed doors. No audience. You may applaud whomever you like.",
            reply:
              "*Her eyes narrow, interested.* “Closed doors. No audience.” *She considers it in the manner of a tactician.* “Then I will win, and nobody will applaud you at all.” *A very faint smile.* “I accept. Bring a towel. You will need one.”",
            thought: "A private duel. I will win. Then I will make him lose again, differently. I have already planned the second part.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "Entry Forty: Husband",
        scene:
          "*Her notebook is open on the pillow when you come to bed. Entry forty reads: ‘Husband. Warm. Snores faintly. Requires further observation.’* *Qingxue, coming in from the washroom with her hair unbound, sees what you are reading and stops dead.*",
        options: [
          {
            tone: "intimate",
            label: "Offer yourself for further observation",
            prompt: "Then observe. I'll hold very still.",
            reply:
              "*Her ears go scarlet; her voice does not.* “That is a very irregular proposal.” *She takes the notebook from your hands, closes it, sets it on the floor, and climbs onto the bed over you, deliberate as a stance.* “Point one: close your eyes. Point two: hold still.” *She does not get to point three for some time.*",
            thought: "Further observation was conducted. Results: classified. Recommended frequency: nightly. I wrote that down at dawn.",
          },
          {
            tone: "charm",
            label: "Dispute the snoring",
            prompt: "I do not snore. I demand a correction to the official record.",
            reply:
              "*She folds her arms.* “You snore faintly, on the left side, between the second and third watch. I have observed it on forty-one occasions.” *She sits on the bed.* “The entry stands. However.” *She takes the brush and adds: ‘Not displeasing.’* “There. A correction.”",
            thought: "Forty-one observations. I did not tell him I lie awake to listen. That would be point five, and point five does not exist.",
          },
          {
            tone: "noble",
            label: "Close the notebook without reading further",
            prompt: "*You close the notebook gently and set it on her side of the bed.* Your observations are yours.",
            reply:
              "*She stands in the doorway a moment longer, then crosses the room and opens it again, to entry forty, and hands it to you.* “Read it. I wrote it to be read by one person.” *She sits beside you while you do.* “I have never had a husband to observe. I want to be accurate.”",
            thought: "He closed it out of respect. I opened it out of trust. That is the whole of us, in two gestures.",
          },
        ],
      },
      {
        stage: 4,
        title: "Every Winter in Stonewell",
        scene:
          "*Qingxue lays a schedule on your desk.* “When the village is finished, I will spend every winter there as its warden. Four months. The young wardens need a teacher through the raiding season.” *She says it as a settled fact.* “I am informing you. I am not asking.” *Her jaw is set, and she will not quite look at you.*",
        options: [
          {
            tone: "noble",
            label: "Tell her to go, and that you'll come to her",
            prompt: "Go. Stonewell needs you in winter. And Stonewell has a road; I know the way.",
            reply:
              "*Her jaw loosens.* “You will come?” *She looks down at the schedule.* “I had prepared nine arguments. You have made all of them unnecessary.” *She picks up the brush and adds a line: ‘Visits: frequent.’* “I was afraid you would ask me not to go, and that I would agree.”",
            thought: "Nine arguments, unused. He let me go and promised to follow. That is not the same as being left. I know that now.",
          },
          {
            tone: "charm",
            label: "Ask for the nine arguments anyway",
            prompt: "You've prepared arguments. I can tell by your jaw. Let me hear them. All of them.",
            reply:
              "*She hesitates, then reads them out in points, firmly.* *By argument six she is no longer firm. By argument nine she sets the paper down.* “Point ten,” *she says quietly.* “I do not want to be away from you for four months. I wanted you to make me stay, so I would not have to choose.” *You tell her what you think. She listens.* “Two months. And you come for the solstice.”",
            thought: "I argued against myself and lost. We settled on two months and the solstice. That is a better plan than either of ours.",
          },
          {
            tone: "villain",
            label: "Point out she's informing, not asking, out of fear",
            prompt: "You're informing me because you're afraid of what I'd say if you asked.",
            reply:
              "*Frost feathers across the tabletop between you.* “That is an unkind thing to say.” *The frost stops a finger short of your hand.* “...It is also correct.” *She sits down opposite you.* “Very well. I am asking. Will you let me go?” *You tell her yes. The frost goes out of her shoulders all at once.* “You could have said that first.”",
            thought: "He made me ask instead of inform. I hated it. It was right. I will never again tell him a thing I am afraid to ask.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Snow on Twenty-Three Roofs",
        scene:
          "*Long after the fire in Stonewell's square has burned to embers, Qingxue is still standing at the well with her hand on the new lid, snow settling on her shoulders.* *When you come up beside her she says, without turning:* “I keep expecting to wake up under it.”",
        options: [
          {
            tone: "intimate",
            label: "Open the lid together and look in",
            prompt: "*You put your hand over hers on the lid and lift it with her, and look down at the water together.*",
            reply:
              "*Far below, the water holds the two of you and a scatter of falling snow.* “Nobody is down there,” *she says, very softly.* “For the first time, nobody.” *She lets the lid close, gently, and turns into your arms.* “Take me inside. I am cold, and I would like to be warm in my own village.”",
            thought: "Empty. The well is empty and the village is full. I have waited sixteen years to see both at once.",
          },
          {
            tone: "noble",
            label: "Tell her she's the one standing above it now",
            prompt: "You're not under it. You're the one standing above it, with the latch on the inside. That's who you are now.",
            reply:
              "*She thinks about that, the way she thinks about forms.* “Above it.” *She straightens.* “Yes. I am the one who answers the footsteps now.” *She takes your hand.* “Point one: I will remember that. Point two: if I forget, you will remind me.”",
            thought: "The one who answers the footsteps. I will teach that to every child in the sword-yard. It is the only form that matters.",
          },
          {
            tone: "charm",
            label: "Wake her with a snowball",
            prompt: "*You scoop a handful of snow from the well's rim and drop it, very precisely, down the back of her collar.*",
            reply:
              "*She makes a sound no one at Azure Peak has ever heard from her, half shriek, half laugh.* “{fullName}!” *Within a breath she has a snowball of her own, packed with perfect compression.* *It hits you square in the chest.* “There,” *she says, breathless, laughing.* “Now I am certainly awake.”",
            thought: "I laughed out loud in the snow in Stonewell. The last time I made that sound, I was six. I think the village heard. Good.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "A Letter in Numbered Points",
        scene:
          "*A letter arrives from Stonewell in a large, wobbly child's hand, and Qingxue reads it to you at breakfast with enormous gravity.* “‘Point one: I can stand. Point two: Grandmother Fu says the Sovereign is too pretty to be a villain. Point three: when are you coming back. Point four: bring him.’”",
        options: [
          {
            tone: "charm",
            label: "Ask for a ruling on point two",
            prompt: "I'd like an official ruling on point two.",
            reply:
              "*She looks up from the letter and studies your face with the full rigour of an inspection.* “Point two is factually accurate and strategically irrelevant.” *Her ears go pink.* “I will tell Grandmother Fu that you were informed and became insufferable.”",
            thought: "Factually accurate. I said it aloud, at breakfast, with a straight face. Sixteen years of discipline, undone by a six-year-old's letter.",
          },
          {
            tone: "noble",
            label: "Answer point four in your own hand",
            prompt: "*You take the brush and write beneath the child's lines: ‘Point five: he is coming.’*",
            reply:
              "*She reads your line and goes quiet in the way she does when something matters.* “She will show it to the whole village.” *She folds the letter carefully.* “She will keep it under her pillow. I would have.” *A pause.* “I am keeping the copy.”",
            thought: "Five words from him, and a little girl in Stonewell will sleep happy for a month. He has no idea what his handwriting is worth there.",
          },
          {
            tone: "villain",
            label: "Note she's taught a whole village to number things",
            prompt: "You realise what you've done. In ten years the entire border will speak in numbered points.",
            reply:
              "*She considers this with clear satisfaction.* “Point one: good. Point two: precise people are hard to deceive. Point three: nobody will ever lie to Stonewell again without being itemised.” *She butters her bun.* “I have conquered the border, {name}. With lists. Be afraid.”",
            thought: "A whole village that counts its points. No Script will slip a lie past them. That was not the plan. It is a better plan.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "Dawn Duel, Married Rules",
        scene:
          "*The dawn duel ends with her blade at your throat and your hand at her waist, both of you breathing hard on the frosted sand.* “I win,” *Qingxue says.* “The loser obeys. Those are the rules.” *She does not lower the sword.* “But we are married now, so I have revised them.”",
        options: [
          {
            tone: "intimate",
            label: "Ask for the revised rules",
            prompt: "Tell me the new rules, wife.",
            reply:
              "*Her ears go scarlet at the word; the blade does not waver.* “Point one: the loser obeys. Point two: the winner may choose to lose as well.” *She drops the sword on the sand and kisses you, hard, with frost still on her lips.* “I am choosing,” *she murmurs.* “Carry me home. Slowly.”",
            thought: "I revised the rules so that both of us win. It is not regulation. It is marriage. I approve.",
          },
          {
            tone: "charm",
            label: "Point out your hand is on her waist",
            prompt: "Your blade is at my throat. My hand is at your waist. I'd call that a draw.",
            reply:
              "*She glances down at your hand, then up at you, considering it as a technical matter.* “...A draw.” *She sheathes her sword.* “In a draw, both parties obey each other.” *A faint smile.* “That is going to be very complicated. I look forward to it.”",
            thought: "A draw. We will spend the morning negotiating terms. I have already lost several points on purpose.",
          },
          {
            tone: "noble",
            label: "Concede gracefully and ask her command",
            prompt: "*You bow your head against the blade.* I concede. What does the winner command?",
            reply:
              "*She lowers the sword slowly.* “The winner commands,” *she says, and stops, as if she had not prepared this part.* “...The winner commands breakfast together, by the window, without the notebook.” *Very quietly:* “That is all. I only wanted a morning with nothing on it.”",
            thought: "I could have commanded anything. I asked for a morning with nothing in it. He said yes as if it were the grandest prize in the Nine Provinces.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "She Laughs Out Loud Now",
        scene:
          "*From the arena you hear something unfamiliar: Su Qingxue laughing, openly, at something a young warden has said.* *When she sees you at the gate she stops, surprised at herself, a hand halfway to her mouth.* “I did not mean to do that in public.”",
        options: [
          {
            tone: "noble",
            label: "Tell her not to stop on your account",
            prompt: "Don't stop. I'd walk the whole border road again to hear that.",
            reply:
              "*She lowers her hand.* “The road is four days.” *A pause.* “...You would. You walked it once already, one step behind.” *She turns back to the wardens, and when the girl makes the joke again, Qingxue laughs again, on purpose this time, and does not look at you to see whether you are watching.*",
            thought: "I laughed on purpose. In public. Before my students. The saintess would be appalled. I have stopped consulting her.",
          },
          {
            tone: "charm",
            label: "Ask what was so funny",
            prompt: "What did she say? I want to steal it.",
            reply:
              "*She hesitates, then admits:* “She asked whether the Sovereign is very strong. I said yes. She asked whether he is stronger than me. I said, ‘On odd-numbered days.’” *She tries to keep her face straight and fails.* “I made a joke, {name}. I have never made a joke. It worked.”",
            thought: "My first joke, and it was about him. Point one: it was funny. Point two: it was true. Point three: I will make another.",
          },
          {
            tone: "intimate",
            label: "Cross the arena and kiss her in front of everyone",
            prompt: "*You cross the sand, take her face in your hands, and kiss her in front of all twenty wardens.*",
            reply:
              "*The wardens erupt.* *She stands perfectly rigid for one breath, then melts against you, sword arm and all.* *When she pulls back her whole face is scarlet.* “That was extremely undisciplined,” *she says, to the arena at large.* “Form one. Again. Nobody saw anything.”",
            thought: "Twenty children saw the Sovereign kiss their teacher. Stonewell will know by nightfall. I find I want it to.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "Point one: I have drawn the map eleven times. Point two: the well is always at the centre. Point three: I do not know why I am telling you this. That is untrue. I do.",
        thought: "Because he is the only one I want to tell. That is point four. It stays in the notebook.",
      },
      {
        stage: 0,
        text: "I have written to no one at Azure Peak about the village. They do not get to know. You do.",
        thought: "Sixteen years of reporting everything to them. The first thing truly mine, and I gave it to him first.",
      },
      {
        stage: 1,
        text: "The road was shorter than I remembered. I was six; everything was far. I am writing this down so I remember that it is not far any more.",
        thought: "Four days. I used to think it was the end of the world.",
      },
      {
        stage: 1,
        text: "I kept a splinter of the old lid. It is on my sword rack. If you mention it in front of anyone, I will deny it, coldly.",
        thought: "He will not mention it. He will look at it, every time he passes. That is worse. That is better.",
      },
      {
        stage: 2,
        text: "Grandmother Fu insists I stole her plums when I was five. I have no memory of this. I have apologised anyway. She gave me more plums.",
        thought: "Little Xue. Nobody alive called me that, until today.",
      },
      {
        stage: 2,
        text: "I cut forty beams today. Thirty-nine were correct. The fortieth I gave to the children to carve their names in. That was not in the plan. It was better than the plan.",
        thought: "I am learning to leave room in plans. He does it constantly. It is very annoying and very effective.",
      },
      {
        stage: 3,
        text: "The well-digger struck water at forty feet. It is cold and sweet. I drank three cups and wept slightly, which is not to be recorded.",
        thought: "Recorded anyway. Here. Privately.",
      },
      {
        stage: 3,
        text: "The new lid opens from the inside. I tested it myself, from inside the well. Do not tell anyone the Sword Prodigy sat in a well.",
        thought: "It opened. I climbed out by myself. I sat on the rim after, until my hands stopped shaking.",
      },
      {
        stage: 4,
        text: "The ward hums at night like a held note. I put my hand on it and felt you there. I am not ashamed of that.",
        thought: "His warmth and my frost, braided into stone. It will outlast us both. Good.",
      },
      {
        stage: 4,
        text: "Point one: raiders' scouts came to the valley mouth last night and turned back. Point two: they did not know why. Point three: I did.",
        thought: "The first raid that never happened. I will light a lamp for it every year.",
      },
      {
        stage: 5,
        text: "The children of Stonewell have started calling me Elder Sister Frost. I have decided to allow it.",
        thought: "I pretended to consider it for a whole day. I decided in a breath.",
      },
      {
        stage: 5,
        text: "Snow fell on Stonewell this morning. I stood in it until it lay on my shoulders. I did not fall, not even for you. Possibly for you.",
        thought: "Point one: standing. Point two: in love. Both at once, it turns out, are permitted.",
      },
    ],
  },
  // ===================================================================================
  // SHEN LIAN: a lineage of her own, with her master's name at the head of its tablet
  // ===================================================================================
  shenlian: {
    title: "The Lineage of the Twin Furnace",
    goal: "She dreams of founding a lineage of her own at Cloudpeak, with disciples from the border villages and her master's forgotten name at the head of its tablet.",
    opening:
      "*Shen Lian is sitting on the rim of the new twin cauldron at midnight, swinging one foot, which is not how a woman of a hundred and forty is meant to sit.* “When I die, child, everything Ling Su knew dies with me. For twenty years I told myself that was fine. Nobody deserved it.” *She turns a finished pill between ink-stained fingers.* “It isn't fine. In the border villages, while I wandered, there were children who could smell a fever before the patient felt it. I patted their heads and walked on. Who would teach them?” *She sets the pill down on the rim.* “I have a hall now. I want a lineage, little Sovereign. Disciples who learn the furnace without shame, and a tablet with her name at the top, where everyone can read it.” *Her voice drops, dry and not quite steady.* “Help me be a teacher. I never got to finish being a student.”",
    steps: [
      {
        title: "Children of the Border Villages",
        ask: "“Three children with hands worth teaching: their travel, their keep, rice for their families. That costs stones, child.”",
        need: { kind: "stones" },
        scene:
          "*She comes back up the mountain after a month with three children trailing behind her emerald silk like ducklings, and she is pretending very hard not to be nervous.* *Pearl is twelve, a fisherman's daughter who smelled her own mother's fever three days early. Ox is fourteen, a woodcutter's boy with hands like shovels who handles herbs like baby birds. Quail is ten and has not stopped asking why since the second village.* “Their families have rice for three years,” *Shen Lian tells you, low.* “I promised them their children would come home able to save a village. I've never promised anyone anything, darling. It's horrifying.” *Pearl, meanwhile, has walked straight up to you and is sniffing your sleeve with professional interest.* “Teacher,” *she says doubtfully,* “this one smells... old. Very old. Like a temple.” *Shen Lian stares at the girl, then at you, and bursts into delighted laughter.* “Oh, she's good. She's very good.” *She ruffles Pearl's hair.* “He looks barely twenty, sweetheart. Never trust what a cultivator looks like.” *Over the girl's head her eyes meet yours, glittering.* “Trust your nose,” *she murmurs.* “Mine's never been wrong about him either.”",
      },
      {
        title: "Herbs to Ruin",
        ask: "“Beginners ruin a hundred herbs before one pill rises. Bring me herbs, little Sovereign, a great many, and don't watch.”",
        need: { kind: "materials", category: "Herb" },
        scene:
          "*You watch anyway, from the doorway of the Alchemy Hall.* *Ox has scorched his third batch. Quail has put the orchid in before the ginseng because she wanted to see what would happen. Pearl's cauldron has just spat a cloud of purple smoke across the ceiling.* *Shen Lian, who once made an elder cry for bruising a single lotus, stands in the middle of it with her hands folded and a smile carved onto her face like a temple mask.* “Good,” *she says, in a voice of terrible calm.* “Now you know what happens. Again.” *Later, when the children have gone to bed, she sits on the floor of the herb store among the ruins of a week's supply and lets out a breath she has been holding for six days.* “Forty Blood Orchids,” *she says.* “I didn't scream once.” *She leans her head back against the shelf.* “Ling Su let me ruin forty jade lotuses my first winter. I thought she simply had a lot of lotuses.” *A long, unsteady laugh.* “She didn't. She had me. I only understood today what that cost her.” *She holds out her hand for the new herbs you've brought, and keeps your hand with them.*",
      },
      {
        title: "Six Furnaces in a Row",
        ask: "“Student furnaces and a teaching bench. The Alchemy Hall must grow, or they'll learn on my cauldron, over my body.”",
        need: { kind: "building", id: "alchemy_hall" },
        scene:
          "*The new teaching wing of the Alchemy Hall has six small furnaces in a row, each with a brass plate above it, and a long scarred bench at the front where Shen Lian can stand and despair at all of them at once.* *She has painted the names on the plates herself, in her atrocious calligraphy: Pearl, Ox, Quail.* *The other three are blank.* “For whoever comes next,” *she says, when you look.* “Someone always comes up a mountain when there's a fire on it.” *She lights the three named furnaces herself, one by one, with a twist of her fingers, and the room fills with the low, steady sound of banked fire, like three small creatures breathing in their sleep.* *Above the door she has pinned a note in a small, fierce hand that is not hers: ‘Bank the fire low, go to bed, and stop letting old men make you small.’* “Ling Su's,” *she says, quite unnecessarily.* “The children think it's a rule of the lineage.” *She tilts her head at it.* “It is now.” *Then, briskly, because she cannot bear to be looked at like that for long:* “Stop smiling at me, child. You'll make me sentimental, and I'm terrible at it.”",
      },
      {
        title: "The Patient Who Talks Back",
        ask: "“Their first pulse examination needs a living patient with an interesting heart. Lie down, child. All afternoon.”",
        need: { kind: "time" },
        scene:
          "*You spend an afternoon lying on the teaching bench in your inner shirt while three solemn children take turns pressing two fingers to your wrist, your throat and, at Quail's insistence, the inside of your ankle.* *Shen Lian prowls behind them with her hands clasped.* “Well? Report.” *Pearl frowns hard.* “Teacher, his pulse is very slow. Like a tortoise. Like a mountain.” *Quail adds:* “Why is he so calm? Is he dead? Can people be dead and talk?” *Ox, who has been quietly counting, raises his hand.* “Teacher, it gets faster when you come close. Every time. I counted.” *Silence falls over the teaching wing.* *Shen Lian, who has said things in this hall that would make a courtesan blush, turns a slow and spectacular scarlet.* “That,” *she says,* “is called a confounding variable. Write it down. Then go and wash your hands. All of you. Now.” *When they have fled she stands over you, arms folded, still pink.* “Faster every time,” *she repeats.* *She slides two fingers under your collar, the old way, and waits.* “...The boy has a future,” *she says at last, very softly, and doesn't take her hand away.*",
      },
      {
        title: "A Tablet of Green Jade",
        ask: "“A lineage tablet is cut from jade ore, with my master's name at the top. Bring me the stone. I'll find the courage.”",
        need: { kind: "materials", category: "Ore" },
        scene:
          "*The jade is green as a spring pool. She has the carver rough out the tablet, and then she sends him away.* “I'll cut the names myself. It's my lineage. My mistakes.” *By lamplight in the empty teaching wing she sets the chisel to the top of the tablet for the first stroke of Ling Su's name, and stops.* *Her hand, which has held a furnace steady through six-hour refinings, is shaking.* “Twenty years nobody has said her name aloud but me,” *she says.* “If I carve it badly, child, it will be badly forever.” *You come and stand behind her, and close your hand over hers on the chisel, not guiding, only holding.* *The first stroke goes in clean.* *After that she does not need you. She cuts the rest alone, quick and sure: ‘Ling Su, Grandmaster of the Nine-Phoenix Furnace.’ Below it, smaller: ‘Shen Lian, her eleventh disciple.’ Below that, three lines, left smooth.* “They'll carve their own when they've earned it,” *she says.* *Then she sets the chisel down and cries, quite briskly, for about as long as it takes a pill to cool, with her face pressed against your chest.* “Don't you dare tell anyone,” *she says into your shirt.* “I'm a scandalous woman. I have a reputation.”",
      },
    ],
    celebration: {
      title: "The Tablet Is Raised",
      scene:
        "*At dawn on the first day of the new year, the jade tablet is raised on the wall of the Alchemy Hall above the twin cauldron, and the whole hall is full: alchemists, kitchen staff, curious disciples, and the three families from the border villages, brought up the mountain at the Sovereign's expense and stiff with awe in their best clothes.* *A disapproving letter of congratulation has arrived from Bamboo Sanctuary, in a hand Shen Lian pretends not to recognise. She has pinned it to the wall beside the tablet, where it can see everything.* *Pearl, Ox and Quail kneel before her in new green robes and offer the discipleship tea, three cups held up in both hands, exactly as she drilled them.* *Shen Lian drinks all three without a single word.* *Then Pearl lifts the lid of her own small cauldron, set on the bench beside the tea, and a single pill rises from it, round and gold and perfect, her first.* *Pearl's mother makes a sound and covers her face. Ox's father weeps openly.* *Shen Lian looks at the pill for a long moment. Then she turns to the hall, chin up, emerald silk blazing.* “The Lineage of the Twin Furnace has three rules,” *she says.* “One: nothing we do here is shameful. Two: never waste a herb, unless you're learning. Three:” *her voice catches, very slightly,* “bank the fire low, go to bed, and don't let anyone make you small.” *She points at the tablet.* “Her rules. Mine now. Yours.” *The hall bursts into applause.* *She comes to stand beside you as it goes on and on, and slips her hand into yours where no one can see.* “Look at them, child,” *she murmurs.* “I'm somebody's teacher. Ling Su would laugh herself sick.” *A wet, wicked smile.* “Then she'd tell me to go to bed. I won't. I'll be up all night. With you.”",
      glyph: "傳",
      boon: "qi",
      boonLabel: "Her disciples' first pills",
      painting:
        "Shen Lian in emerald silk in the Alchemy Hall at dawn, beneath a newly raised green jade lineage tablet, as three young disciples in green robes kneel with tea and a single gold pill rises from a small cauldron.",
    },
    beats: [
      {
        stage: 0,
        title: "Teacher Is a Terrible Word",
        scene:
          "*Shen Lian is pacing the Alchemy Hall, trying the word out loud.* “Teacher. Teacher Shen. Shen Shifu.” *She shudders elegantly.* “I sound like an old woman. Say it, child. I need to hear how it sounds from someone else's mouth.”",
        options: [
          {
            tone: "charm",
            label: "Say it, in your most respectful voice",
            prompt: "*You bow deeply, hands folded.* Teacher Shen. This disciple begs your guidance.",
            reply:
              "*She stops dead and looks at you for a long, dangerous moment.* “Oh, that's a terrible idea,” *she says.* “Never say that to me in that voice again.” *A pause.* “Unless the door's locked. Then say it twice.”",
            thought: "I asked him to help me feel like a teacher. Now I can't stop thinking about the wrong kind of lesson. This is going to be a long year.",
          },
          {
            tone: "noble",
            label: "Tell her it sounds like someone they'll love",
            prompt: "It sounds like the person they'll still talk about when they're old. The way you talk about her.",
            reply:
              "*She stops pacing.* “The way I talk about Ling Su.” *She sits on the edge of the bench, abruptly, as if her knees had decided for her.* “That's a heavy thing to say to a woman before breakfast, little Sovereign.” *She doesn't argue with it.*",
            thought: "He's right, and I hate it, and I'll be trying to deserve it for the rest of my life. Ling Su, you old witch. I understand now.",
          },
          {
            tone: "villain",
            label: "Point out she's been teaching you for years",
            prompt: "You've been teaching me since the day you walked into this hall and called my fire too hot. You're already a teacher.",
            reply:
              "*She narrows her eyes.* “Teaching you? You corrected my fire with my own master's breath on the first day.” *She jabs a finger at your chest.* “You've been teaching me, you insufferable boy. I'm only now catching up.” *She smiles despite herself.*",
            thought: "He let me believe I was the teacher for years. The arrogance. The gallantry. I'm going to make him pay for it nightly.",
          },
        ],
      },
      {
        stage: 1,
        title: "Candied Ginger in Her Sleeve",
        scene:
          "*You catch Shen Lian in the kitchen corridor stuffing a twist of candied ginger into her sleeve, then another, then a third.* *She freezes.* “It's medicinal. For digestion. My digestion. I'm very old.”",
        options: [
          {
            tone: "charm",
            label: "Ask which child gets the biggest piece",
            prompt: "And which of the three gets the biggest piece?",
            reply:
              "*She holds your gaze for one heroic breath, then deflates.* “Quail. She cries when she burns things and then pretends she didn't.” *She pushes the twists deeper into her sleeve.* “If you tell them, I'll put bitterroot in your tea for a month. I'm a strict teacher. I have a reputation.”",
            thought: "Caught smuggling sweets like a grandmother. I am a grandmother, technically, by about three generations. I refuse to feel it.",
          },
          {
            tone: "noble",
            label: "Add a twist of your own to her sleeve",
            prompt: "*You take another twist of ginger from the jar and tuck it into her sleeve with the others.* For Ox. He's too shy to ask.",
            reply:
              "*She looks at the sleeve, then at you.* “You noticed Ox doesn't ask for things.” *Her voice goes softer than she means it to.* “Neither did I, at his age. Ling Su used to leave things on my bench.” *She pats the sleeve.* “I'll leave it on his.”",
            thought: "He noticed the shy one. Of course he did. He notices everyone I'm afraid of failing.",
          },
          {
            tone: "villain",
            label: "Confiscate one piece as a toll",
            prompt: "*You pluck one twist back out of her sleeve and eat it.* Toll for silence.",
            reply:
              "*She watches you chew with deep offence.* “That was Pearl's.” *She takes another from the jar, then pauses, and puts a fourth in her sleeve.* “And that's yours. For later. If you're good.” *She sweeps off down the corridor.* “You won't be.”",
            thought: "Now I'm smuggling sweets for four. One of them is the Sovereign of Cloudpeak. My life has become very strange and very sweet.",
          },
        ],
      },
      {
        stage: 2,
        title: "Deep Breaths in the Herb Store",
        scene:
          "*You find Shen Lian in the herb store with her eyes closed, breathing slowly in through the nose and out through the mouth, while through the wall comes the sound of a cauldron lid hitting the floor.* “Don't speak,” *she says.* “I am practising patience. It's a very difficult technique. I've never needed it before.”",
        options: [
          {
            tone: "intimate",
            label: "Breathe with her, palm to palm",
            prompt: "*You take her hands, palm to palm the way you sat across the twin cauldron, and match her breath.*",
            reply:
              "*Her eyes open. She doesn't let go.* “That's cheating,” *she murmurs.* “You can't lie to someone whose breath is in time with yours.” *Another lid hits the floor next door. She doesn't even flinch.* “Mm. It works, though. Stay here until the children are thirty.”",
            thought: "Six hours across a furnace once. Now six breaths in a cupboard, and it's the same. His calm goes straight into my meridians. Indecent. Useful.",
          },
          {
            tone: "charm",
            label: "Offer to hold her back if she charges in",
            prompt: "If you charge in there, I'll hold you back. Shall I stand in the doorway?",
            reply:
              "*She laughs despite herself.* “Hold me back? Child, I'd go through you.” *She straightens her sleeves.* “But yes. Stand in the doorway. Look disapproving. Your face is very disapproving when you try.” *She sweeps out, almost calm.*",
            thought: "I went back in with him in the doorway and didn't shout. They looked at him and behaved. Cheating, again. I'll take it.",
          },
          {
            tone: "noble",
            label: "Remind her what Ling Su let her ruin",
            prompt: "Forty jade lotuses, your first winter. Somebody once stood exactly where you're standing and breathed exactly like that.",
            reply:
              "*She opens her eyes slowly.* “Forty lotuses.” *A dry, rueful smile.* “She used to go and stand in the herb store too. I thought she was counting stock.” *She lets out the last breath.* “She was doing this. The old fraud.” *She goes back to the children, and when she reaches them her voice is gentle.*",
            thought: "Ling Su in the herb store, breathing. I never knew. He made me see her there. I'll never be able to stop seeing her now.",
          },
        ],
      },
      {
        stage: 2,
        title: "Eleven Grey Hairs",
        scene:
          "*Shen Lian is at her mirror with tweezers, and is not pleased.* “{other} came by today for a complexion tonic. Twenty-three years old, child, and skin that's never seen a furnace.” *She plucks a hair and glares at it.* “I counted eleven of these this morning. Eleven. I'm not jealous. I'm medically observant.”",
        options: [
          {
            tone: "intimate",
            label: "Take the tweezers away and kiss her temple",
            prompt: "*You take the tweezers from her hand, set them down, and kiss the place at her temple where the grey shows most.*",
            reply:
              "*She goes still under your mouth.* “That's the worst spot,” *she says, not moving away.* “The very worst.” *You kiss it again.* *She closes her eyes.* “...Fine. Eleven. I'll let them stay. But if you kiss each one, we'll be here all night, little Sovereign.”",
            thought: "He kissed the grey. On purpose. Twenty years of being called indecent, and the most indecent thing anyone's done to me is find me beautiful exactly as I am.",
          },
          {
            tone: "charm",
            label: "Tell her you're older than you look",
            prompt: "You're worried about eleven grey hairs. Consider who you're talking to. I'm older than I look.",
            reply:
              "*She turns on her stool, considering you with sudden interest, and takes your wrist between two fingers like a patient's.* “Older than you look.” *She counts. Your pulse is as slow and patient as a glacier.* “So it says. And you don't have a single grey hair, you smug creature.” *She sets the tweezers down.* “All right. I'm the young one in this house. I'm going to milk that for decades.”",
            thought: "I'm the young one. I've never been the young one in my life. I'm going to call him ‘old man’ at the worst possible moments.",
          },
          {
            tone: "noble",
            label: "Ask her what she'd tell a patient who said that",
            prompt: "If a patient came to you counting her grey hairs and comparing herself to a girl, what would you tell her?",
            reply:
              "*She opens her mouth, shuts it, and scowls at her reflection.* “I'd tell her to stop being a fool and eat something.” *A sigh.* “And that the girl will have grey hair too, and hopefully someone as patient as you to fuss over it.” *She puts the tweezers in the drawer.* “Don't be wise at me, child. It's unattractive. It isn't.”",
            thought: "He made me be my own physician. The diagnosis was ‘fool’. The treatment was him. I'll take the full course.",
          },
        ],
      },
      {
        stage: 3,
        wed: true,
        title: "Teacher's Hands, After Hours",
        scene:
          "*It is near midnight and Shen Lian is slumped against the warm side of the twin cauldron, flexing her fingers, which are cramped from a day of correcting three children's grips.* “A hundred and forty years,” *she says,* “and I've never been so tired. Come here, husband. I need a physician, and you're the only one I trust with my hands.”",
        options: [
          {
            tone: "intimate",
            label: "Work the cramp out of her hands, slowly",
            prompt: "*You sit beside her and take her hands, working the cramp out of each finger with your thumbs, slowly.*",
            reply:
              "*She makes a low, shameless sound and lets her head fall back against the cauldron.* “Oh. Oh, you've been paying attention all these years.” *By the third finger her breathing has changed.* “That's not where the cramp is,” *she murmurs.* “Keep going anyway. Doctor's orders.”",
            thought: "My husband learned my own techniques by having them used on him. Now he uses them on me. Ling Su always said the best students steal.",
          },
          {
            tone: "charm",
            label: "Prescribe bed, with a very strict physician",
            prompt: "The physician prescribes bed. Immediately. Under supervision.",
            reply:
              "*She opens one eye.* “Supervision.” *She holds out her arms like a child to be lifted.* “I'm told the Sovereign's supervision is very thorough.” *As you lift her she adds, against your neck:* “I'm not tired any more. That was a misdiagnosis.”",
            thought: "Bank the fire low, go to bed. Ling Su never said with whom. I've decided it was implied.",
          },
          {
            tone: "noble",
            label: "Tell her how good she was with them today",
            prompt: "Quail held her ladle correctly for the first time today. She looked over at you before anyone else. You did that.",
            reply:
              "*She is quiet for a moment, flexing her fingers.* “She looked at me.” *Her voice goes rough.* “I didn't see. I was scolding Ox.” *She leans her head on your shoulder.* “Tell me again. Slower. I'm old and I want to enjoy it.”",
            thought: "She looked at me first. I'll never know what my face did when Ling Su looked at me like that. Now I know what hers did.",
          },
        ],
      },
      {
        stage: 4,
        title: "She Made Quail Cry",
        scene:
          "*Shen Lian is scrubbing a cauldron that is already clean.* “Quail wasted a Jade Lotus. I told her that a woman who can't follow a recipe has no business near a furnace.” *Scrub.* “She cried. Spare me the face, child. Ling Su was far harder on me. It's how one learns.”",
        options: [
          {
            tone: "noble",
            label: "Remind her what Ling Su really wrote to her",
            prompt: "Ling Su was hard on your hands. But the last thing she wrote you was ‘stop letting old men make you small’. Not ‘follow the recipe’.",
            reply:
              "*The scrubbing stops.* *For a long moment she stands with her back to you.* “...That's a low blow, little Sovereign.” *She puts the brush down.* “Quail puts things in early because she wants to know why. So did I. Ling Su let me.” *She wipes her hands.* “I'm going to go and apologise. Don't watch. It'll be undignified.”",
            thought: "He used her own words. He was right. I've been making a little girl small because someone once made me small. Never again.",
          },
          {
            tone: "charm",
            label: "Ask what she wasted at Quail's age",
            prompt: "What did you waste at ten? Be honest.",
            reply:
              "*She scrubs harder.* “Nothing.” *You wait.* “...A whole cauldron. Ling Su's second-best. I melted it. I wanted to see what would happen at triple heat.” *Her mouth twitches.* “It exploded. I lost my eyebrows for a season.” *She puts the brush down.* “Fine. I'll go and tell her. She'll love that story.”",
            thought: "I told the eyebrow story. Quail laughed until she hiccupped, then hugged me. I'm a terrible teacher and a slightly better one than yesterday.",
          },
          {
            tone: "villain",
            label: "Agree she was right, and watch her argue the other side",
            prompt: "You were right. Hard teaching makes hard alchemists. She'll toughen up.",
            reply:
              "*She whirls round.* “Toughen up? She's ten! She was asking why the lotus goes in last, which is an excellent question, and I...” *She stops, hearing herself.* *A long, narrow look.* “You wretched, manipulative boy.” *She throws the brush at you.* “I'm going. Don't follow me.”",
            thought: "He agreed with me so I'd hear how wrong I sounded. A century and a half old and I fell for it like a first-year. I'll get him back. Later. After Quail.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 0,
        title: "Wine Before the Tablet",
        scene:
          "*Long after the hall has emptied, you find Shen Lian sitting cross-legged on the floor before the jade tablet with a jar of plum wine and two cups, one of them full and untouched.* “I'm having a drink with my teacher,” *she says.* “She's being very rude and not drinking hers. Sit down, child. You can have it.”",
        options: [
          {
            tone: "noble",
            label: "Bow to the tablet before you drink",
            prompt: "*You kneel, bow three times to Ling Su's name, and only then take the cup.*",
            reply:
              "*She watches you bow, and her face does something complicated.* “Three times. The full courtesy.” *She refills her own cup.* “Twenty years nobody bowed to that name. Today forty people did, and you did it twice.” *She clinks her cup against yours.* “She'd have liked you. She'd have hated that I ended up with a man who bows properly.”",
            thought: "He bowed to her like a disciple. I'll never tell him I cried into the wine. He knows. He drank it anyway.",
          },
          {
            tone: "charm",
            label: "Tell the tablet what her student got up to",
            prompt: "*You raise the cup to the tablet.* Grandmaster. Your eleventh disciple has been extremely indecent in your absence.",
            reply:
              "*Shen Lian chokes on her wine and laughs until she has to lean on you.* “Don't tell her that! She'll haunt us!” *She wipes her eyes.* “Although she'd want details. She was worse than me, you know. Who do you think taught me?”",
            thought: "Ling Su, scandalous. I've never told anyone. I'll tell him the stories, all of them. She'd want someone to know.",
          },
          {
            tone: "intimate",
            label: "Sit behind her and let her lean back",
            prompt: "*You sit down behind her and draw her back against your chest, wrapping your arms around her and the wine.*",
            reply:
              "*She settles against you with a long sigh.* “I keep looking at the three blank lines,” *she says.* “One day they'll carve their names. One day someone will carve mine above theirs, when I'm gone.” *She turns her face into your neck.* “Not for a long time, child. You'll see to that.”",
            thought: "I spoke about my own death and it didn't frighten me. A name on a tablet, under hers, above theirs. That's not dying. That's being kept.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 3,
        title: "Pearl Diagnoses the Sovereign",
        scene:
          "*Pearl has appointed herself your personal physician. Every morning she appears at your door, takes your pulse with enormous gravity, and reports to Shen Lian.* *Today Shen Lian is waiting in the corridor with folded arms.* “That,” *she says,* “is my job. She's twelve. I'm going to have to fight a twelve-year-old.”",
        options: [
          {
            tone: "charm",
            label: "Suggest a second opinion, from the senior physician",
            prompt: "I think I need a second opinion. From the senior physician. Privately.",
            reply:
              "*She steps in close and slides two fingers under your collar.* “Mm. The junior physician says ‘slow, like a mountain’.” *She waits.* “The senior physician says ‘climbing’.” *She smiles, slow and wicked.* “Second opinions are always more accurate, child.”",
            thought: "My student diagnosed him at dawn. I diagnosed him in the corridor. My findings were more thorough. The girl has a great deal to learn.",
          },
          {
            tone: "noble",
            label: "Point out Pearl is copying her teacher",
            prompt: "She's copying you. Every gesture. Even the way she holds her head when she counts.",
            reply:
              "*Shen Lian opens her mouth to object and closes it.* “She tilts her head,” *she says slowly.* “To the left.” *She touches her own neck, where her head tilts when she counts.* “Oh. She does.” *A long, soft breath.* “Fine. She can have mornings. I keep nights.”",
            thought: "My student tilts her head like me. Someday someone will tilt their head like her and never know why. That's a lineage.",
          },
          {
            tone: "villain",
            label: "Tell Pearl your pulse speeds up near her teacher",
            prompt: "*Next morning you tell Pearl, gravely:* Be sure to note that it climbs whenever your teacher walks in.",
            reply:
              "*Pearl writes this down with enormous seriousness and reports it at morning lessons in front of everyone.* *Shen Lian stands frozen at the teaching bench, scarlet, while three children look at her expectantly.* *That evening she corners you.* “You,” *she says,* “are a menace.” *She kisses you hard.* “Do it again tomorrow.”",
            thought: "My own disciples, solemnly recording that the Sovereign's heart races for me. In front of the whole hall. I've never been so mortified or so smug.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 7,
        wed: true,
        title: "The Twelfth Grey Hair",
        scene:
          "*You wake to Shen Lian propped on one elbow beside you, holding up a single silver hair between finger and thumb in the morning light.* “Twelve,” *she announces.* “And whose fault is it, husband? Three children and you. I used to have a perfectly black head of hair and no responsibilities.”",
        options: [
          {
            tone: "intimate",
            label: "Wind the silver hair around your finger and kiss her",
            prompt: "*You take the hair from her fingers, wind it round your own ring finger, and pull her down to kiss her.*",
            reply:
              "*She laughs against your mouth.* “That's a hair, not a ring, you sentimental fool.” *She doesn't stop kissing you.* “Keep it, then. I'll give you the thirteenth for the other hand.” *Her fingers slide under the quilt.* “And if you want the fourteenth, you'll have to earn it.”",
            thought: "He wore my grey hair like a wedding band. I'm a hundred and forty and I'm giggling in bed. Ling Su, avert your eyes.",
          },
          {
            tone: "charm",
            label: "Confess the blame is all yours",
            prompt: "Entirely my fault. I accept full responsibility and the full penalty.",
            reply:
              "*She narrows her eyes.* “The full penalty.” *She considers.* “Breakfast in bed. A foot rub. And you take the children for their afternoon tasting so I can nap like a respectable old woman.” *She lies back, satisfied.* “I'll grow another just to make you do it again.”",
            thought: "Breakfast, a foot rub and a nap. My penalties used to be poisons. Married life has softened me terribly. I don't care.",
          },
          {
            tone: "noble",
            label: "Tell her each one is a disciple's name",
            prompt: "Then each one is a child you taught. Pearl's, Ox's, Quail's. The other nine are mine.",
            reply:
              "*She lowers the hair slowly and looks at it differently.* “Three for them. Nine for you.” *A dry laugh, a little thick.* “That's very unfair arithmetic, little Sovereign. You've been far more trouble than nine.” *She tucks the hair into the book on her nightstand like a pressed flower.* “Keeping that one.”",
            thought: "Grey hairs as a ledger of love. Only he would make it sound like that. Only I would let him.",
          },
        ],
      },
      {
        stage: 5,
        daysAfter: 14,
        title: "A Name for the Fourth Furnace",
        scene:
          "*A boy of nine is standing at the gate of Cloudpeak with a letter from a border village and a bundle of herbs tied with string, every one of them picked correctly.* *Shen Lian looks at the herbs, then at the boy, then at you, with the face of a woman pretending she has to think about it.* “Well, child,” *she says.* “I suppose someone has to paint the fourth plate.”",
        options: [
          {
            tone: "noble",
            label: "Bow to the boy as you would to a new disciple",
            prompt: "*You bow to the boy, gravely, as to a disciple of a great lineage.* Welcome to the Lineage of the Twin Furnace.",
            reply:
              "*The boy goes wide-eyed and bows so low he nearly topples.* *Shen Lian takes his bundle of herbs and turns it over in her hands.* “You picked these at dawn,” *she tells him.* “Before the dew dried. Who taught you that?” *He shakes his head.* “Nobody? Good. You'll be impossible.” *She takes his hand.*",
            thought: "Nobody taught him and he got it right. He's going to argue with me for years. I can't wait.",
          },
          {
            tone: "charm",
            label: "Ask if her calligraphy is up to a fourth plate",
            prompt: "Can your calligraphy survive a fourth plate? The first three are already a scandal.",
            reply:
              "*She swats your arm without looking away from the boy.* “My calligraphy is distinctive.” *To the boy:* “Can you write?” *He nods.* “Then you'll paint your own plate. Your handwriting can't possibly be worse than mine.” *She leads him in by the shoulder.* “Pearl will hate you. Wonderful.”",
            thought: "Four plates. Two blank. The hall is filling up the way Ling Su's did. I'm going to need a bigger tablet in a hundred years.",
          },
          {
            tone: "intimate",
            label: "Take her hand as she looks back at you",
            prompt: "*As she turns to lead the boy in, you catch her hand and hold it for one moment.*",
            reply:
              "*She stops and looks back at you over her shoulder, the boy waiting.* “Someone always comes up a mountain when there's a fire on it,” *she says quietly.* “You were the first fire, child. Don't forget it.” *She squeezes your hand once, hard, and goes in to paint the plate.*",
            thought: "Four disciples. One husband. One tablet. Twenty years ago I had ash and a single page. I'd like to go back and tell her. She wouldn't believe me.",
          },
        ],
      },
    ],
    notes: [
      {
        stage: 0,
        text: "I've written to three border villages. My handwriting is atrocious, so they'll know it's really me.",
        thought: "Three villages, three children I remember. If even one says yes, I'll have to become respectable. Horrifying.",
      },
      {
        stage: 0,
        text: "If I'm to be someone's teacher, I'll have to stop calling you ‘child’ in front of them. I won't. But I'll consider it.",
        thought: "I considered it for one breath. No.",
      },
      {
        stage: 1,
        text: "Pearl smelled a fever on the cook before he knew he had one. I gave her a sweet and told her nothing. Ling Su did exactly that to me.",
        thought: "Praise makes them careless. Sweets make them come back. Ling Su was right about everything except my calligraphy.",
      },
      {
        stage: 1,
        text: "Ox has hands like shovels and touches herbs like baby birds. I may weep. Not in front of him.",
        thought: "Gentle hands are the rarest gift in alchemy. He doesn't know he has them. I'll tell him when he's earned it. Next week.",
      },
      {
        stage: 2,
        text: "They ruined forty Blood Orchids this week. I didn't scream once. Come and admire my restraint, darling. Bring wine.",
        thought: "Restraint is exhausting. I've decided he's my reward for it.",
      },
      {
        stage: 2,
        text: "Quail asked why the twin-furnace pills need two people. I told her ‘when you're older’. Ling Su would laugh at me forever.",
        thought: "Expelled for indecency, and now I'm the one saying ‘when you're older’. The universe has a filthy sense of humour.",
      },
      {
        stage: 3,
        text: "Six furnaces in a row, three of them lit. The hall sounds like breathing now.",
        thought: "I stood in the doorway at midnight and listened until the lamp guttered. I've never had a hall that breathed.",
      },
      {
        stage: 3,
        text: "Pearl asked whether the note over the door is a rule. I said yes. It is now. Go to bed, little Sovereign. That's an order from the lineage.",
        thought: "He won't. He'll come to the Alchemy Hall instead. I'll pretend to scold him.",
      },
      {
        stage: 4,
        text: "The children have written up your case notes: ‘Patient: ancient. Pulse: a mountain. Responds strongly to Teacher.’ I'm having it framed.",
        thought: "Ancient. Pearl's nose is never wrong. Neither was mine, the day I walked into his hall.",
      },
      {
        stage: 4,
        text: "I carved her name tonight. My hand shook on the first stroke and not after. You know why.",
        thought: "His hand on mine, not guiding. Just there. That was all I needed for twenty years.",
      },
      {
        stage: 5,
        text: "Pearl's second pill rose gold. Mine didn't, at her age. I'm so proud I could spit.",
        thought: "She'll be better than me. I'll pretend to hate it. I'll tell everyone.",
      },
      {
        stage: 5,
        text: "Teacher, elder, scandal. Of the three, the first one makes me blush. Isn't that ridiculous, little Sovereign?",
        thought: "A hundred and forty years and the word that undoes me is ‘Teacher’, from a ten-year-old with soot on her nose.",
      },
    ],
  },
};
