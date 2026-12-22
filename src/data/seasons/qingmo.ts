import type { SeasonWriting } from "./types";

/** Qing Mo’s seasons. */
export const SEASONS_QINGMO: SeasonWriting = {
  id: "qingmo",
  turn: {
    winter: `*Her breath clouds over the inkstone, and she breathes on it again, on purpose, to warm the ink.* “Winter, Sect Master. The season the Annals close the year.” *She writes one line and blots it.* “Strictly speaking, I am obliged to summarise everything you did. I have three pages so far, and a footnote you may not read. Come and dispute them by the brazier.”`,
    spring: `“Spring rain. The archivist’s natural enemy.” *She is closing the shutters along the east wing one by one, scrolls clutched to her chest.* “Mould, warping, ink that runs. Six hundred springs of it.” *She glances at you over a scroll case.* “The record suggests I complain of this every year and secretly adore the smell of wet paper. The record is impertinent. Help me with the high shelves.”`,
    summer: `*She has rolled her sleeves to the elbow, which for Qing Mo is a scandal, and sits by the lotus pond with her feet very nearly in it.* “The ink lotuses are blooming. The real ones.” *A faint, dry smile.* “I have been comparing my brushwork to them all morning. The lotuses are winning. Sit, Sect Master. Your opinion is required, and will be cited.”`,
    autumn: `“Autumn. The season of endings, every poet says.” *She sets down her brush and looks out at the red hills.* “Poets make poor historians. Nothing ends in autumn. It only turns a page.” *She tucks a maple leaf into the Annals as a marker.* “I have marked our place, Sect Master. Strictly speaking, I have no intention of closing the book.”`,
  },
  outfits: {
    winter2:
      "A black brocade scholar’s coat lined with slate-blue silk, high-collared, ink-stained at the cuffs, holding a brass hand-warmer in the snowy courtyard of the Scripture Tower.",
    spring:
      "A pale grey-blue silk robe embroidered with small ink lotuses, a folding fan at her sash, hanging scrolls out to air in a sunlit courtyard among plum blossom.",
    spring2:
      "A lacquered black rain cloak and a wide hat veiled in grey gauze, scroll cases under one arm, descending a wet stone stair of ink-sellers’ stalls in spring rain.",
    summer2:
      "A thin white gauze robe over a slate-blue underdress, sleeves tied up, barefoot on the stone edge of a blooming lotus pond, a brush and inkstone beside her.",
    autumn:
      "A dark plum scholar’s robe with a black sash and a silver hairpin, an armful of scrolls, walking under red maples in the Scripture Tower courtyard.",
    autumn2:
      "Formal black and silver robes of the Upper Court’s chronicler, a tall silver hairpin and a lacquered ledger at her hip, on a moonlit terrace above the Citadel.",
  },
  festival: {
    title: "The Ink-Sellers’ Stair",
    painting:
      "The lantern-lit Ink-Sellers’ Stair on the lower terraces of the Upper Citadel at night: Qing Mo in slate-blue scholar’s robes writes on a white paper lantern the Sovereign holds steady, ink-written lanterns rising all around them.",
    pages: [
      `*The Upper Citadel keeps its festival on the high terraces, all gold and gongs and the Tribunal in procession. Qing Mo takes you the other way, down.* *Down past the archive gates and the guard posts, down the long crooked stair where the ink-sellers keep their stalls, until the gongs are only a hum above you and the air smells of pine soot and wet paper.* *Every stall has white lanterns stacked like unwritten pages, and brushes in jars, and a queue.* “The scribes’ festival.” *She lifts her chin at the stair with the faint, proprietary air of a woman showing off a primary source.* “Six hundred years old at the least. The Tribunal has never once noticed it. That is the best thing about it.”`,
      `*She buys two plain lanterns and two cheap brushes from a stall, haggling with cool aristocratic precision, and wins.* “The custom is simple.” *She sets the lanterns on a step and kneels beside them, her robes arranged with perfect care.* “What is written on a lantern burns. What burns cannot be entered in the Annals. So on this one night every scribe in the Citadel writes the line he is forbidden to keep.” *She dips her brush.* “Debts. Love poems. A master’s real name. The truth about a battle.” *All down the stair, clerks and copyists and ink-grinders bend over their lanterns, writing small and fast.* “It is the one night of the year the Upper Citadel tells the truth. Then it goes up in smoke, and everyone feels better.”`,
      `*She writes without hesitation, two characters, small and exact, and turns the lantern before you can read them.* *You do not ask. She tells you anyway, once the wick has caught, her eyes on the paper.* “For three hundred years I wrote the same name on mine. My sister’s. Qing Yan.” *Her voice is perfectly level.* “I had written her out of the Annals with my own brush. This was the only page left in the world where I could write her in and the Annals could not take it from me.” *She lays one ink-stained finger on the paper.* “Every year I sent her up in smoke. It was the most cowardly thing I ever did, and the most faithful.” *She looks up.* “Your turn, Sect Master. Write something true.”`,
    ],
    ask: `“Before it burns, by the scribes’ custom, say it aloud to me first. What are you writing?”`,
    wishes: [
      {
        label: "That Cloudpeak’s history is never erased again",
        reply: `*She is quiet a moment, and when she speaks it is very cool and very precise.* “Never again.” *She takes your lantern and holds it to the lamp herself.* “Strictly speaking, that is not a wish. That is a commission, and I accept it.” *The flame takes. Your characters glow black against the gold, then go up.* “Every hall, every disciple, every bowl of stew your shield general serves. Written, sealed, kept.” *A faint smile.* “And if Heaven spills its inkwell again, it will have to go through me.”`,
      },
      {
        label: "To remember everything I have forgotten",
        reply: `*Her brush goes still.* “Everything.” *She studies you with the sharp, interested look of a woman who has found an impossible line in an old book.* “You say that as if there were a great deal of it, Sect Master. As if it were your own history you were missing pages from.” *She does not ask. She hands you the lantern.* “Then I hope it comes back to you in good order, and with sources.” *The lantern rises.* “And when it does, I should very much like to take notes.”`,
      },
      {
        label: "That she never again writes a name to burn",
        reply: `*For a moment the Chronicler of the Upper Court has nothing at all to say.* *She looks down at her own lantern and its two small characters.* “Never again.” *Her voice is not quite steady.* “You understand what you are wishing. That every name I love stays on a page that does not burn.” *She lifts the lantern, then deliberately writes one more character beside the other two, and turns it so you can see: yours.* “This one still goes up tonight. Tradition. Next year I write it somewhere permanent.”`,
      },
    ],
    close: `*The lanterns go up from the whole stair at once, hundreds of small truths rising over the Citadel’s roofs and burning out among the stars, and above you, on the high terraces, the Tribunal does not notice at all.* *On the way back she presses something into your hand: a little ink-seller’s brush, cheap, its handle still smudged.* “Keep it. It writes true.”`,
    keepsake: {
      name: "Qing Mo’s Ink-Seller’s Brush",
      desc: "A cheap bamboo brush bought on the Ink-Sellers’ Stair on festival night, its handle smudged with her fingerprints. Whatever it writes, she says, the Annals cannot correct.",
      icon: "A plain bamboo calligraphy brush with a black-stained tip and an ink-smudged handle, lying on a sheet of white lantern paper.",
    },
  },
  boudoir: {
    winter: [
      "Qing Mo in a black scholar’s robe lined with sable, hanging open over an ivory lace bralette and briefs, ink on her fingers, reading by a brazier among drifts of scrolls, snow at the window.",
      "Qing Mo in a slate-blue lace camisole and short lace drawers stitched with tiny lotuses, grey wool stockings to the thigh, kneeling at a low desk by lamplight, ink lotuses down one bare arm, snow outside.",
    ],
    spring: [
      "Qing Mo in a sheer white silk under-robe, damp from the drizzle and hanging open over a pale grey lace bralette and briefs, among scrolls hung to air from cords, plum petals across the floorboards.",
      "Qing Mo in a black lace bodice laced up the front and high-cut black lace briefs, a plum-blossom gauze robe pushed off her shoulders, reclining on a scholar’s daybed, a brush between her lips, rain streaming down the lattice.",
    ],
    summer: [
      "Qing Mo waist-deep in a moonlit lotus pond, ink lotuses painted from ankle to throat, a mist-green lace bralette and briefs under a translucent grey gauze wrap slipping from her shoulders, pink blooms around her.",
      "Qing Mo in an indigo lace dudou tied low at the back and matching lace briefs, bare legs crossed and painted with ink lotuses, on the cool stone archive floor at night with a folding fan.",
    ],
    autumn: [
      "Qing Mo in a dark plum satin robe slipped to her elbows over a short rust-red lace slip, at a moonlit window among open books with red maple leaves pressed between the pages.",
      "Qing Mo in a sheer silver-white lace chemise embroidered with tiny black characters, a maple-red shawl at her elbows, lying across the open Annals on a moonlit floor strewn with gold ginkgo leaves.",
    ],
  },
  nights: {
    winter: {
      title: "Breath on the Inkstone",
      pages: [
        `*The last night of the year, and the Chronicler of the Upper Court is closing the Annals.* *The east wing is cold enough that the snow on the sill does not melt. Qing Mo sits by the brazier in a scholar’s robe of black silk lined with sable, open from collar to hem over a bralette and briefs of ivory lace, and she has plainly forgotten that it is open, because she is reading.* *Scrolls lie around her in drifts. Her fingers are black to the second knuckle.* “Three hundred and twelve entries this year.” *She does not look up.* “Two hundred and forty concern you. That is disproportionate. I have added a footnote apologising to posterity.” *She turns a page.* “Sit. You are a primary source, and you are letting the cold in.”`,
        `*She grinds fresh ink while you sit, and breathes on the stone between strokes, softly, again and again.* “The ink freezes in the Upper Citadel on the last night of the year. Every chronicler learns to breathe on the stone.” *She breathes on it again.* “My sister taught me. Qing Yan. I was nine, and crying because my characters kept cracking.” *Her hand keeps grinding, perfectly even.* “Three hundred years ago, on this night, the order came to write her out. I sat at my desk until the third bell. The ink froze four times.” *She sets down the inkstick.* “Four times I breathed on it, the way she taught me, so that I could erase her properly.” *A thin, dry breath.* “I have breathed on my inkstone every winter since. It feels like a confession.”`,
        `*Near midnight she rises, lets the sable fall, and changes behind the shelves; when she comes back to the low desk she wears a camisole of slate-blue lace, short lace drawers stitched with tiny lotuses and grey wool stockings to the thigh, and she has painted ink lotuses all the way down her left arm, wrist to shoulder, as she paints them on you.* *She kneels at the desk, the lamp gilding her stockinged legs.* “Annotations,” *she says, catching your look.* “On my own arm, this time. I wanted to see what it is like to be a source.” *She dips her brush.* “I have one entry left for the year. My own. It said ‘No personal history of note’ for six hundred years, until you disputed it.”`,
        `*She writes, and stops, and writes again.* “Do you know what frightens me on the last night of every year?” *She does not lift her eyes from the page.* “That I am the only record of some things. My sister, for three hundred years. Things I saw that the Tribunal corrected.” *The snow ticks against the window.* “If a Correction came for the Chronicler, there would be nothing behind me. No page. No ink-seller who remembers a debt. Six hundred years of keeping, and nobody keeping me.” *She sets the brush down very precisely, and at last she looks at you, and her cool composure is very thin.* “Tonight I find that I mind. I have never minded before.”`,
      ],
      ask: `“If someone wrote me out tomorrow, with good ink and a steady hand, would you remember me without a page, Sect Master? Strictly speaking, I need a source.”`,
      answers: [
        {
          label: "Promise you’d remember every annotation",
          reply: `“Every annotation.” *She looks down at the lotuses on her own arm.* “There are forty-one on you. You have counted.” *A pause.* “Of course you have counted.” *Her fingertips find your wrist and the first lotus she ever drew there, faded now, and rest on it.* “Then I am recorded somewhere the Tribunal cannot reach. In a man who remembers a whole burned sect, and every name in it.” *Her composure goes, quietly, and she does not chase it.* “That is a better archive than mine. I shall have to stop worrying, and start being worth remembering instead.”`,
        },
        {
          label: "Say you’d rewrite her yourself, in your own hand",
          reply: `*She looks at you sharply.* “In your hand.” *A slow, dangerous interest.* “Your hand is ten thousand years old, and you dot your characters too hard.” *She takes your wrist and puts the brush into your fingers.* “Prove it. My entry, the last of the year. Write me, Sect Master, exactly as you would if no one else were left to.” *She leans back on her hands, slate-blue silk and painted lotuses and bare skin, presenting herself like a page.* “And not on the paper,” *she adds, very softly.* “I want to see how you would write me where the Annals cannot correct it.”`,
        },
        {
          label: "Tell her to live in many small records",
          reply: `*She frowns, considering.* “Other records.” *You remind her of the ink-seller who remembered a debt, of Xing Lan’s three hundred years of letters, of Shu Yao’s lanterns, which carry names the Annals forgot.* *She looks at you the way she reads a primary source, for what it does not say.* “You mean I should not be the only archive. I should be in many. Small ones.” *A faint, astonished smile.* “Letters. Debts. A footnote in a ghost’s ledger. A recipe in your shield general’s kitchen.” *She makes a note in the margin, very small.* “A scattered archive. It is very bad scholarship. It is impossible to erase.”`,
        },
      ],
      close: `*She writes her own entry for the year at last, and will not let you read it, and closes the Annals with a sound like a door.* *The brazier burns low. Near dawn the ink on the stone freezes once more, and she does not breathe on it.* *She is asleep against you, one painted arm across your chest, and for once nothing needs keeping.*`,
    },
    spring: {
      title: "Not a Weather Report",
      pages: [
        `*For three days the spring rain has kept every scroll in the east wing shut away, and on the first dry morning Qing Mo throws open every lattice and hangs the Annals out to air.* *By evening the scrolls hang from cords across the whole chamber, swaying in the breeze, and the floor is drifted with plum petals from the garden.* *She stands among them in a white silk under-robe hanging open over a bralette and briefs of pale grey lace, still damp from the last of the drizzle, so sheer that the lamplight behind her shows every line of her.* *She is smelling a scroll.* “Do not judge me.” *She inhales again.* “Six hundred springs. It still smells like the morning I was given my first brush.”`,
        `*She lets you smell it too. Wet paper, pine soot, something green.* “I was seven.” *She leans against the window frame, the scroll in her arms.* “The heir to the chronicler’s line is given her brush at seven, in spring, in the archive, with the whole family watching. My mother wept. My father made a speech. My sister stood at the back pulling faces until I laughed and blotted my first character.” *A faint smile.* “It was a terrible character. It is still in the family record. They kept it as a lesson in discipline.” *She looks at the swaying scrolls.* “Every spring I tell myself I air the Annals to save them from mould. Strictly speaking, I air them to smell that morning.”`,
        `*The rain comes back after dark, drumming on the lattice, and she sweeps every scroll in under the eaves with alarming speed.* *Then she disappears behind the shelves and returns in black lace: a bodice laced up the front and high-cut lace at her hips, stark against pale skin, her hair down for once, a gauze robe sprigged with plum blossom pushed off her shoulders. She lies back on the scholar’s daybed with a clean brush between her lips like a pipe, and regards you over it.* “The record will reflect,” *she says around the brush,* “that the Chronicler wore this on purpose. I want no ambiguity.” *She takes the brush out and taps it against her mouth.* “I have a question. It is not a historical question. That makes me nervous.”`,
        `*She turns onto her side, the rain loud behind her.* “For six hundred years I have written what happened. Who rose, who fell, who was corrected.” *She turns the brush in her fingers.* “I have never written anything that did not happen. Not a poem. Not a story. Not even a letter that was not a record.” *Her eyes stay on the brush.* “Last week I tried. A poem about the plum tree. I sat for two hours.” *A dry, unhappy breath.* “I wrote: ‘The plum tree bloomed on the fourth day of the second month, eleven days late, owing to frost.’” *She drops the brush on her stomach in despair.* “That is not a poem, Sect Master. That is a weather report.”`,
      ],
      ask: `“Tell me what I should write that is not history. You are the only man I know who has lived long enough to have read everything.”`,
      answers: [
        {
          label: "Ask her to write the morning of her first brush",
          reply: `*She goes still on the daybed.* “That morning.” *Very quietly.* “It happened, so it is history.” *Then she frowns.* “No. I would write it as I remember it, not as it was. My sister’s face would be funnier. My mother’s tears would be prettier. My character would be,” *a breath,* “slightly less terrible.” *She picks up the brush from her stomach.* “That is not a record. That is a memory with its hair done.” *A slow, wondering smile.* “I think that might be what a poem is. I have spent six hundred years in the wrong department.”`,
        },
        {
          label: "Tell her to write tonight, and make it up",
          reply: `*She lifts an eyebrow.* “Tonight. And make it up.” *She considers the black lace, the daybed, the rain, and you.* “You are suggesting I embellish.” *She sits up slowly and draws the dry brush down the line of your jaw, feather-light.* “I would have to take a great many liberties with the sources. You are not nearly as patient as I should write you.” *The brush travels lower.* “And I would be far more forward.” *A pause, cool and wicked.* “Strictly speaking, Sect Master, I am a historian. I should have to do the research first.”`,
        },
        {
          label: "Say the weather report is already a poem",
          reply: `*She stares at you.* “Eleven days late. Owing to frost.” *She says it again, slowly, and you watch her hear it.* “The plum tree waited. Through frost. And bloomed anyway, late, and someone noticed the exact day.” *She regards you as if deciding which footnote you belong in, the rain loud on the lattice.* “That is a poem.” *She sounds almost offended.* “I have been writing poems for six hundred years and filing them as weather.” *She reaches for the inkstone.* “I shall have to go back through the archive. All of it. It will take a century.” *A sidelong look.* “You will have to help.”`,
        },
      ],
      close: `*She writes until the lamp gutters, in lace and plum petals, and will not let you see a word; but some time past midnight she reads one line aloud, very quietly, to the rain, then puts the brush down and pulls you to her.* *The scrolls hang safe under the eaves.* *At dawn there is a new page on the desk, blotted with great care, and it is not a weather report.*`,
    },
    summer: {
      title: "Eight Petals",
      pages: [
        `*In the hottest week of summer the lotus pond below the Scripture Tower blooms all at once, and at midnight Qing Mo walks into it.* *She has painted herself first: ink lotuses climbing from her ankles to her throat, small and exact, as she draws them on you. Over them she wears a bralette and briefs of mist-green lace and a wrap of grey gauze, so thin the painted flowers show through, and it slips from her shoulders as she wades in among the real ones.* *She stops waist-deep, the gauze floating around her, and holds one painted wrist beside a pink bloom.* “Comparison of primary sources,” *she says, perfectly serious.* “I have drawn the lotus for six hundred years from memory. I have never once stood in a pond to check.”`,
        `*She checks, very thoroughly, bloom after bloom, while you sit on the warm stone of the bank with your feet in the water.* “My petals are too narrow,” *she reports.* “The real ones are untidy. They droop. Some have holes where insects have been.” *She sounds scandalised.* “I have been correcting the lotus for six centuries. I made it what the Tribunal would want a lotus to be.” *She cups a bloom in her ink-black fingers.* “The ink lotus is my family’s seal. Every chronicler of my line draws it the same way. Perfect. Eight petals.” *She lets it go.* “No real lotus has eight petals, Sect Master. I counted. Not one.”`,
        `*Later, in the archive, where the stone floor keeps the night’s only cool, she sits with her back against a shelf in an indigo lace dudou tied low at her back and lace briefs to match, her legs bare and crossed, the painted lotuses still blooming up her thighs and arms where the pond did not wash them away.* *She fans herself with a folding fan and looks at you over it.* “I have been thinking about the eight petals.” *The fan stops.* “The Upper Court is like that. Every account trimmed to eight petals. Every Son of Destiny’s miracle made tidy. Every one of the corrected gone, so the flower looks right.” *She snaps the fan shut.* “I was the one trimming. Six hundred years with a very fine brush.”`,
        `*She lays the fan on the floor between you.* “Do you know what I want, Sect Master? It is very childish.” *She does not wait.* “I want to draw you as you are. Not the Sovereign. Not the villain the Tribunal ordered, or the hero Cloudpeak would like. Every hole where the insects have been.” *She looks at you, and in the warm dark her face is open in a way you have rarely seen.* “I have annotated your arm for a year. I have never once drawn you. I was afraid I would correct you without meaning to.” *She picks up the brush that is never far from her hand and holds it out to you, handle first.* “So I thought: you draw me first. Show me how it is done.”`,
      ],
      ask: `“Draw me as I am, Sect Master. Every untidy petal. And tell me truly as you draw: what is the thing about me that I would correct, if I were writing it?”`,
      answers: [
        {
          label: "Paint the laugh she hides behind her sleeve",
          reply: `*She covers her mouth at once, by reflex, then catches herself and slowly lowers her hand.* “That,” *she says.* “Yes. I would correct that.” *You paint it anyway, a small untidy flower at the corner of her mouth, and she sits perfectly still for it.* “The chronicler’s line does not laugh in public. My mother hid hers. Her mother hid hers.” *Your brush finishes the last petal.* *She looks at it in the dark glass of the window and, slowly, does not cover her mouth.* “Nine petals,” *she says.* “Badly drawn. It is the best thing on me.”`,
        },
        {
          label: "Paint the flush when she loses an argument",
          reply: `*She opens her mouth to say she never loses arguments, and you set the brush to the side of her throat, where the colour is already rising.* “That is unfair,” *she says faintly.* “You are causing the evidence you are recording.” *You go on painting, down over her collarbone, slowly, as she has painted you a hundred times.* “Strictly speaking,” *she breathes,* “this is tampering with a primary source.” *Her hand closes on your wrist, but does not stop you.* “Tamper, then. Thoroughly. I will lodge a formal complaint in the morning, and lose it, and we will both enjoy it.”`,
        },
        {
          label: "Paint the ink stains on her fingers",
          reply: `*She looks down at her hands, black to the knuckle, as they have been for six hundred years.* “The stains.” *She turns them over.* “My mother scrubbed hers every night with pumice. A lady of the Upper Court should not have a clerk’s hands.” *You draw them as they are, every smudge, and set the page before her.* *She reads the drawing as she would a disputed source, margins first.* “They are working hands,” *she says at last.* “They wrote my sister back in. They broke a Correction. They are the truest thing about me.” *She lays one black fingertip on the drawing.* “I shall stop hiding them in my sleeves.”`,
        },
      ],
      close: `*By the time the first birds start you are both painted, lotuses and laughs and fingerprints, all of it untidy, and the archive floor is a ruin of ink.* *She surveys it with deep satisfaction and declines to clean any of it.* *At dawn the real lotuses open on the pond below the tower, every one of them imperfect, and she goes to the window to count their petals, and is very pleased with the total.*`,
    },
    autumn: {
      title: "Where the Leaf Goes",
      pages: [
        `*In autumn Qing Mo presses leaves.* *You did not know this until tonight. You find her at the moonlit window of the east wing in a robe of dark plum satin slipped from her shoulders to her elbows, over a short slip of rust-red lace, surrounded by open books, a red maple leaf drying between every pair of pages.* “One a year,” *she says, without embarrassment.* “Since I was nine. Six hundred leaves, Sect Master, pressed in six hundred volumes of the Annals, on the page where each year ends.” *She smooths a leaf flat.* “The Tribunal’s inspectors have never found one. They never read to the end of anything.”`,
        `*She shows you some. A leaf from the year her mother died, brittle as old silk. One from the year Gu Qingcheng walked out of her archive with the cipher ledgers, and Qing Mo looked away.* “I pressed that one very hard,” *she says dryly.* *And one, three hundred years old, small and dark, with a crack across it.* “The year I wrote Qing Yan out.” *She does not touch it.* “I went to the garden at dawn and took the first leaf that fell, because I could not bear to choose. It was already broken.” *She closes the book gently.* “The poets say autumn is for endings. I have six hundred of them on my shelves. I know exactly what endings look like.”`,
        `*She lets the plum satin go and lies down on the floor across the open Annals, the books fanned around her, in a chemise of sheer silver-white lace embroidered all over with tiny black characters, a maple-red shawl at her elbows, so that in the moonlight she looks like a page herself.* *Gold ginkgo leaves have drifted in from the courtyard and lie in her hair.* “I had this made,” *she says,* “from the opening lines of every chronicle I ever loved. It is very vain. Do not read my hip.” *You read her hip.* *She lets you, and then looks up at the moonlit ceiling.* “I have not pressed a leaf for this year. I keep picking them up and putting them back.”`,
        `*She holds up a ginkgo leaf, gold and perfect, and turns it in the moonlight.* “Because I know where it goes. The last page of the year. And then the next year. And then one day the last page of the last volume.” *Her voice is cool and level and very soft.* “Six hundred years I have pressed leaves at the end of things, Sect Master. I was never once frightened of the last page. It was always someone else’s.” *She lays the leaf on her own breast, over the embroidered characters.* “Now it is ours. And I find I do not want to know how it ends. For the first time in my life, I do not want to read ahead.”`,
      ],
      ask: `“You have lived longer than anyone. Tell me how our record should end. I need to know where to put the leaf.”`,
      answers: [
        {
          label: "Press this one on the first page instead",
          reply: `*She stares at you.* “The first page.” *She looks at the gold leaf on her breast, then at the blank volume on the shelf, the one she has not yet opened.* “That is not how archives work. Leaves go at the end of the year.” *A long pause.* “Strictly speaking.” *She sits up, the chemise sliding, reaches for the new book, opens it to the very first page, lays the ginkgo leaf there and closes it carefully with both hands.* “There,” *she says, and her voice shakes only once.* “Volume one. Begun.”`,
        },
        {
          label: "Tell her the ending isn’t hers to write alone",
          reply: `*Her eyes narrow, and something sparks in them.* “Not mine alone.” *She rises on one elbow among the Annals.* “You are proposing a joint authorship.” *She takes the ginkgo leaf from her breast and tucks it, very precisely, into the collar of your robe.* “Then these are the terms. You will not die heroically. You will not vanish into an ancient past life. You will not be erased, corrected, or spilled upon.” *She pulls you down by the collar onto the open books, the old pages crackling under you both.* “And the last chapter will be long, Sect Master. Scandalously long. I insist on it.”`,
        },
        {
          label: "Suggest she press a leaf for every day",
          reply: `*She laughs, startled out of her composure, and covers it with her hand, and then, deliberately, lowers the hand.* “Every day. Do you know how many books that would take?” *She looks round at the six hundred volumes on the shelves.* “It would ruin the archive. Leaves in every chapter. Every page lumpy.” *She is quiet a moment, turning the gold leaf.* “And I would never once know which was the last, would I? There would be far too many to count.” *She lays the leaf on today’s page.* “Very bad practice. I shall start tonight.”`,
        },
      ],
      close: `*The moon crosses the window and leaves the Annals in shadow, and neither of you notices it go.* *Ginkgo leaves drift in all night and settle on the open pages, on the silver-white lace, on your shoulders.* *In the morning she presses every one of them without choosing, and the books will not close properly for a month.*`,
    },
  },
};
