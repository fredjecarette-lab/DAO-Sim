import type { SeasonWriting } from "./types";

/** Saintess Xing Lan’s seasons. Canon: realmHalls/starfall_celestial_court.ts (the Lamp Tower, the Meteor Terraces,
 *  Fallen Star Village and its crater pond, Rou, Archivist Lian), realmNights/xinglan.ts (by her first night she is
 *  ageing again), companions/packC.ts, walkTidbits/groupG.ts (the orchid, the little toad). */
export const SEASONS_XINGLAN: SeasonWriting = {
  id: "xinglan",
  turn: {
    winter: `*She brushes frost from the brass of an astrolabe with one cold fingertip.* “Winter, Sect Master. Frost on the dome’s ribs, snow on the Last Stair, and the village will light its lamp at New Year.” *She doesn’t look round.* “I foresaw the first snow to the hour. I didn’t foresee wanting to show it to anyone. That’s new, and slightly irritating. Come up.”`,
    spring: `“Spring. The orchids round the crater pond are budding, and the star-maidens are polishing the astrolabes as if the sky had got dusty over the winter.” *She sets down her brush.* “For five hundred springs I knew exactly what would bloom, and when. This year I’ve decided not to read ahead.” *A small, cool smile.* “You’ll have to tell me, Sect Master. Don’t spoil it.”`,
    summer: `“Summer. Short nights; the meteors have to hurry.” *She lies on her back under the open dome with an almanac open on her stomach, and doesn’t get up.* “I’ve made a list of things to do with the long evenings. It has eleven lines.” *She turns a page without reading it.* “You’re on it, Sect Master. Don’t ask which line. I haven’t decided whether to tell you.”`,
    autumn: `*Silver smoke drifts up from the terraces behind her, where last night’s stars came down.* “Autumn. The great showers. Every star that falls over Starfall falls toward the one I was born under; I used to find that oppressive.” *She tucks a strand of hair behind her ear.* “This year I counted them for you instead. Four thousand and six. You owe me a cup of tea for each.”`,
  },
  outfits: {
    winter2:
      "A padded jacket of violet silk over long white skirts, two silver crescents in her hair, mittened hands round a clay lamp, in the snowy lanes of Fallen Star Village.",
    spring:
      "A lavender and white outing dress with star-stitched sleeves, hair half up in silver crescents, kneeling by the crater pond among budding white orchids, a book on her knee.",
    spring2:
      "A hooded rain cape of oiled frost-grey silk over a deep violet dress, a paper umbrella printed with constellations, spring rain on the crystal Meteor Terraces.",
    summer2:
      "A sleeveless robe of violet silk tied at the waist, barefoot, hair in one loose braid, lying on the silver star-inlaid floor beneath the open dome with an almanac.",
    autumn:
      "Scholar’s robes of deep violet under a short frost-silver jacket, ink on her fingers, a brush behind one ear, among the turning astrolabes of the Astrolabe Gallery.",
    autumn2:
      "A long lavender cloak over a white dress, a basket of star-orchids on one arm, watching a meteor shower from the smoking crystal Meteor Terraces at dusk.",
  },
  festival: {
    title: "Lanterns for the Orchid",
    painting:
      "Saintess Xing Lan in a plain grey hood beside the Sovereign at a round crater pond ringed with glowing white orchids, a grey-tiled village around them, sending small orchid-painted lanterns up among falling meteors toward silver spires far above.",
    pages: [
      `*She takes you down, not up.* *Off the Last Stair, along the southern shore, to a village of grey tiles built round a still, round pond, where a paper lantern painted with a white orchid hangs from every doorway.* *Xing Lan wears a plain grey hood over her hair and no circlet, and walks with her hands in her sleeves like a clerk on a holiday.* *Nobody looks at her twice.* “Rule one,” *she says crisply, under her breath.* “Nobody here has ever seen Heaven’s Daughter, and tonight nobody is going to. Rule two: if a child offers you a lantern, you buy it. Rule three…” *She stops.* “There isn’t a rule three. I thought there would be. Walk.”`,
      `*At the crater pond the whole village has gathered, old and young, a lantern in every hand; white orchids glow faintly round the water’s rim, as they do on meteor nights.* *An old woman with clay on her sleeves is selling lanterns from a basket, and calls each child who buys one ‘Orchid’, for luck.* *Xing Lan stands very still beside you.* “Every year since the Court took a girl from this village,” *she says, so quietly that only you can hear,* “they have sent lanterns up on this night. To fetch the orchid down.” *Her voice is crisp; her hands in her sleeves are not.* “I watched them rise from my tower window for five hundred years. I thought they were prayers to Heaven. I thought they were for Heaven.”`,
      `*A small girl tugs your sleeve and holds up a lantern painted with a lopsided orchid; you buy it, as instructed, and she runs off shrieking with the coin.* *Xing Lan takes the lantern from you and turns it in the light, studying the brushwork as if it were a chart.* “The petals are wrong,” *she says.* “Five, not four. It’s an excellent likeness.” *Overhead, the first meteor of the night draws a silver line across the dark, then another, and a sigh goes round the pond.* “I foresaw the shower to the minute,” *she remarks.* “I always do.” *She lifts her face to it, and her hood slips back.* “I didn’t foresee standing down here to watch it. Light it, Sect Master, before I start predicting things.”`,
    ],
    ask: `“Lanterns go up from here, Sect Master, and stars come down; it’s the one night they pass each other. Tell me what you wish for. Quickly, before I guess.”`,
    wishes: [
      {
        label: "Good starsteel for Cloudpeak’s forges, every season",
        reply: `*She sighs, the small sigh she keeps for apprentices who give the sensible answer.* “You’ve wasted a lantern on a ledger entry.” *But she watches it rise with something like approval.* “Archivist Lian will be thrilled. She’ll enter it as a formal request from the sky.” *A dry glance.* “Very well. The first cut of every crater, Sect Master, after the piece we throw back for the star that missed. Your forges won’t go short. Practical men are rare up here.”`,
      },
      {
        label: "To read the sky without being read by it",
        reply: `*She looks at you sharply, as if you had quoted something she once wrote in a margin.* “That’s the whole trick, and nobody knows it.” *She watches the meteors a long moment.* “The sky reads back, you know. Stare at a chart for a century and it starts writing you into it.” *Her mouth curves, very slightly.* “Look up as often as you like. Just never forget which of you is holding the brush.” *She nudges your elbow.* “You are. I checked.”`,
      },
      {
        label: "That the orchid comes down whenever she likes",
        reply: `*The lantern string goes slack in her fingers.* *Around you the village is laughing and pointing at the lanterns; nobody sees the Saintess of Starfall put the back of her wrist to her eyes, briefly, crisply, like blotting ink.* “Whenever she likes,” *she says.* “Not fetched. Not sent. Whenever she likes.” *She clears her throat.* “That’s a terrible wish, Sect Master. It isn’t even yours. It’s hers.” *A pause.* “She accepts it. Don’t make a note.”`,
      },
    ],
    close: `*The lantern climbs past the meteors, one small warm light going the wrong way among the silver, until the Court’s spires swallow it.* *On the walk back she buys one more from the old woman, lights nothing, and gives it to you folded.* “They sell them in pairs here,” *she says.* “One to send, and one so you remember you sent it. Don’t lose it. I’ll know.”`,
    keepsake: {
      name: "Xing Lan’s Orchid Lantern",
      desc: "A small paper lantern from Fallen Star Village, painted by a child with a lopsided white orchid of five petals, sold in pairs on the festival night. One went up; this one stayed.",
      icon: "A small folded paper lantern painted with a lopsided white five-petal orchid, a violet cord, a faint silver glint of starlight.",
    },
  },
  boudoir: {
    winter: [
      "Xing Lan curled in a nest of white furs by the frosted round window of the Lamp Tower, in a lavender lace chemise slipping off one shoulder over matching high-cut briefs, bare legs tucked under, the lamp glowing.",
      "Xing Lan kneeling on silver cushions under the open dome as snow and starlight fall, in a frost-white lace balconette, garter belt and sheer stockings, a long white ermine cloak hanging open, a silver crescent at her throat.",
    ],
    spring: [
      "Xing Lan lying among white orchid petals on violet sheets in a pale lilac lace dudou embroidered with silver stars, tied at neck and waist, matching lace briefs, hair loose, spring rain streaking the round window.",
      "Xing Lan on a rain-wet balcony of the Lamp Tower at lavender dawn, a sheer white gauze robe stitched with orchids soaked and clinging over a silver-grey lace bralette and briefs, one hand held out to the rain.",
    ],
    summer: [
      "Xing Lan stretched on the cool star-inlaid floor beneath the open dome on a hot night, in a violet lace teddy cut high at the thigh, bare legs, a silver chain at one ankle, an almanac on her stomach.",
      "Xing Lan in the crater pond at night among floating white orchids, water to her ribs, in a wet frost-silver lace breast-band and high-cut briefs, fireflies on the bank, meteors reflected around her, the village dark.",
    ],
    autumn: [
      "Xing Lan on violet cushions strewn with star-charts and fallen red leaves, in a dove-grey lace corset laced with silver ribbon and frost-white lace briefs, a maple-red shawl slipping to her elbows, a brush in ink-stained fingers.",
      "Xing Lan at the Lamp Tower’s arched window under an autumn moon and a meteor shower, a silver lace bodysuit cut high on the hip under a long open robe of sheer smoke-violet silk, silver crescents in her hair.",
    ],
  },
  nights: {
    winter: {
      title: "Her First Cold",
      pages: [
        `*The top room of the Lamp Tower smells of ginger and honey, and the culprit stands steaming on the table by the frosted window, untouched, beside a stack of handkerchiefs.* *Xing Lan sits curled in a nest of white furs with her bare legs tucked under her, in a chemise of lavender lace so fine the lamplight passes through it, briefs to match, sliding off one shoulder; the tip of her nose is pink.* *She sneezes, crisply, into a handkerchief, and looks at it with the expression of a scholar finding an error in a classic.* “Don’t,” *she says.* “Rou has already laughed. The star-maidens have already laughed. Archivist Lian entered it in the ledger.” *She sniffs, with dignity.* “I have a cold, {name}. My first in five hundred years.”`,
        `*You sit down on the furs, and she leans against you at once, which she would never do without a fever.* “For five centuries winter couldn’t touch me,” *she says into your shoulder.* “I stood on the Last Stair in blizzards reciting heroes’ speeches back at them, and my lips never even chapped. Heaven had me preserved, like a pressed flower in a book it meant to give away.” *She sneezes again and swears, which you have never heard her do.* “Now my hair grows. My nose runs. My feet are cold, really cold, in a way I’d only read about.” *She holds up a pink-tipped finger.* “I’m appalled, and I keep catching myself delighted. I sat in the snow on the terrace this morning on purpose, to see what would happen. This happened.”`,
        `*Later, when the ginger has been drunk under protest, she climbs the narrow stair to the observatory floor, and you follow her out under the open dome, where snow is falling straight down out of a clear sky full of stars.* *She kneels on the silver cushions in the middle of it, in a frost-white lace balconette, a garter belt and sheer stockings under a long white ermine cloak worn open, a silver crescent at her throat, and turns her face up so the flakes land on it.* *They melt. She watches them melt on her bare skin with enormous interest.* “Five hundred years they bounced,” *she says.* “Literally. Off. As if the sky were being polite.” *A flake lands on her lashes, and she blinks, and laughs, and then is suddenly quiet.*`,
        `*She looks down at her hands in the starlight, at the faint red the cold has put across her knuckles.* “Here’s the part I worked out in the bath, since you’re here and I’ve a fever and no shame.” *She says it like an unwelcome forecast, quickly.* “If I can catch cold, I can grow old. If I can grow old, winters count. Old women die in winter, {name}; it’s in every almanac I ever read.” *Snow settles on the white fur at her shoulders.* “For five centuries I didn’t have a number. Heaven had one, but I wasn’t allowed to see it. Now I have one again, and nobody knows it, not even me.” *She looks up at you, flushed and fierce and frightened.* “I like numbers. I want one.”`,
      ],
      ask: `“How many winters do you want with me, {name}? Give me a number. A real one. I’ll write it down.”`,
      answers: [
        {
          label: "Every one you have. I’ll count them",
          reply: `*She stares at you through the snow.* “That isn’t a number.” *You tell her it is: it is exactly the right number, and you will keep the tally.* *She regards you as she regards an uncatalogued star.* “You’ll count them,” *she says.* “So I don’t have to.” *Her mouth trembles, and she presses it flat, and it trembles anyway.* “Five hundred years I counted everything. Heroes, drafts, the marks on a panel at nine.” *She pulls the ermine round you both, so that you are inside it with her, cold and bare and warm.* “Very well. You count. I’ll just have them.” *A sniff.* “Start with this one. It has a cold in it. Mark it down.”`,
        },
        {
          label: "Ten thousand. Then we renegotiate",
          reply: `*She laughs so suddenly she sneezes, and then laughs harder.* “Ten thousand!” *She wipes her nose on a corner of priceless ermine, outraged at herself.* “You can’t; I’m mortal now, I checked, I have a cold to prove it.” *You point out that you are the Sovereign of Cloudpeak and have overturned worse numbers.* *She looks at you with narrowed, streaming, delighted eyes.* “Ten thousand winters of me sneezing on you.” *She considers.* “Fine. Ten thousand, with a clause allowing for revision. I’ll draft it.” *She pulls you down into the fur and the snow.* “You’ll sign it in the morning. I want it in writing before I’m sensible again.”`,
        },
        {
          label: "Don’t count winters. Count springs",
          reply: `*She goes still, a flake melting on her cheek.* “Springs.” *She turns it over as if it were a stone with something living under it.* “Every winter ends in one.” *You tell her: the winters are only the gaps. The springs are what you count toward.* *She looks out over the dome at the snow falling silver into the dark.* “I’ve read ten thousand years of Heaven’s calendars,” *she says slowly,* “and every one of them counted the winters. Deaths, famines, the cold years.” *A small, crooked smile.* “Not one counted the springs.” *She takes your hand under the ermine.* “Then here’s my number: the next one. And then the next. I’ll tell you when I run out.”`,
        },
      ],
      close: `*She falls asleep in the end, feverish and pleased, wrapped in ermine and you, with snow settling on the silver cushions round you both and melting where it touches her.* *Some time before dawn she wakes, sneezes, says “Mark it down,” and sleeps again.* *In the morning Rou finds the Saintess of Starfall in bed with a red nose and a cup of ginger, humming, and decides not to ask.*`,
    },
    spring: {
      title: "Something Small",
      pages: [
        `*The star-orchids are blooming in the crater pond far below, and she has had a basket of them brought up the tower and scattered, quite unscientifically, over violet sheets.* *Spring rain ticks against the round window. The clay lamp burns low on its ledge.* *Xing Lan lies among the petals in a dudou of pale lilac lace embroidered with small silver stars, tied at her neck and at her waist, briefs to match, her hair loose and dark over the white flowers, one bare knee drawn up.* *She is holding a single orchid over her face and studying it against the lamplight.* “Five petals,” *she says.* “Every painter in the Nine Provinces gives it four. The village children get it right.” *She lowers it.* “Come here, {name}. I’ve something to confess, and it’s about my name.”`,
        `*She lays the orchid on your chest as you lie down beside her, and arranges it, precisely.* “The spring after I was born, an orchid came up in the crater where they found me. My mother named me for it. Lan.” *She says the word as if it belonged to a language she used to speak.* “That was my name for six years. Then a man in a robe like the night sky called me Heaven’s Daughter, and the Court wrote that on every chart, and the village was forbidden to say the other one.” *Her fingers move on the petals.* “Five hundred years. Saintess. Daughter. Fairy. Prize. ‘Her’, in ninety-six heroes’ speeches.” *A small, cool laugh.* “Nobody has called me Lan since I was six. I’m not even certain I’d answer.”`,
        `*Toward dawn she rises without a word and opens the tall door onto the tower’s little balcony, and the spring rain comes in, soft and grey and smelling of the terraces.* *She goes out into it barefoot in a silver-grey lace bralette and briefs and a robe of sheer white gauze stitched with orchids, caught up from the chair, and in a few breaths the robe is soaked through and clinging to her, pale as the orchids, and she does not seem to notice.* *Far below, the village is waking: a few lamps, a cart, the crater pond grey in the rain.* *She holds one hand out over the rail, palm up, and lets the rain fill it.* “My mother called me her little toad,” *she says over her shoulder.* “I used to run out in storms to catch frogs. I was not a decorous child.”`,
        `*She tips the rain from her palm and watches it fall the whole height of the tower.* “Here’s the shameful part.” *Her voice stays crisp; she does not turn round.* “I’ve been the most named woman in the world for five centuries, and I have never once had a name that was only for being near someone.” *The wet gauze lifts and settles on her back as she breathes.* “Not a title. Not a role. Something small. Something you’d say with your mouth full at breakfast, or across a room without looking up.” *She glances back at you, rain on her lashes, a faint flush climbing from her throat.* “I’ve wanted for a very long time to be called something small, by someone. I’ve decided who.” *A pause.* “Now you have to decide what.”`,
      ],
      ask: `“When nobody’s listening, {name}, and I’m nobody’s Saintess: what will you call me?”`,
      answers: [
        {
          label: "Lan. Just Lan",
          reply: `*For a moment she doesn’t move at all; then she turns round on the wet balcony, very slowly, as if someone had called her from across a lane.* “Say it again.” *You say it again.* *She closes her eyes.* “I answered,” *she says, astonished.* “I wasn’t sure I would. I turned round before I’d decided to.” *Rain runs down her face, and some of it isn’t rain.* “Five hundred years, and it was still there under all the others, like the first draft under a scraped page.” *She comes in out of the rain and stands dripping in front of you.* “Only you. Only in here, and at breakfast. If the Court hears it, I’ll have to have you executed.” *She kisses you.* “Again.”`,
        },
        {
          label: "My little toad",
          reply: `*She whirls round, gauze flying, and points a dripping finger at you.* “No.” *You say it again, very gently.* *Her mouth opens, and closes, and then she begins, helplessly, to laugh, standing in the rain with her hand over her face.* “That is the least dignified name in the history of the Starfall Court.” *She peers at you between her fingers.* “It’s also the only one anyone ever gave me because they loved me, and not because of what I was for.” *She lowers the hand, flushed to the ears.* “Fine. Only in this room. And if you ever say it in front of Mo Qing I’ll put a frog in your bed, and I know exactly where to find one.” *She is still smiling.*`,
        },
        {
          label: "Whatever name you sign in your margins",
          reply: `*She stops, rain dripping off her fingers, and looks at you with sudden scholarly suspicion.* “You’ve been reading my margins.” *You have; she leaves her books open everywhere.* *Colour floods her face.* “Then you know.” *She comes in from the balcony, takes a book from the shelf by the bed, and opens it at the back, where, very small, in her crisp hand, beside a note on a misdated eclipse, is written a single character: 蘭.* “I’ve been signing it there since I was nineteen,” *she says.* “Where Heaven wouldn’t look. Nobody ever read the margins but me.” *She closes the book softly.* “Then it’s already yours. You found it. It counts.”`,
        },
      ],
      close: `*The rain stops at sunrise, and the wet gauze dries over the balcony rail like a flag no one has surrendered under.* *The orchids on the sheets are crushed to scent, and she lies among them with her head on your arm, saying the name over to herself under her breath, as if checking it against a text and finding, each time, that it scans.* *When Rou knocks with breakfast, the Saintess calls “Come in” in a voice the star-maiden has never heard from her, and nearly drops the tray.*`,
    },
    summer: {
      title: "The Crater Pond",
      pages: [
        `*Summer, and the top of the Court bakes like a kiln lid.* *The dome stands open to a sky so crowded with stars that it looks warm, and the night air does not move at all.* *Xing Lan lies flat on her back on the silver-inlaid floor among the constellations, where the crystal is coolest, in a teddy of violet lace cut high at the thigh, one bare foot drawn up, a fine silver chain round her ankle.* *An almanac lies face down on her stomach. She has not turned a page in an hour.* “It’s the Wolf,” *she says, without looking at you, when you lie down beside her.* “Under my left shoulder blade. It’s been the Wolf for ten thousand years. Do you know how hot a constellation gets?”`,
        `*She rolls onto her side to face you, the lace sticking to her damp skin.* “The heat makes me think of the crater.” *She says it lightly, as she says the worst things.* “Not that I remember it. I was newborn. But the village tells it every summer: the whole valley glowing, the earth hissing, the women afraid to go near.” *Her fingertip traces a star in the floor between you.* “And at the bottom of the hole, in all that heat, a baby, unburned, not even crying.” *She grimaces.* “Heaven’s handiwork. It wanted me unmarked so I’d keep. It never asked whether I minded being fireproof.” *She sits up.* “It’s a pond now. Orchids all round. Cool water, all the way down.” *She is already on her feet.* “Come on.”`,
        `*Fallen Star Village is asleep, every lamp out but one, when you come down to the crater pond with her in the dark.* *White orchids float on the water, glowing faintly, and meteors draw slow silver lines across its still face.* *She leaves the violet teddy on the grass and walks into the pond without hesitating, in a band of frost-silver lace across her breasts and high-cut briefs to match, until the water reaches her ribs and the orchids part round her.* *Then she stops, and stands very still, and you realise she is shaking.* “I haven’t swum since I was six,” *she says, in a perfectly level voice.* “I used to catch frogs in this. Before it was a pond it was a hole, and before it was a hole it was where I came from.”`,
        `*She looks down into the black water as if reading it.* “Heaven’s Daughter was born at the bottom of this,” *she says.* “Out of a star, in a fire, on purpose. Every page I’ve ever read about myself begins here.” *A meteor slides across the pond between you, reflected, and she watches it pass her waist.* “I want to go under, {name}. All the way down to the bottom, where they found me, and come up again on my own, in the dark, with nobody watching but you.” *Her teeth are chattering, though the water is warm.* “It’s a ridiculous idea. It’s the most ridiculous thing I’ve ever wanted. And I can’t read how it ends, because nobody ever wrote it.” *She holds out a dripping hand.*`,
      ],
      ask: `“Tell me honestly, before I lose my nerve: is it foolish, to want to be born a second time, at five hundred?”`,
      answers: [
        {
          label: "Not foolish. I’ll be here when you come up",
          reply: `*She looks at you three moves ahead, and does not like what she finds there, and likes it anyway, the orchids turning slowly round her.* “Here.” *She nods, crisply, as if confirming an entry.* “The first face. Babies see one face first, you know; it’s in all the treatises.” *She takes a breath, a real one, the kind you take before a stair you have never climbed, and goes under.* *The water closes. The orchids rock. The silence lasts longer than you like.* *Then she comes up a pace away, gasping, hair streaming, and finds you, and laughs and laughs, with water running out of her mouth.* “Unburned,” *she says,* “and very wet, and nobody wrote that.” *She throws her arms round your neck.* “Your face, first. I knew it would be, and I was still surprised.”`,
        },
        {
          label: "Foolish. Let’s go under together",
          reply: `*Her eyes widen, then narrow, delighted.* “Together.” *She looks at you as if you had defaced a manuscript in a way she approves of.* “That’s cheating. Nobody’s born in pairs.” *You point out that twins are.* *She makes a small, outraged sound that is almost a laugh.* “Twins. Heaven would have a fit.” *She takes both your hands under the water.* “On three, then. And if Heaven asks, we came up arguing.” *She counts to two and pulls you under early.* *You come up together, spluttering, tangled, orchids in both your hair, and she is laughing so hard she has to hold on to you.* “You were late,” *she says.* “I foresaw it.”`,
        },
        {
          label: "You already were, the night you refused",
          reply: `*She stops wading, the water lapping at her ribs.* “Refused.” *She says it as she once read it in a margin.* *You tell her she has been born twice already: once in fire, on Heaven’s page, and once the night she wrote her own word beside it.* *She looks down at her own reflection, broken into rings round her ribs.* “Then this isn’t being born,” *she says slowly.* “It’s only a swim.” *Her shoulders come down; the shaking stops.* “I came all the way down here to do something enormous, and you’ve made it small.” *She sounds almost cross.* *Then she lies back in the water, arms out among the orchids, floating, and looks up at the meteors.* “It’s much better small,” *she says.* “Come and float.”`,
        },
      ],
      close: `*You stay in the pond until the meteors thin and a cock crows somewhere in the village, and then you walk back up through the sleeping lanes with her hand in yours and her hair dripping down your arm.* *At the edge of the village a child at a window sees the two of you go by, wet to the skin, and waves.* *Xing Lan waves back without thinking, and then laughs at herself all the way up the stair.*`,
    },
    autumn: {
      title: "Page Ninety",
      pages: [
        `*It is the night of the great autumn shower, and through the arched window the sky over the terraces is raining silver.* *She has given up all pretence of cataloguing it.* *Xing Lan lies on her stomach among violet cushions strewn with star-charts and the red and gold leaves that blow up the tower stair every autumn and that nobody sweeps, in a corset of dove-grey lace laced with silver ribbon and frost-white lace at her hips, a maple-red shawl slipping to her elbows, ink on her fingers, a brush between her teeth.* *A thick book lies open in front of her, and she is reading it with her hand flat over the right-hand pages, as if to stop them escaping.* “Don’t talk,” *she says round the brush.* “I’m on page ninety. I don’t know what happens. It’s unbearable.”`,
        `*She takes the brush out of her mouth and points it at you.* “I used to read the last page first.” *A confession, crisply delivered.* “Every book, from the age of seven. Then I didn’t need to; I could read the end of anything, books, wars, men on stairs. I knew every ending in the world before it happened, {name}, and autumn was always the worst of it.” *She gestures at the leaves.* “Everything ending at once, on schedule, exactly as written.” *She looks down at her hand on the closed pages.* “This year I’ve stopped. I haven’t read the end of anything since the spring. Not one book. Not one star.” *Her mouth twitches.* “It turns out I’m an extremely anxious reader. Mo Qing would be insufferable.”`,
        `*She closes the book on her finger, rises, trades the corset for a bodysuit of silver lace cut high on the hip, and goes to the arched window, picking up on the way a long robe of smoke-violet silk so sheer the meteors show through it; she puts it on and does not tie it.* *Two silver crescents hold back her hair.* *The great shower is at its height: the sky over the Court full of falling light, every streak of it bending toward the lodestone on the terraces, toward the star she was born under.* *She leans in the window with the book against her breast and watches them come down.* “They all fall here,” *she says.* “Every one. They don’t get a choice. It’s the only ending a star has.” *A leaf blows in past her and settles at her bare feet.*`,
        `*She turns her head and looks at you across the room, the robe stirring open in the cool wind, silver light on her skin.* “Here’s the trouble.” *Her voice is cool and very careful.* “I’ve read the ends of ninety-six love stories, all of them about me, and every one ended the same way: a wedding, a throne, and the last line, ‘and they lived for ever, as Heaven intended.’” *She grips the book.* “For ever was the threat. I’d have been bored to death in a decade.” *A meteor crosses behind her head like a struck match.* “Ours I haven’t read. I can’t. And I find that every autumn, when everything ends on schedule, I lie awake wanting just one line of it, so I know there is one.” *She does not predict this.* “Only one.”`,
      ],
      ask: `“Tell me one line from the end of ours, {name}. Not the whole page; I’d never forgive you. Just one line.”`,
      answers: [
        {
          label: "“And she was surprised.”",
          reply: `*She stares at you.* *Then she laughs, low and helpless, and leans her head back against the window frame with her eyes shut.* “That’s the last line?” *You tell her it is the last line, and also every line before it.* “It doesn’t scan,” *she says.* “It doesn’t end anything. It just goes on happening.” *She opens her eyes, and they are wet and very bright.* “I’ve read ten thousand endings, and not one of them had the heroine surprised on the last page. They were all too busy being satisfied.” *She crosses the room and puts the book into your hands, closed.* “Keep it. Don’t tell me what happens. I’ll find out.”`,
        },
        {
          label: "There isn’t one. I burned the last page",
          reply: `*Her eyebrows go up, slowly, and her whole face lights with a wicked scholarly joy.* “Burned it.” *She looks at you as if you had defaced the only copy of a classic and improved it.* “The villain refused, and then he set fire to the ending.” *She comes away from the window, robe falling open, and stands over you.* “That’s outrageous. That’s the most irresponsible thing anyone has ever done to a manuscript.” *She tosses the book onto the cushions behind her, unread.* “Fine. No last page. We’ll keep writing until the paper runs out, and then we’ll make more paper.” *She pulls you up by the collar.* “I was raised in a library. I know how.”`,
        },
        {
          label: "It ends in an ordinary autumn, like this one",
          reply: `*Her brush stops above the catalogue, and a drop of ink falls on the falling-star column.* “Ordinary.” *She looks out at the shower, at the leaves on the floor, at the ink on her own fingers.* “Not a throne. Not a wedding in the stars. An autumn.” *You tell her: leaves on a stair nobody sweeps, a book she hasn’t finished, and her, old, complaining about her knees.* *She laughs, short and startled.* “My knees.” *She thinks about it with the gravity she gives a chart.* “Heaven would never write that. It wouldn’t think it worth the ink.” *She comes and sits beside you among the cushions, leaves and charts and all.* “It’s the best ending I’ve ever been offered,” *she says.* “I’ll spend the whole book getting there.”`,
        },
      ],
      close: `*The shower falls all night, and neither of you counts it.* *The book lies face down among the leaves with her finger-marks on page ninety, the smoke-violet silk ends up on the ledge of the arched window, and the silver ribbon comes undone, slowly, in no order any draft would have chosen.* *At dawn the terraces are smoking with new stars, and she is asleep with her cheek on your chest, not having read ahead.*`,
    },
  },
};
