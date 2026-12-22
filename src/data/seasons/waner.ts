import type { SeasonWriting } from "./types";

/** Ye Wan'er’s seasons. */
export const SEASONS_WANER: SeasonWriting = {
  id: "waner",
  turn: {
    winter: `“Winter, my saint. The season when everyone stays indoors and plots~” *She tucks her cold fingers into your sleeve without asking.* “Half the Alliance is snowed in with relatives it hates. By spring there’ll be three feuds and a poisoning, and I’ll only have watched. Mostly.” *She wriggles her fingers.* “Keep my hands warm, darling. I need them for applause.”`,
    spring: `“Spring. Everything blooms, everyone falls in love, and every hero in the Nine Provinces goes looking for a maiden to rescue~” *Her fan snaps open.* “Dreadful season for villainesses, darling. We’re what the maidens get rescued from.” *She hooks her arm through yours.* “So I’ll spend it with the villain instead. The lines are better, and nobody rescues me from you.”`,
    summer: `*She lies along the top of the wall in the shade, one bare foot swinging.* “Too hot to scheme, my saint. Too hot to seduce anyone, even you, and I’ve tried twice since breakfast~” *Her fan stirs the air without much conviction.* “Summer is an intermission. Bring me plum wine on ice and sit where I can see you. The second act can wait for evening.”`,
    autumn: `“Autumn~ My favourite act. The leaves fall, the harvest’s counted, and every hypocrite finds out what he planted in spring.” *She plucks a red leaf from your hair and keeps it, tucked into her sleeve like a secret.* “I planted a great many things this spring, darling. Shall we go and see what’s come up?”`,
  },
  outfits: {
    winter2: "A close-fitting black brocade robe with crimson phoenix embroidery and a high collar, a crimson velvet hood, gold hairpins, perched on a snowy gate wall with plum wine.",
    spring: "A crimson silk outing gown with gold peach-blossom embroidery under a sheer black over-robe, painted fan, a flowering peach branch in hand, in a blossoming orchard at dusk.",
    spring2: "A black oiled-silk rain cloak lined with crimson, hood thrown back, gold earrings, a red paper umbrella over her shoulder, smiling on a rain-wet stone bridge in spring drizzle.",
    summer2: "A sleeveless crimson silk bodice and a black wrap skirt slit to the thigh, gold anklets, barefoot, reclining on a cool stone balcony over a lotus pond with her fan.",
    autumn: "A layered wine-red and black robe with gold maple-leaf embroidery, a black lacquer opera mask hanging at her hip, leaning on a theatre balcony rail among falling autumn leaves.",
    autumn2: "A deep plum riding robe with a crimson sash, a short black velvet capelet, black boots, hair in a high tail with gold pins, under red maples.",
  },
  festival: {
    title: "Lanterns for the Villainesses",
    painting:
      "A tiled rooftop above the Crimson Gorge river at night: Ye Wan'er in crimson festival silk sits on the ridge beside the Sovereign, releasing a red sky lantern painted with an opera mask, lit opera barges and floating lanterns on the dark water below.",
    pages: [
      `*Wan'er does not take you to the riverbank with everyone else. She takes you up a drainpipe.* *The roof of the Red Silk tea house in the Crimson Gorge has the best view on the river, she says, and no one ever thinks to look up.* *Below, the festival barges drift down the dark water one by one, each a lit stage, players in paint and silk mid-song while the crowds on the banks shower them with lanterns.* *She settles on the ridge tiles beside you with her skirts tucked under her and a covered basket on her knees.* “Opera night~ Every troupe on the river plays its finest tragedy, and the crowd throws lanterns at the one it loves most.” *Her fan points.* “Watch. They always choose the hero.”`,
      `*They do. On the nearest barge a young man in white armour sings over the body of a woman in crimson, and the banks erupt; lanterns rain on him until his barge glows.* *The woman in crimson lies perfectly still through all of it, as the dead must.* “That’s the Fox of the Willow Bridge. She seduces him in act two, poisons his brother in act three, and dies on his sword at the end so he can learn something.” *Wan'er watches the actress with professional attention.* “She’s very good. Look at her hand: she’s keeping time with the drum even while she’s dead.” *She lifts the cloth from her basket. Inside lie red paper lanterns, folded flat, each painted with a different mask.* “Nobody ever throws one for her. So I do.”`,
      `*She unfolds them one by one and you hold them while she lights the wicks: a fox, a jealous junior sister, a poisoner, a demoness, a courtesan with a knife.* “One for every villainess who died on this river this year. I keep count.” *They swell in your hands, warm, tugging upward.* “I started at fourteen. Ran away from Father’s house for a night, climbed this very roof, and sent one up for the Fox. The tea house owner caught me and was going to call the watch, and then he saw what I was doing and brought me a cup of tea instead.” *She smiles down at the river.* “He’s dead now. His daughter leaves the drainpipe loose for me.” *She lets go, and the first lantern rises.*`,
    ],
    ask: "“Everyone down there is wishing for the hero, darling. You’re up here with me. What does the villain wish for?”",
    wishes: [
      {
        label: "Cloudpeak rich, and its enemies poorer",
        reply: `“Oh, that’s not a wish, my saint, that’s a plan~” *She tilts her head, delighted.* “But very well. Fat coffers, full granaries, and every elder who ever sneered at your gate paying full price for your pills.” *She taps your nose with the closed fan.* “You’ll have it by autumn. I’ll see to the poorer part personally. Consider the wish a commission, and me very well paid.”`,
      },
      {
        label: "To read Heaven’s script and write past it",
        reply: `“Write past it.” *She savours the words like plum wine.* “Not tear it up. Not play along. Just keep writing after the page runs out, where Heaven never bothered to look.” *She watches a fox lantern climb past the moon.* “That’s where the good scenes are, darling. The ones no one wrote. I’ll be there when you find them, front row, taking notes, heckling the author.”`,
      },
      {
        label: "That she is never bored again",
        reply: `*She laughs, startled, and then stops laughing.* “Never bored.” *Her fan closes slowly.* “I was bored for twenty-four years. Every play, every suitor, every sect I ruined: I’d finish and feel nothing and want another.” *She leans her shoulder against yours on the ridge tiles.* “Not since the wall. Not one day.” *Quietly:* “You granted that the night I climbed it, {name}. Greedy man, wishing for things you’ve already given.”`,
      },
    ],
    close: `*The last lantern goes up, a crimson mask with a gold mouth, and the river below forgets it at once.* *Wan'er takes one more from the bottom of the basket, still folded flat, and slips it into your sleeve.* “The marquis’s wicked daughter. I made her for myself, years ago, and never sent her up.” *Her smile is crooked.* “Keep her. She isn’t dying this year.”`,
    keepsake: {
      name: "Ye Wan'er’s Mask Lantern",
      desc: "A red paper sky lantern, folded flat and never flown, painted with the mask of a marquis’s wicked daughter. Ye Wan'er made it for her own death scene, and gave it to you instead.",
      icon: "A red paper lantern folded flat, painted with a white opera mask with a gold mouth, a short unlit wick.",
    },
  },
  boudoir: {
    winter: [
      "Ye Wan'er lounges on a lacquered daybed by a glowing brazier in a crimson lace bodice and high-cut briefs, a sheer black silk robe fallen open, warming plum wine in a bronze pot, snow at the lattice.",
      "Ye Wan'er kneels at a frosted window in a gold lace balconette, garter belt and sheer black stockings, an open white fox fur coat sliding from one bare shoulder, black hair loose, gold pins, cold snowlight.",
    ],
    spring: [
      "Ye Wan'er reclines on a crimson rug under a flowering peach tree in a black lace dudou worked with a gold phoenix and matching briefs, a sheer crimson skirt slit to the hip, petals on bare skin.",
      "Ye Wan'er sits on a carved windowsill in spring rain, a short sheer black gauze robe stitched with peach blossom open over a crimson lace breast-band and high-cut briefs, painted fan, petals blowing in past her.",
    ],
    summer: [
      "Ye Wan'er lies on the cool stone floor of a water pavilion on a hot night in a black lace teddy cut high on the hip, held up by two crimson ribbons, gold anklets, lanterns on the lotus pond.",
      "Ye Wan'er stands thigh-deep in a moonlit lotus pond in a crimson lace bralette and high-cut briefs, an open gauze bathing robe soaked dark and clinging, hair streaming down her back, one hand on the rail, looking back.",
    ],
    autumn: [
      "Ye Wan'er sits at a mirror stand in a wine-red velvet robe slid down to her elbows over a black lace corset and briefs, folding paper offerings, a white paper opera mask, candles and red maple leaves.",
      "Ye Wan'er lies across black silk sheets in a sheer crimson lace bodysuit under long gold body chains, a crimson veil over her hips, paper offerings burning in a brazier, moonlight through autumn branches.",
    ],
  },
  nights: {
    winter: {
      title: "What the Villain Gets",
      pages: [
        `*Snow has shut the east courtyard in like a stage behind its curtain, and Wan'er has lit every brazier she owns.* *She lies along a lacquered daybed in a bodice of crimson lace and briefs cut high on the hip under a robe of sheer black silk that has fallen open and stayed open, warming plum wine over the coals in a little bronze pot.* “Winter, my saint. The one season I can’t abide~” *She pours two cups and keeps them both until you sit.* “In Father’s house the New Year lasted fifteen days, and every one of them was a duel fought with sweetmeats.” *She hands you a cup and holds on a moment longer, so your fingers touch.* “Sit closer. I’ve been cold since I was born.”`,
        `*Her fan lies by her knee, closed, the old paint flaking on its ribs. She picks it up and turns it in the firelight.* “The troupe came every winter. Father hired players for the New Year, so the guests had something to look at besides one another.” *She opens it a finger’s width: a cracked plum branch.* “The woman who played the villainess gave me this when I was seven. She had a voice like a knife in velvet. She died in every play, beautifully, three times a night, and bowed after.” *She snaps it shut.* “The next winter the troupe came without her. Too old for the parts, the manager said. Thirty-four.” *A soft, ugly little laugh.* “Nobody ever asks where the villainess goes.”`,
        `*Later, when the wine is gone, she slips out of the black silk and the crimson lace without a word and puts on a balconette of gold lace, a garter belt and sheer black stockings.* *Then she takes the white fox fur coat from the end of the daybed and goes to kneel at the frosted window with it hanging open.* *It has slid from one bare shoulder, and she does not trouble to fix it.* *Outside, the courtyard is a white stage with no one on it.* “I looked for her. Years later, when I had money and men who did what I said.” *Her breath fogs the glass.* “There was a grave by the Gorge road with no name. The innkeeper said a player froze there one winter, waiting for a cart that never came.” *She writes something in the fog with a fingertip, and rubs it out.*`,
        `“She told me the villain always gets the best lines.” *Wan'er turns her head, and in the snowlight her face is not arranged at all.* “She never told me what the villain gets at the end. I suppose she didn’t know. Nobody writes that part; the play’s over once the hero’s done with us.” *The fur slips further. She lets it.* “I used to rehearse the fall, you know. The last breath. I was very good at it.” *Her voice drops to the dangerous quiet, with nothing dangerous in it.* “And now I’m in a warm room with the villain of this whole era, and the play’s still going, and I don’t know my lines. I have never not known my lines, {name}.”`,
      ],
      ask: "“So tell me, darling. You’ve read more endings than anyone alive. What does the villain get at the end?”",
      answers: [
        {
          label: "A long winter by the fire, and someone who stays",
          reply: `*She smiles without the smile reaching anything, and waits, the fur forgotten.* “That isn’t an ending. Nothing happens in it. No one would buy a ticket.” *You tell her that is the point. No ticket, no audience: a fire, and one person who stays until the coals are grey.* *Her mouth works.* “Every year?” *Every year.* *She laughs, and it cracks in the middle.* “She’d have hated it. She’d have said, darling, where’s the drama?” *Wan'er crawls back across the floor in her fur and puts her cold face into your neck.* “I think I’d like it. Teach me how it goes.”`,
        },
        {
          label: "The villain gets the villainess",
          reply: `*Her eyes widen, then narrow with pure delight.* “Oh, that’s dreadful. That’s the worst line I’ve ever heard.” *She rises from the window with the fur held at her breast in one fist and crosses the room like a woman taking the stage.* “The villain gets the villainess. The hero gets a moral lesson and a headache.” *She settles astride your knees and lets the fur go.* “Say it again. Slower. I want to remember exactly how you said it, so I can have it carved over a theatre door.” *Her nose touches yours.* “And then I’ll give you the best lines I have.”`,
        },
        {
          label: "The villain writes the ending now, and so does she",
          reply: `*She goes still, and looks down at the fan in her lap, its cracked plum branch, as if she has never seen it before.* “Write it.” *She says it slowly.* “Not perform it. Write it.” *A thin, wondering smile.* “Nobody ever let her write a line. They just took her out of the play when she got old.” *She opens the fan all the way for the first time in years, and the flaking paint catches the firelight.* “I’ll find her name. I’ll put up a stone, with an epitaph, and it will be a very good line. Mine.” *She looks up at you.* “And then I’ll write us something long.”`,
        },
      ],
      close: `*The braziers burn low. Somewhere in the second watch the fur ends up on the floor beside the black silk, and the fan, for once, is closed and set carefully on the sill where nothing can knock it down.* *At dawn the snow has stopped and the courtyard lies untouched. Wan'er is asleep across your chest with her mouth a little open, entirely unarranged, and she has not rehearsed a single thing.*`,
    },
    spring: {
      title: "An Orchard of Evidence",
      pages: [
        `*There is a peach tree in the east courtyard that was not there when she came, and tonight it has bloomed all at once.* *Wan'er has spread a crimson rug beneath it and arranged herself on it in a dudou of black lace worked with a gold phoenix, briefs to match and a skirt of sheer crimson slit to the hip, peach petals settling on her bare shoulders as if she had ordered them.* “Mind the roots, darling. That’s my first Cloudpeak peach. You gave it to me the night I climbed your wall.” *She pats the rug.* “Well. I stole it. Then I planted the stone under your window, so you’d have to look at it.” *She smiles up through the branches.* “It’s doing beautifully. Spite is wonderful for the soil.”`,
        `*She draws a slim book from under the cushion: a ledger bound in red, its corners soft with handling.* “Every stone I ever planted. Where, when, and whom it was for.” *She opens it at random and reads in a stage whisper.* “Ninth month. Outside the Azure Peak guest hall, for an elder who called me ‘that creature’. Fourth month. Under a magistrate’s bedroom, for taking bribes badly.” *She turns pages; there are a great many.* “A hundred and twelve trees, my saint. An orchard of evidence across half the Nine Provinces. Do you know how many hypocrites are eating my peaches without knowing it?” *She shuts the book, pleased beyond words, and then, slowly, rather less pleased.*`,
        `*A spring shower comes up out of nowhere. She shrieks, laughing, and runs for the house with the ledger held over her head.* *By the time you follow she has shed the wet black lace and is sitting on the carved windowsill in a short robe of sheer black gauze stitched with peach blossom, open over a crimson lace breast-band and briefs cut high on the hip, fanning herself and watching the rain shake the blossom loose.* *Petals blow in past her onto the floorboards.* “The trouble is,” *she tells the rain,* “the ledger’s run dry. I haven’t planted a stone in months.” *She taps the closed fan against her knee.* “I steal a peach, I eat it, I go looking for a window, and there’s no one whose window I want to haunt. Everyone I hate is already ruined. You saw to that.”`,
        `“Do you know what that is?” *She turns from the window and points the fan at you like an accusation.* “That’s contentment. I’ve caught it from you, like a cough.” *The fan droops.* “Every tree I ever planted was to make someone look at what they’d done. I don’t know how to grow anything for a nice reason, {name}. I’d do it badly, and everyone would see.” *A petal lands on her knee. She flicks it away, then, after a moment, picks it up again.* “And there’s a stone in my sleeve right now. From the peach you peeled for me this morning without being asked.” *She holds it up between two fingers, small and brown and furrowed.* “I’ve carried it about all day like a fool.”`,
      ],
      ask: "“Spite I understand, darling. This one I don’t. Where do I plant a stone that isn’t for revenge?”",
      answers: [
        {
          label: "Under your own window, for the two of you",
          reply: `“Our window.” *She turns the stone over as if it might bite.* “So we’d have to look at it every morning. Getting older. Blooming every spring whether we deserve it or not.” *She considers this with real alarm.* “That’s horribly sentimental. Qingcheng would never let me hear the end of it.” *Then she slips off the sill, leans out of the window over your bed into the rain, and presses the stone into the wet earth of the flower box with one painted nail.* “There. Evidence.” *She wipes her finger on your sleeve.* “Of what, I haven’t decided. You’ll have to give me years to work it out.”`,
        },
        {
          label: "Under the Alliance’s window, out of habit",
          reply: `*She laughs so hard she nearly falls off the sill.* “Oh, you terrible man. You’re right. I’m not cured at all.” *She tucks the stone back into her sleeve, enormously pleased.* “The Grand Hall at Azure Peak has a lovely bare courtyard. A hundred elders looking out at a tree they never planted, grown from a peach the villain peeled for his villainess.” *She sighs happily.* “And that’s the most romantic part. They’ll never know it’s a love letter.” *She hooks one bare foot behind your knee and pulls you closer.* “Kiss me for being consistent.”`,
        },
        {
          label: "Give it to someone who needs a window",
          reply: `*She goes quiet, turning the stone in her fingers.* “Someone who needs one.” *She thinks it through the way she reads a plot, from the end backwards.* “A girl in some house like Father’s. A ninth daughter. Someone who’ll need a tree she can look at and know somebody was on her side.” *She tucks the stone into the red ledger, between the last page and the cover, very carefully.* “Not revenge. A promise.” *Her eyes come up to yours.* “I’ll find her. I’ll plant it under her window, and when it blooms she’ll know there are women like us out here.” *A faint smile.* “You’ve made me useful. I hate it.”`,
        },
      ],
      close: `*The rain goes on all night, soft and steady, and the peach in the courtyard drops half its blossom on the crimson rug left out beneath it.* *Wan'er does not notice. She is busy, and then she is asleep, one hand curled on your chest and the red ledger open on the floor by the bed at a new, blank page.* *At dawn there is one line on it, in her hand, a little smudged: ‘Spring. No revenge. Happy anyway.’*`,
    },
    summer: {
      title: "Counting Past Forty",
      pages: [
        `*The heat has not broken for nine days, and Wan'er has abandoned every pretence of scheming.* *She lies on the cool stone floor of the water pavilion with her cheek on her arm, in a teddy of black lace so fine it is more shadow than garment, cut high on the hip and held up by two crimson ribbons. Gold anklets glint on her bare feet. Her fan moves, very slowly, and stops.* *Below the pavilion’s open sides the lotus pond is thick with flowers and floating lanterns.* “Too hot to be wicked, my saint~” *She does not open her eyes.* “I poisoned a man in weather like this once. I fell asleep halfway through. He recovered. It was terribly embarrassing.”`,
        `*You sit beside her. After a while she rolls onto her back and looks at the water instead of at you.* “You’ve noticed I don’t swim.” *Her fan taps once on the stone.* “Everyone at the Gorge swims; the springs are half the reason anyone goes. I sit on rocks and say villainesses drown in act five.” *A lantern drifts under the pavilion and out the other side.* “My half-brothers held me under the lotus pond one New Year, when I was six. They counted, to see how long the ninth girl’s daughter would last.” *Her voice is light as a ribbon.* “Forty. I came up at forty and bit the eldest. He still has the scar.” *She smiles at the ceiling.* “I’ve never put more than my feet in since.”`,
        `*When the moon is high she stands, unties the two crimson ribbons, and lets the black lace fall.* *From the rack she takes a crimson lace bralette and briefs and a bathing robe of crimson gauze, wraps the robe loosely about her, and walks to the steps that go down into the pond.* *She stops on the last dry one. Then she goes down two more, and the water takes her to the thigh, and the crimson gauze darkens and clings to her as it drinks.* *Her hand is locked white on the rail.* “Don’t help.” *Her voice is perfectly steady; nothing else is.* “I decided this morning. I’m twenty-four, I’m the most dangerous woman in the east courtyard, and I am going to stand in a pond.” *She looks back over her bare shoulder.* “Come down. Slowly. And don’t you dare look worried.”`,
        `*You come down into the water beside her. It is warm as blood, and lotus stems brush your legs.* *She lets go of the rail one finger at a time.* “They counted. That’s what I remember. Not the water: the counting, in their bored little voices, and the lantern light going green and far away.” *The last finger leaves the rail, and her hand finds your arm instead, hard enough to bruise.* *She stands in the moonlit water, wet hair streaming down her back, breathing very carefully.* “I want to lie back and float, the way Chi Lian does in the springs, as if the water were a couch she owned. I want you holding me.” *A thin laugh.* “And I want you to count, {name}. Out loud. I want to hear someone count me for a better reason.”`,
      ],
      ask: "“When I lie back, you’ll count. They counted to forty. What will you be counting, darling?”",
      answers: [
        {
          label: "Her heartbeats, until they slow",
          reply: `*She lies back into your arms, stiff as a board, and you count softly, your hand flat beneath her heart.* *At thirty it is running like a hare. At eighty it has begun to slow. By a hundred and twenty her hair is floating out around her like ink in water, and her eyes are closed.* “You went past forty,” *she murmurs.* “I didn’t notice when.” *Her fingers loosen on your arm, then stay there of their own accord.* “Keep going. I want to know what number I fall asleep at. Nobody’s ever counted that.”`,
        },
        {
          label: "Kisses, as many as it takes",
          reply: `*She laughs, and the laugh loosens her shoulders better than anything else could.* “Kisses? Out loud?” *You count the first onto her mouth and the second onto her wet throat, and by the fifth she has stopped holding the water off and started holding you.* *By the eleventh she is floating, entirely, one arm round your neck, and has not noticed.* “Darling,” *she says against your ear,* “you’re losing count. That was twelve, not fourteen.” *A pause.* “Start again. From one. I want to be thorough about this.”`,
        },
        {
          label: "Nothing. The water holds her if she stops fighting",
          reply: `*You do not count. You tell her to breathe out, all the way, lay her head back on the water like a pillow she owns, and stop holding the pond away.* *She tries, sinks, grabs you, furious.* *She tries again. This time the pond lifts her, gently, and she floats on it with her hand only resting on your wrist.* “Oh,” *she says, very small.* “It just… holds you. If you let it.” *She stares up at the moon.* “I fought it for eighteen years. I could have stopped at any time.” *A long breath.* “Don’t say anything wise about that. I’ll cry in your pond.”`,
        },
      ],
      close: `*Long after, she climbs out on her own in dripping crimson gauze and leaves wet footprints all the way across the pavilion floor to the couch.* “I stood in it,” *she announces to the lanterns.* “And floated. Somebody write that down.” *The gauze is left in a puddle on the steps.* *At dawn the lotus have opened, and Wan'er is asleep with damp hair spread across your pillow and one foot, inexplicably, still wet.*`,
    },
    autumn: {
      title: "Paper for the Ninth Girl",
      pages: [
        `*Autumn has come to the east courtyard in a single night, and the maple by the gate has turned the colour of her lips.* *Wan'er sits at her mirror stand in a robe of wine-red velvet slid down to her elbows over a corset of black lace and briefs to match, folding paper.* *The table is heaped with it: paper silks, paper hairpins, a paper fan the size of a palm.* “Mourning season, my saint~” *She does not look up.* “The Gorge burns paper for its dead when the leaves turn. Father’s house didn’t. You don’t burn things for a concubine; it would look as if someone had loved her.” *Her fingers crease a sleeve into a paper robe, sharp as a blade.* “So I do it now. Every autumn. In my own room.”`,
        `*She holds up a paper half-mask, painted white with a red mouth, and studies it in the mirror against her own face.* “My mother was the ninth girl. That’s what the house called her. A singing girl off the river boats; Father heard her once and bought her contract the next morning, the way he bought horses.” *She sets the mask down.* “She sang to me in the dark, because in daylight someone might hear and tell him she was putting on airs. She knew every part in every opera on the river. She never stood on a stage again.” *A pause.* “She died in autumn. I was twelve. They buried her the same afternoon, so dinner wouldn’t be late.”`,
        `*When the paper is all folded she rises, lets the velvet fall from her elbows to the floor, trades the black corset for a sheer bodysuit of crimson lace, and for a moment stands in the candlelight with the long gold chains she wears at her waist and throat lying over it.* *Then she takes a veil of crimson gauze from the mirror, drapes it over her hips like an afterthought, and lies down across the black silk sheets beside the brazier with the paper heaped at her elbow.* *Through the window the autumn branches cut the moon into pieces.* “I always undress for this. Don’t ask me why.” *She tells you anyway.* “She used to say the dead can’t see silk, only skin. I think she was joking. I’ve never been sure.”`,
        `*She feeds the brazier one paper sleeve and watches it curl and go.* “Every year I burn the same things. A robe, pins, a fan. What a concubine might want.” *Her voice is light. Her hand is not.* “This year I sat at that mirror for an hour and realised I don’t know what she’d want. Only what she had. I’ve been burning her the same cage for twelve years.” *A paper hairpin flares and goes black.* “You read people, darling. You knew my whole life from my thread in one look.” *She turns her face towards you on the black silk, and there is no performance in it at all.* “I want to burn her something true this year. Something she’d have chosen. Help me.”`,
      ],
      ask: "“If you’d known her, {name}, what would you burn for the ninth girl first?”",
      answers: [
        {
          label: "A song. Sing her one of hers",
          reply: `*She stares at you.* “Burn a song.” *Then she understands, and her mouth trembles.* “Sing it into the fire.” *She sits up on the black silk, the veil slipping, and for a moment says nothing. Then, very low and not quite in tune, she sings the first verse of a river ballad, the kind ferrymen hum at the oars.* *Her voice cracks on the second line. She keeps going.* *When it ends, the brazier is only embers.* “That was hers,” *she says hoarsely.* “I’ve never sung it with the light on.” *She wipes her eyes with the corner of the veil.* “Don’t you dare applaud.”`,
        },
        {
          label: "A paper theatre with her name over the door",
          reply: `*Her eyes go wide, then sharp, then very bright.* “A theatre.” *She is already off the bed, the veil abandoned, rummaging through the paper for a sheet large enough.* “Two storeys. A painted stage. Lanterns. And her name over the door in gold, big enough to read from the river.” *She folds furiously, kneeling on the floor in the brazier light, and you hold the corners while she works.* *It takes an hour. It is a magnificent paper theatre.* *She sets it in the fire herself and watches the name burn last.* “There.” *Her voice shakes.* “Now she has a stage. Let the dead come and hear her.”`,
        },
        {
          label: "Nothing. Do something for the living girls instead",
          reply: `*She plays with the tassel of her sleeve while she decides how much to say, a paper fan in her fingers.* “Nothing.” *She turns it over.* “The burning was always for me, wasn’t it. So I could be the daughter who remembered.” *She sets the fan on the brazier’s edge, unburned.* “The ninth girl doesn’t need a paper robe. There are girls on the river boats right now singing in the dark so no one will hear them.” *Her voice hardens, the way it does before she ruins someone.* “I’ll buy their contracts in her name. One for every autumn she’s been dead.” *She looks at you.* “That’s a gift she’d have chosen. I know that much.”`,
        },
      ],
      close: `*The brazier burns down to a red eye in the dark. The paper half-mask is the last thing left on the table; she props it against the mirror where it can watch the room, and then forgets it entirely.* *Outside, the maple drops its leaves all night onto the courtyard stones.* *At dawn Wan'er is asleep with her gold chains warm against your ribs, humming under her breath, quite in tune, a song with no audience.*`,
    },
  },
};
