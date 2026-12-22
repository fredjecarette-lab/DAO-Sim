import type { SeasonWriting } from "./types";

/** Empress Hua Qing’s seasons. Canon: realmHalls/immortal_citadel.ts (the cloud-garden, the mulberries and silkworms,
 *  the kite and the pillar, Wen Jue, Lü, the Verdict Stair), realmNights/huaqing.ts, companions/packC.ts. */
export const SEASONS_HUAQING: SeasonWriting = {
  id: "huaqing",
  turn: {
    winter: `“Winter.” *The Empress does not look up from her memorial.* “The cloud sea freezes white at its edges, and the stair-sweepers sweep snow off three thousand years of verdicts.” *She signs.* “Lü has sent me his annual memorial on heating the Cloud Hall. I have refused it again.” *Dry:* “Come up, villain. The hall is cold, and I should like an argument to warm it.”`,
    spring: `*There is a mulberry leaf on her desk among the state papers, and she does not explain it.* “Spring. The worms in the cloud-garden hatched this morning, nine hundred of them, and not one bowed.” *She turns a page.* “I have cleared an afternoon on the fourth day of the month, for reasons I shall not put in writing. Do not be late, villain. Do not be early either.”`,
    summer: `“Summer. Above the clouds the sun has nothing to hide behind, and neither, regrettably, do my ministers.” *She folds her hands, and you notice that her fingertips are faintly purple.* “The mulberries are ripe. That is unrelated.” *A pause, precise as a brushstroke.* “Come and stand in the shade of my pavilion and contradict me, villain. Nothing cools the blood like a good disagreement.”`,
    autumn: `“Autumn. The Treasury closes its year, and every minister in the Citadel discovers he was right all along.” *She sets her seal to a ledger, perfectly straight.* “In the cloud-garden the mulberry leaves are turning, and I have kept back the last good day of the season, unassigned.” *She does not look at you.* “The court will assume it is for a treaty. Let them, villain. Come.”`,
  },
  outfits: {
    winter2:
      "A quilted court coat of white silk embroidered with pale gold phoenixes, a high standing collar, a light phoenix crown, on the frozen edge of the cloud sea at dawn.",
    spring:
      "A plain mulberry-green working robe, sleeves bound back with gold cord, hair in a single jade pin, sorting leaves beside a tray of silkworms in the cloud-garden pavilion.",
    spring2:
      "Light spring robes of pale gold and sea-green gauze, flying a golden phoenix kite from the edge of the cloud-garden, the tall white pillar rising behind her.",
    summer2:
      "A crisp robe of white silk with antique-gold borders, hair pinned high off her neck, a gold parasol, among rows of ripe mulberries, her fingertips stained purple.",
    autumn:
      "Formal autumn court robes of antique gold and russet fastened with a hundred golden clasps, a phoenix crown, seated on the Cloud Throne at the Treasury’s year-end.",
    autumn2:
      "A simple teal robe under a long cloak of plain brown wool, hood down, a paper lantern in hand, walking the cloud-garden among yellowing mulberries at dusk.",
  },
  festival: {
    title: "Silk Lanterns Above the Clouds",
    painting:
      "Empress Hua Qing and the Sovereign at the edge of the cloud-garden by night, mulberry rows and a tall white pillar behind, releasing two small golden silk lanterns; far below, ten thousand state lanterns climb the Verdict Stair.",
    pages: [
      `*The Lantern Festival of the Upper Heavens is a rite of state, and it is performed exactly.* *Ten thousand lanterns burn on the Verdict Stair, one on each verdict, arranged by Grand Chancellor Lü in order of precedence; ministers in white and gold kneel in their rows; a hundred musicians play the hymn they have played for three thousand years.* *Empress Hua Qing, on the Cloud Throne, lifts one finger, and the first lantern rises.* *Then, while every eye is on it, she rises herself, hands the rest of the rite to Lü with a look, and walks out through the narrow servants’ door behind the throne.* *You follow, because she has not told you not to, which from her is an invitation.*`,
      `*Beyond the door the noise of the rite falls away at once, and there is only the cloud-garden by night: white jade paths, rows of mulberries rustling, the great pillar going up into the stars.* *In the pavilion, on the table where she sorts leaves, two small lanterns wait.* *They are no bigger than a fist, raw golden silk stretched on frames of mulberry twig, and plainly made by hand.* “House Hua could not afford paper,” *she says.* “Paper was for great houses. We had silk.” *She picks one up, and you see the slight unevenness of the weave.* “My mother made two every year from the first cocoons. One for the house, and one for the hill. I wind them myself now, which the court is not to know.”`,
      `*She carries them to the garden’s edge, where the white jade ends and the cloud sea begins, silver under the moon, with the state lanterns climbing out of it far below like a river of sparks running uphill.* *She strikes the light herself, with the economy of a woman who has done it alone for a very long time.* *The silk glows gold from inside; you can see the shadow of the twig frame through it, like the bones of a hand.* “The eleventh emperor sent me a lantern the size of a pavilion,” *she remarks.* “It took forty men to launch and set fire to an embassy.” *She holds out one lantern to you and keeps the other.* “These take one person each. I find that the correct number.”`,
    ],
    ask: `“On our hill we wished aloud, so that the hill could hear. Go on, villain: wish for something I can hold you to.”`,
    wishes: [
      {
        label: "That Cloudpeak’s coffers outlast the Tribunal’s",
        reply: `*Her mouth moves at one corner.* “A modest ambition. The Tribunal has never once balanced its books.” *She watches your lantern climb.* “Very well. I shall have the Treasury look into it, which in the Upper Heavens means it will happen slowly and be called my idea.” *Dry:* “A wish, villain, is only a budget with poor manners. Yours is perfectly costed. The hill approves. I can tell; it has said nothing.”`,
      },
      {
        label: "To see clearly, however finely I am flattered",
        reply: `“Ah.” *She considers it as she would a petition with real merit.* “Flattery is a fog, villain. It does not hide the road. It hides the drop beside it.” *She turns a ring.* “For my first century I believed every compliment and nearly lost the throne twice. Then I began to ask, each time, what the speaker wanted.” *A dry glance.* “You have never flattered me once. I find it unsettling. Continue.”`,
      },
      {
        label: "That you leave every rite this early",
        reply: `*She looks at you as if you had proposed abolishing the calendar.* “Every rite.” *Then, unexpectedly, she laughs, a short, real sound that carries out over the clouds, and puts a hand to her mouth as if to catch it.* “Lü would resign. Then he would withdraw his resignation, in writing, to object to it.” *She lowers the hand.* “Very well. Not every rite. This one.” *A pause.* “The hill heard that. I shall be held to it.”`,
      },
    ],
    close: `*The two lanterns rise side by side above the mulberries, small and gold, and drift out over the cloud sea until they are lost among the stars.* *Then she takes a third from her sleeve, unlit, and puts it in your hands.* “My mother always made a spare,” *she says,* “in case one burned. This one has not been needed. Keep it, villain, until I tell you otherwise.”`,
    keepsake: {
      name: "Hua Qing’s Silk Lantern",
      desc: "A lantern no bigger than a fist, raw golden silk on a frame of mulberry twig, wound by the Empress’s own hands from the cloud-garden’s cocoons. The spare: kept unlit, until she says otherwise.",
      icon: "A small round lantern of raw golden silk on a mulberry-twig frame, slightly uneven weave, a green mulberry leaf tied to its cord.",
    },
  },
  boudoir: {
    winter: [
      "Hua Qing reclining on a white fox fur beside a green jade brazier, a long gold-lined ivory silk robe sliding open from one shoulder over an ivory lace balconette and high-cut briefs, the frozen cloud sea beyond.",
      "Hua Qing at a frost-ferned window above the cloud sea, in a close antique-gold lace slip with phoenixes at the hem, sheer gold stockings, a white fur stole slipping from her shoulders, one candle.",
    ],
    spring: [
      "Hua Qing on a low bench in her cloud-garden pavilion by lantern light, a sea-green lace dudou worked with a gold phoenix and matching briefs, sheer white gauze loose at her hips, spring rain on the eaves.",
      "Hua Qing on a rain-wet jade bench between mulberry rows at night, a white lace bodysuit under a short pale gold gauze robe soaked and clinging, loosely belted, hair down, the tall pillar behind.",
    ],
    summer: [
      "Hua Qing along a cool green jade daybed on a hot night by open windows, in a sheer ivory lace chemise slit high at both hips, bare legs, a white feather fan, dark mulberries, purple fingertips.",
      "Hua Qing waist-deep in a white-jade pool under a summer moon, glancing back, in a mulberry-purple lace bralette and briefs, long wet strands of pearls over her shoulders and back, a gold phoenix pin.",
    ],
    autumn: [
      "Hua Qing on a daybed strewn with yellow mulberry leaves under a harvest moon, a russet-and-gold lace corset laced with jade-green cord, sheer gold lace briefs, an open bronze velvet robe beneath her.",
      "Hua Qing at an open lattice in moonlight, a charcoal lace bralette, garter belt and grey stockings under a long open robe of sheer smoke-grey silk embroidered with gold leaves, osmanthus wine, leaves drifting in.",
    ],
  },
  nights: {
    winter: {
      title: "The Cold Hall",
      pages: [
        `*Her chambers are the only warm rooms in the Cloud Palace.* *Outside, the cloud sea has frozen white to the horizon under a low winter moon; in the Cloud Hall, you know, the clouds between the pillars are stiff with frost and the ministers’ breath smokes as they kneel.* *Here a brazier of green jade glows by the bed, and Hua Qing reclines beside it on a white fox fur in a long robe of ivory silk lined with gold, unfastened, sliding from one shoulder and lying open to the firelight over an ivory lace balconette and high-cut briefs.* *Her hair is down. Her crown is on the lacquer table, perfectly straight.* “Shut the door, villain,” *she says.* “Quickly. I have been cold since the morning audience, and I intend to stop.”`,
        `*You ask, since she plainly feels the cold, why she has refused Lü’s memorial on heating the Cloud Hall for three thousand years.* *She looks at you for a moment, as if deciding whether you have earned the answer.* “I was crowned in winter. At twenty, in that hall, in a crown that weighed as much as a child.” *Her fingers move on the fur.* “I shook through the whole rite. Every minister saw it. They whispered for a month that the new empress trembled with fear.” *Dry:* “So I had the braziers taken out of the Cloud Hall, and the next winter every minister in it shook as hard as I did.” *She lifts one shoulder, and the silk slides further.* “In a cold hall everyone trembles. No one has ever since been able to tell which trembling was mine.”`,
        `*Later she rises, as if the warmth had become a debt, and steps behind the painted screen; when she comes out she wears a slip of antique-gold lace, fitted close, its hem worked with small phoenixes, sheer gold stockings to the thigh, and a white fur stole about her bare shoulders.* *She goes to the window, where frost has grown ferns across the glass, and scratches a clear place in it with one fingernail.* *Beyond, the frozen cloud sea glitters to the edge of the world, and far down the Verdict Stair a single sweeper’s lantern moves.* “Three thousand winters I have stood at this window,” *she says,* “and pitied whoever was on the stair.” *Her breath fogs the glass.* “It was always so that I need not pity myself.”`,
        `*She does not turn round.* “Here is the thing the cold hall was built to hide, since you are the one man ever let into a warm room in this palace.” *Her voice is as level as a census.* “I am afraid a great deal, villain. Of Cang, for a thousand years. Of the Tribunal. Of what happens to the people I let myself prefer.” *The candle on the sill bends in a draught.* “I have never once shown it. Not to my ministers, not to Wen Jue, not to the eleven emperors.” *She looks at you over the white fur, and her face is composed, and her hand on the sill is not.* “And now you are here, and I find I am afraid of one more thing: that you will see it, and that I will let you.”`,
      ],
      ask: `“So I must know, as I know the terms of any treaty before I sign: when you see me afraid, villain, what will you do with it?”`,
      answers: [
        {
          label: "Stand closer. You’ll be warmer",
          reply: `*She considers this as if it were a clause with a loophole in it, and finds none.* “Closer.” *You cross to the window and stand behind her, close enough that the fur and the frost and the warmth of you are all one thing, and she does not move away.* “That is all?” *You tell her that is all.* *Her hand comes off the sill and finds yours.* “No speech. No advice. No ‘Majesty, you must be tired.’” *She leans back, very slightly, against your chest.* “Eleven emperors offered me armies. You offer me a draught-screen.” *A breath that is almost a laugh.* “It is the better treaty. I shall sign it every winter.”`,
        },
        {
          label: "Keep it from the court. Never from me",
          reply: `*She turns from the window, the fur slipping off one bare shoulder.* “Never from you.” *She tastes the terms.* “You would keep my fear as I keep the Treasury: sealed against the court, and open to one auditor.” *Her eyes narrow, interested.* “And what does the auditor receive, for his silence?” *You tell her: all of it. Every fear, as it comes, in this room.* *Something in her face gives, like ice on a step.* “That is a very large ledger, villain. I have three thousand years of entries.” *She takes your collar, very gently.* “Begin with tonight’s. I was afraid you would not come up the stair in this weather. You came.”`,
        },
        {
          label: "Heat the Cloud Hall. Let them see you warm",
          reply: `*She stares at you, then at the frost, then at you again.* “Heat the hall.” *She says it the way she once said ‘a lighter crown’.* “Let the ministers kneel in comfort. Let every one of them watch the Empress sit warm on the Cloud Throne and see, for the first time in three thousand years, whether her hands shake.” *A long silence.* “They will not,” *she says slowly, as if checking a sum.* “Not now. They have not shaken for some time.” *She lets out a breath that clouds the glass.* “Lü will be unbearable. He will think he has won.” *A small, dry smile.* “Let him. Write the order, villain. I shall seal it in the morning, before I can object.”`,
        },
      ],
      close: `*The candle on the sill burns down to nothing and is not replaced.* *The white stole goes back to the fox fur by the brazier, and the gold slip after it, and the frost ferns grow over the clear place in the glass while neither of you is looking.* *She sleeps warm, for once, all the way to dawn, and when the morning audience is called she is late to it, and offers no explanation, and Lü enters it in the minutes as weather.*`,
    },
    spring: {
      title: "A Kite for the Pillar",
      pages: [
        `*She has brought you to the cloud-garden at night, which she has never done, and in the pavilion among the mulberries a single paper lantern hangs from the beam while a soft spring rain whispers on the roof.* *The silkworm tray crunches quietly in the corner like more rain.* *Hua Qing sits on the low bench in a dudou of sea-green lace worked with one gold phoenix, tied at her neck and waist, briefs of the same lace and a wrap of sheer white gauze loose about her hips, her feet bare on the jade, her hair loose to her waist.* *Against the far post leans something long, wrapped in silk.* “Do not look at that yet,” *she says.* “Look at me. I am the agenda. That is any other business.”`,
        `*Later, when the lantern has burned a little lower, she unwraps it herself: a kite, the frame of split bamboo, the body of pale gold silk painted with a phoenix in green and red, its tail a long ribbon of mulberry green.* *She does not lift it. She lays her hand flat on the silk, as she lays her palm on the pillar.* “A thousand years ago I flew one from this garden. The only girlish game I still allowed myself.” *Her voice is the one she keeps for tariffs.* “It caught at the top of that pillar, and a minor archivist with a stammer climbed two hundred and eleven feet in his slippers to fetch it down, in front of an embassy.” *A pause.* “That kite hangs torn in my chambers. I have flown none since. This one I bought in the winter.”`,
        `*She rises and walks out of the pavilion into the rain, barefoot, and sits on a jade bench between the mulberry rows with her face lifted to the wet dark.* *She has changed into a white lace bodysuit under a short robe of pale gold gauze, loosely belted, and the rain soaks it at once until it clings to her like gilding on a statue, and she lets it.* *Torn mulberry leaves lie flat on the flagstones round her feet.* *Behind her, the great pillar goes up out of the lamplight into the cloud and the stars.* “I priced it for a month,” *she says.* “I sent it back twice. Lü thinks it is a gift for a foreign court.” *Rain runs off her chin.* “I have had it four months, villain, and I cannot make myself fly it.”`,
        `*She looks up at the pillar.* “It is not grief. I have finished with grief; it took four hundred years and a consort.” *Her hands rest on her wet knees, very still.* “It is that if I fly it, and it catches up there, as it will, because the wind in this garden always comes from the east, someone will have to decide what happens next.” *She turns her head and looks at you through the rain, the gauze dark gold against the lace.* “He decided last time. In his slippers. It was the best day of my reign.” *Dry, and not dry at all:* “I do not want you to climb it. I find I do not want you not to. It is very inconvenient, and I am quite unused to not knowing what I want.”`,
      ],
      ask: `“So tell me, before I fly it tomorrow and the east wind does what it always does: when it catches at the top of that pillar, villain, what will you do?”`,
      answers: [
        {
          label: "Climb it, and report the height on the way down",
          reply: `*She stares at you through the rain, and then she laughs, and the laugh breaks in the middle into something that is not quite laughter.* “The height.” *She puts a wet hand over her eyes.* “Two hundred and eleven feet. He reported it as though it were a matter for the archive.” *When she takes the hand away her face is perfectly composed and wet with more than rain.* “You would do it as he did. Not to replace him. To finish the joke.” *She stands, and takes your face in her cold hands.* “Very well. Climb, and report, and I shall not speak to you for a day.” *Quietly:* “It will be the second best day of my reign.”`,
        },
        {
          label: "Hold the string with you, so it never catches",
          reply: `*She looks down at her own hands, as if seeing the string already in them.* “With me.” *A slow breath.* “It has always been one person to a kite. One to fly it, and one to watch. That is how it was in our house.” *You tell her there is room on a string for two pairs of hands, if they stand close.* *Rain drips from the pavilion eaves onto the jade, and she counts some of it.* “He stood back and let me fly it,” *she says at last.* “He was too courteous to touch the string.” *She takes your hand, turns it over, and lays it on top of hers.* “You have never once been courteous to me, villain. Tomorrow, then. Both hands. And if it catches, it catches on us both.”`,
        },
        {
          label: "Let it go. Some kites belong up there",
          reply: `*Her wet hands close on her knees.* “Let it go.” *She looks up the pillar into the rain, where the top is lost in cloud.* “Leave it caught. Let it fly for ever at two hundred and eleven feet, where no one can fetch it and no one has to.” *She wipes the rain from her eyes with the heel of her hand, like a girl in a field.* “Wen Jue would have liked that,” *she says, very low.* “He always said I took things back too quickly. Crowns. Kites. Words.” *She stands, wet gauze clinging, and takes your arm.* “Then I shall fly it tomorrow, and if the east wind takes it, I shall bow to it, and walk inside, and have tea.” *A small, wry smile.* “You will make the tea. Badly. It is traditional.”`,
        },
      ],
      close: `*The rain thins toward morning and stops, and the mulberries drip silver in the first light.* *The gold gauze dries on the back of the bench where she left it; the kite stays wrapped against the post of the pavilion, waiting.* *She sleeps on the narrow bench with her head in your lap and the silkworms crunching softly in their tray, and when she wakes the wind is already rising, from the east.*`,
    },
    summer: {
      title: "The Girl on the Hill",
      pages: [
        `*The hottest night of the summer, and above the clouds there is nowhere for the heat to go.* *Her chamber windows stand open on a sky of stars so close they look warm, and the air does not move.* *Hua Qing lies along a daybed of cool green jade in a chemise of ivory lace so sheer it is more pattern than cloth, slit high at both hips, fanning herself with white feathers in slow, regal strokes.* *On the table beside her stands a bowl of dark ripe mulberries, and her fingertips are purple.* *She sees you see it, and does not hide her hands.* “The court is not to know,” *she says.* “You are not the court. Sit. Eat one. They are from the third row, which is the best row, and they will not keep.”`,
        `*She eats them as she must have eaten them at twelve: one at a time, straight from the bowl, licking the juice from her thumb without the least ceremony.* “Every summer on the hill we went barefoot from the first mulberry to the last,” *she says.* “My mother said shoes were for people with somewhere to be.” *The feather fan stirs.* “I had somewhere to be at twenty, and I have had somewhere to be ever since.” *She holds a berry up to the lamplight, as if reading it.* “On the hottest night of every summer, villain, I send away the maids, take down my hair, and eat mulberries with my hands like a girl on a hillside, and in three thousand years nobody has seen me do it.” *She puts the berry in your mouth.* “Until now.”`,
        `*Later she rises, and you follow her out through the open doors to a pool of white jade set into the terrace under the open sky, its water still and black and full of stars.* *She changes behind the terrace screen into a bralette and briefs of mulberry-purple lace, leaves the ivory chemise on the edge, and steps down into the pool slowly, and the water takes her to the waist.* *Long strands of pearls loop over her shoulders and down her back over the lace, with the golden phoenix pin she has put back into her hair by habit.* *She stands with her back to you, the pearls wet and shining on her spine, and looks out over the cloud sea, silver under a summer moon.* “The pool is for state guests,” *she says.* “Kings. I have never once been in it.”`,
        `*She lifts water in her purple-stained palms and lets it run down her arms.* “Here is what troubles me, on a night that ought to trouble no one.” *She does not turn.* “There are two women, villain. There is the Empress, who has been the Empress for three thousand years and is very good at it. And there is a girl from a hill with purple hands, whom the Empress put away at twenty because she was frightened and whispered and could not be trusted with anything.” *The pearls shift as she breathes.* “The court has only ever known the first. You came into my hall and argued with the first, and then somehow you were sitting on my bed eating mulberries with the second.” *She looks round over her wet shoulder.* “I do not know which one you came for.”`,
      ],
      ask: `“Tell me plainly, since we are both in the state guests’ pool and it is too hot to lie: the Empress, or the girl on the hill? Which of us do you prefer?”`,
      answers: [
        {
          label: "The girl. She’s the one who let me in",
          reply: `*She is silent a moment, the water lapping at her waist.* “The girl.” *She turns slowly to face you, pearls swinging.* “The Empress opened the hall to you. The girl,” *she lifts her purple fingers,* “opened the bowl.” *Her mouth curves, slow and devastating.* “Yes. That is a fair reading.” *She wades toward you.* “Then I shall tell you a secret about her: she was never as frightened as the Empress thought. She was only twelve, and very tired of shoes.” *She lays a wet hand on your chest.* “She would like to be preferred. She has waited three thousand years. Do not tell the Empress; she would only take notes.”`,
        },
        {
          label: "The Empress, eating mulberries with her hands",
          reply: `*She laughs aloud, and the sound goes out over the cloud sea and does not come back.* “Both at once.” *She turns in the water, delighted.* “You refuse my choice and propose a merger.” *You tell her the Empress is at her most dangerous with purple fingers.* “She is,” *she agrees, with great dignity, and licks juice from her thumb.* “Lü would have a seizure.” *She wades to you, pearls dripping, and lays a stained fingertip on your lips.* “Very well. The Empress shall attend court tomorrow with purple fingers, and if any minister remarks on it, the girl shall have him reassigned to the silkworms.” *A slow, wicked smile.* “The girl is not as kind as I let you think.”`,
        },
        {
          label: "There were never two of you",
          reply: `*She stops wading, and the ripples round her waist go out across the pool without her.* “Never two.” *She looks down at her own hands, the purple stains, the old rings.* “I have kept her in a drawer for three thousand years, villain, like the old crown.” *You tell her the girl chose the lighter crown, kept mulberries growing above the clouds, and feeds the silkworms on a day the court does not know; the Empress never put her away at all. She has only been very discreet.* *Hua Qing laughs, short and astonished, and puts her wet hand to her mouth.* “Discreet.” *She lowers it.* “Three thousand years of administration, and you have found a filing error.” *She takes your hand and draws you into the pool.* “Correct it, then. Slowly.”`,
        },
      ],
      close: `*The pearls come undone in the water and sink, and you spend some time finding them by feel on the jade floor of the pool, which she supervises.* *The heat does not break; neither of you minds.* *At dawn the bowl is empty, there are purple fingerprints on the ivory lace, and the Empress of the Upper Heavens goes to her morning audience barefoot under her robes, and no one dares to look.*`,
    },
    autumn: {
      title: "The Year’s Account",
      pages: [
        `*The Treasury closed its year this afternoon, and the Empress spent nine hours in the Cloud Hall hearing every minister prove he had been right.* *Now the moon is full and the colour of old gold over the cloud-garden, and the mulberry leaves blow in at her window and lie yellow on the daybed, where she has let them stay.* *Hua Qing reclines among them in a corset of russet and gold lace laced up the front with jade-green cord, sheer gold lace at her hips, an open bronze velvet robe pooled behind her, her bare legs crossed at the ankle.* *A slim ledger bound in plain grey cloth lies open on her knee, a brush in her fingers.* “One moment, villain. I am closing the other account.” *She writes a line, and blots it.* “The one the Treasury does not keep.”`,
        `*She turns the ledger so you can see the pages: column after column in her finest hand, names and sums and dates, some struck through.* “Every autumn since my coronation I have written a private account,” *she says.* “Not of grain. Of what I owe, and to whom.” *A nail runs down a column.* “The sweeper who warned me of a loose step in my third year. Paid: a house. The kitchen girl who carried a clay cup up the stair. Paid: offered, and refused; still owing.” *She turns a page.* “A debt unpaid is a door left open, and in the Upper Heavens someone always walks through an open door.” *Her voice is crisp.* “Three thousand years, and I have balanced it every autumn. Until this one.”`,
        `*She closes the ledger, rises, and lets the leaves fall from her as she crosses to the lattice.* *She has put on a long robe of smoke-grey silk, sheer as mist, embroidered with gold leaves that seem to drift down it as the real ones drift past the window, over a charcoal lace bralette, garter belt and grey stockings, and its sash hangs loose.* *She pours two cups of osmanthus wine from a small jar on the sill and does not drink hers.* *The moon lies over the cloud sea like a seal on a document.* “I sat with the brush over the last line for an hour this afternoon,” *she says.* “I wrote your name. I could not write the sum.” *She turns the cup in her fingers.* “I am an excellent administrator. I have never once failed to price anything.”`,
        `*She looks at you over the rim of the untouched cup, the grey silk stirring at her ankles in the night wind.* “I tried. I worked it every way the Treasury knows.” *She lists it as she lists tariffs.* “A throne kept that the Script meant to take. A hall that has heard me laugh. An argument every week that I did not have to pretend to lose.” *Her voice thins, very slightly.* “And I have no coin for any of it. I cannot pay you in titles; you laugh at them. I cannot pay you in jade; you have a forge full.” *She sets the cup down on the sill with great precision.* “I do not like an open door, villain. I have lain awake over smaller ones. So I shall ask you plainly, and you will answer plainly.”`,
      ],
      ask: `“What do I owe you? Name the sum, so that I can write it down and sleep.”`,
      answers: [
        {
          label: "Nothing. Close the book and sleep",
          reply: `*She looks at you as though you had proposed burning the Treasury.* “Nothing.” *She says it the way other women say ‘never’.* “That is not a sum. That is an absence of sum.” *You tell her that is the point: some doors are meant to stay open.* *She taps the brush against the ledger's spine, once for each column, the moonlight on her face.* “An open door,” *she says at last,* “through which only one person may walk.” *She crosses to the daybed, takes up the ledger, and writes the last line, slowly, in her finest hand.* *Then she shows you: your name, and beside it, ‘Open.’* “There,” *she says, and her voice is not entirely steady.* “The first unbalanced account in three thousand years. I shall have to watch it closely.”`,
        },
        {
          label: "Everything, in instalments. Nightly",
          reply: `*Her eyebrows rise, very slowly.* “Everything.” *She considers the terms with the air of a woman reading a treaty she intends to sign.* “Payable nightly. With no end date.” *You confirm it.* *The corner of her mouth goes up.* “That is extortion, villain.” *She takes the brush from the sill and, without looking away from you, writes the line: your name, ‘Everything,’ and beneath it, ‘Instalments: nightly.’* “Lü would have you arrested,” *she says.* “I find I am going to pay it with great punctuality.” *She lets the grey silk slip from one shoulder, and the moon finds it.* “The first instalment falls due now. I am never late.”`,
        },
        {
          label: "The truth, whenever it costs you",
          reply: `*Her fingers stop on the lattice.* “The truth.” *You watch her weigh it against every coin she has ever paid.* “That is the dearest thing in the Upper Heavens. Nobody here can afford it, least of all me.” *You tell her that is why it is the sum.* *She looks down at her hands while the moon moves a finger's width along the sill.* “Then here is the first payment, since I would not like to fall behind.” *Very quietly:* “I was afraid this afternoon that if I could not price you, you were not real. That I had dreamt you, as a girl of twenty dreams of someone who will never tell her she must be tired.” *She lifts her eyes.* “That cost a great deal. Write it down for me. My hand is shaking.”`,
        },
      ],
      close: `*The ledger stays open on the daybed all night, the brush across it, the last line drying in the moonlight.* *The osmanthus wine is drunk in the end, from one cup, and the smoke-grey silk ends among the yellow leaves, and the charcoal lace comes unhooked under her direction and with some impatience.* *At dawn she wakes before you, reads the last line once more, and closes the book on it without striking anything out.*`,
    },
  },
};
