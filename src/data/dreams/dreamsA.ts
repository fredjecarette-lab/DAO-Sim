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
          "*The new terraces go in over a month of mornings: shade beds under oilcloth for the mosses, a stone channel for the water reeds, a south-facing slope for everything that wants to burn.* *Lin Yue lays them out like the chapters of her book, and every bed gets a slate tag in her small, neat hand: fevers, wounds, the lungs, the heart, women's medicine, the dying.* “If a page goes wrong, I can walk out and look again,” *she says, firming the soil around a seedling with both thumbs.* “A book you can walk through. Nobody's ever had one of those.” *At the end of the last row lies one empty bed, raked smooth, with a tag that reads: ‘The one I haven't found yet.’* *You ask her what goes there.* “I don't know. That's why it's empty.” *She sits back on her heels, mud to the elbows, and looks over the whole terrace with the face of someone counting years and liking the number.* “There will always be one I haven't found. So I'll always have a reason to go looking. With you.” *She holds out a muddy hand to be pulled up, and does not let go of yours all the way down the steps.*",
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
          "*The block-carvers' workshop in Qingyun smells of pear wood and ink, and its master has never in forty years been told by a girl of twenty that his root is too thick.* “A hair too thick,” *Lin Yue says, apologetic and immovable.* “I'm sorry. Truly. But if it's thick, a village doctor will think it's the black kind, and the black kind stops a heart.” *The master looks at you. You look at the ceiling. He recuts it.* *By the end of the month sixty blocks are drying in rows, and the first proof comes off the press with the dew grass on it, every vein true.* *She holds it at arm's length for a long time.* “When I was little, I used to imagine somebody, somewhere, reading something I wrote and getting better.” *Her voice wobbles, then firms.* “Not a hero. Just a porter with a fever, in a village I'll never see.” *She takes your wrist, two fingers on the pulse, the old habit.* “Thank you, {name}. You've just paid for a stranger to live. You do that a lot, you know. You just never let anyone watch.”",
      },
      {
        title: "The Flower Above the Clouds",
        ask: "“The last plant grows on the highest crag, where the old wind cuts. I need you strong enough to carry me through it.”",
        need: { kind: "realm" },
        scene:
          "*Above the cloud sea, where Cloudpeak's oldest wind still remembers the man who once sat on this summit, the air cuts like a scalpel. Before your breakthrough it would have flayed her. Now your qi folds around her like a cloak, and inside it she can breathe.* *The cloud-heart orchid grows in a crack no wider than a finger: one white bloom with a pulse of blue at its centre, the colour of a vein under skin.* *She kneels in the shelter of your arms and draws it without a word, a long time, both of you very still.* *Then she closes the ink-stone and does not dig it up.* “Every herbal says it cures heart-sickness. Nobody's ever drawn it, so I don't think anyone has ever seen it. They just wanted it to exist.” *She looks out over the cloud sea, the whole of the Nine Provinces somewhere beneath.* “I'll write that it grows here, and that it should be left alone. Some things are medicine just by being where they are.” *She leans back against your chest.* “You carried me all the way up here so I could leave something alone. That's the most Cloudpeak thing I've ever done.”",
      },
    ],
    celebration: {
      title: "The First Volume Goes Down the Mountain",
      scene:
        "*On the first warm morning of spring, forty bound copies of the first volume wait in a cart at Cloudpeak's gate, wrapped in oilcloth against the weather, each stamped on the spine with a single sprig of dew grass.* *Half the sect has come down to see them off: kitchen boys, gate guards, the sickroom girls Lin Yue has been teaching to fold bandages, and the old gardener who kept the physic terraces through the winter and pretends he did it for the pay.* *A mist-crane from Azure Mist circles once over the gate and drops a lotus sprig into the cart, and Lin Yue laughs out loud.* *The first copy does not go in the cart. She carries it herself to a stooped village doctor who walked two days from the border to be here, puts it in his hands, and bows lower than he does.* “Page forty-one,” *she tells him.* “The black root. Please be careful. The old books draw it wrong.” *The old man finds the page, and his eyes fill.* “My wife,” *he says.* “Thirty years ago. I dug the wrong one.” *Lin Yue does not let go of his hands for a long time.* *When the cart has rolled down the switchbacks and out of sight, she stands on the gate steps with ink on her fingers and dew grass growing at her feet, exactly where it grew the night she climbed them, bruised and black-threaded and sure she would die.* “Volume one,” *she says, and slips her hand into yours.* “There are going to be eleven. Maybe twelve.” *She smiles up at you with the whole of a long life in it.* “I'm going to be so old, {name}. You'll have to be patient with me.” *On the last page of every copy, below the colophon, very small, it says: ‘For the one who held the lantern.’*",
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
            prompt: "That girl wrote with a black thread on her wrist, and she wrote anyway. Keep her pages.",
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
              "*She goes very still, then very red.* “No. That one's... for you. Blue, because it keeps its colour when it dries.” *She doesn't take it back.* “I chose the page on purpose. Don't read it aloud. Please.”",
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
              "*She tries very hard to look disapproving.* “That's petty. That's beneath a Sovereign.” *A beat.* “...Leave the honey. Just make sure the next pot of tea comes from my sickroom.” *She finally laughs.* “Mine's bitter. You drink it anyway. That's how I know.”",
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
              "*The stars come out over the terraces one by one.* *After a long time she says, very quietly:* “Thank you for not saying anything wise.” *She tucks her cold hands inside your robe.* “I just wanted someone to sit in the hollow with me. You did.”",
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
              "*She sits back in the dirt and looks at you for a long moment.* “That's a terrible promise. I'm going to make you keep it.” *She pulls you down by your collar and kisses you there in the soil, slow, until her muddy hands have ruined your robe.* “Twenty years, husband. Start now.”",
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
              "*She watches you dig, very quietly.* “Ginkgo need a pair to fruit. A male and a female.” *She swallows.* “I only brought the second one in case. I didn't dare ask.” *She presses the soil around both, side by side.* “There. Now they'll fruit together.”",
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
};
