import type { SeasonWriting } from "./types";

/** Ming Yue’s seasons. */
export const SEASONS_MINGYUE: SeasonWriting = {
  id: "mingyue",
  turn: {
    winter: `*She blows on her fingers before she speaks.* “Winter, darling. Every string on the mountain has gone sharp, and so has everyone’s temper.” *She tucks her hands into her sleeves.* “Snow is the only audience that never coughs. Come up to the roof and sit by the brazier. I’ll play until my fingers give out, and then you may tell me I was in tune.”`,
    spring: `“Hear that, darling? Rain on the roof tiles. Thousands of little drums, and not one of them out of time.” *She plucks a string in answer, and it rings clean.* “Spring is the only season that tunes itself. I’ve put new strings on for it. Come and listen before somebody starts practising swords underneath us.”`,
    summer: `“Cicadas, darling. E flat, every last one of them, all day long. So provincial.” *She fans herself with a song sheet.* “Summer nights are for rooftops and sweet pear wine kept cold in the well. I have both. I lack only someone who closes his eyes when I play.” *A lazy, sidelong look.* “Applications are open.”`,
    autumn: `“Autumn has such a lovely low voice, darling. Geese, dry leaves, the wind under the eaves.” *She tilts her head, listening to you.* “Yours fits it. That deep note. I heard it at the gate and I hear it again every time the leaves turn.” *She lifts a stoppered jar.* “The pear wine’s new this week. Come and tell me if it’s too sweet.”`,
  },
  outfits: {
    winter2:
      "A long slate-blue wool coat with silver frogging and a high collar, a quilted silver muff for her hands, her pipa case on her back, a snowy moonlit rooftop.",
    spring:
      "A light lilac and silver outing hanfu with sheer layered sleeves, crescent-moon pins in her loose black curls, pipa on her hip, beneath white pear blossom by a river.",
    spring2:
      "A deep indigo hooded rain cloak of oiled silk lined with silver, her pipa wrapped in oilcloth in her arms, standing in spring rain on a lantern-lit jetty.",
    summer2:
      "A bare-shouldered midnight-blue silk dress with a silver-embroidered waist and a long side slit, curls pinned up with moons, playing on the rail of a moored skiff at dusk.",
    autumn:
      "A wine-plum velvet hanfu with silver crescent embroidery and a dove-grey shawl, a jar of pear wine in one hand, under a full autumn moon among red maples.",
    autumn2:
      "A formal performer’s gown of layered violet and charcoal brocade with long trailing sleeves and a silver headdress, seated with her pipa on a lamplit stage.",
  },
  festival: {
    title: "Song Sheets on the River",
    painting:
      "Night on the Crimson river below the Gorge: Ming Yue in indigo and silver sits in a small sampan with her pipa while the Sovereign sets folded paper lanterns on the water, distant pleasure boats glittering behind.",
    pages: [
      `*Every pleasure boat on the Crimson river is lit tonight, strung stem to stern with red lanterns, and the music drifting off them is loud and sweet and slightly out of tune.* *Ming Yue has hired a sampan no longer than a bed. She will not let you take the oars.* “My boat, darling. My oars. I’ve waited eighteen years to row myself away from those things.” *She pulls with long, lazy strokes until the boats are a smear of red light behind you and the water is black and quiet.* *She listens, head tilted.* “The big one is playing ‘Peach Petals on the Ferry’ in the wrong key. They always did. Madam Rong thought it sounded more expensive.”`,
      `*She ships the oars and lets the sampan drift, and from a lacquered box she takes a sheaf of old song sheets, soft with handling.* “On the boats, the girls had a custom. Every festival you folded a lantern from the songs you’d been made to sing that year and sent them downstream.” *Her fingers fold as she talks, corner to corner, quick and sure.* “So the songs would leave, even if you couldn’t.” *She sets a little candle inside and holds it up to show you.* “An older girl taught me to fold the corners twice, so they don’t sink. Liu Qing. She was very particular about corners.” *She says the name lightly, and doesn’t look at you while she does.*`,
      `*One by one she sets them on the water, and the current takes them: a dozen small paper lanterns covered in the tidy lines of pipa notation, glowing amber, turning slowly as they go.* *She keeps one sheet back, unfolded on her knee. The music on it is in her own hand.* “This one’s mine. Nobody paid for it.” *She lifts her pipa and plays the first phrase, very softly, across the water; the nearest lantern seems to sway in time.* “I always keep mine. Old habit. Everything else goes downstream.” *She folds two blank sheets and hands you one with a brush.* “But tonight you’re here, so tonight there are wishes too.”`,
    ],
    ask: "“Fold your wish into the paper, darling, and give it to the river. What are you sending downstream?”",
    wishes: [
      {
        label: "That Cloudpeak prospers through every season",
        reply: `*She watches your lantern bob away after the others.* “A sect that prospers.” *She hums a rising line under her breath.* “That one has a good tune, darling. Lots of people, eating well, quarrelling loudly in the courtyard.” *She plucks a bright little chord.* “I’ll write it a march. Something the porters can whistle. When a whole mountain hums the same song, merchants hear it from three valleys off and come to see what’s worth singing about.” *A lazy smile.* “Music is very good for trade.”`,
      },
      {
        label: "To hear every false note Heaven plays",
        reply: `“Oh, darling.” *She laughs, low.* “That’s my wish. You’ve stolen it.” *She lets the pipa rest across her knees.* “Heaven plays dreadfully. All sugar on a broken string. Chu Tianming’s charm sounded like honey poured on a cracked bell.” *She looks at you, suddenly serious.* “You already hear more than you let on. But you can borrow my ears whenever you like. If anything near you rings sour, I’ll tell you. That’s a promise, and I keep very few.”`,
      },
      {
        label: "That Ming Yue plays only songs she chose",
        reply: `*Her fingers go still on the strings.* *For a moment she doesn’t say anything at all, and the river fills the silence.* “Only songs I chose.” *She looks at the sheet in her own hand, the one nobody paid for.* “Do you know how few of those there are? Seven. In eighteen years.” *Then the languid smile comes back, slower than usual.* “That was a dangerous wish to make to a musician, darling. Now I shall have to write you something, and it will be the eighth.”`,
      },
    ],
    close: `*She rows back slowly, playing the tune from her own sheet in snatches between strokes, never the end of it.* *At the landing she folds that sheet into a lantern, corners twice, and puts it in your hands unlit.* “Don’t float this one. Keep it. Then the song stays with somebody, and I don’t have to send it anywhere.”`,
    keepsake: {
      name: "Ming Yue’s Song-Sheet Lantern",
      desc: "A small lantern folded from music paper, corners doubled so it never sinks, carrying the opening of a song Ming Yue wrote for no one on the Crimson river.",
      icon: "A small folded paper lantern made of a sheet of handwritten pipa notation, corners doubled, a silver thread handle, unlit.",
    },
  },
  boudoir: {
    winter: [
      "A deep indigo fur-lined silk jacket hanging open over a crimson lace balconette, high-cut briefs and a fine crescent-moon body chain, warming her hands at a rooftop brazier in falling snow, her pipa beside her.",
      "A slate-violet lace camisole and short lace drawers edged in silver thread, thigh-high grey wool stockings, curled on heaped fur throws in a rooftop pavilion, snow drifting against the lattice.",
    ],
    spring: [
      "A sheer lavender gauze robe embroidered with silver moons and blossom, open over a silver-white lace bralette and briefs, restringing her pipa at a pavilion rail in spring rain, plum petals on the boards.",
      "A deep plum lace bodice with garters and dark sheer stockings, a rain-damp lilac silk shawl slipping from her elbows, lying on her front among scattered song sheets on a pavilion floor, rain silvering the lattice.",
    ],
    summer: [
      "Waist-deep in a moonlit mountain pool, a soaked midnight-blue gauze shift clinging sheer over a pale blue lace bralette and briefs, her long black curls floating round her, fireflies on the bank.",
      "A jade lace dudou tied with a red cord and matching lace briefs, a wisp of white silk loose at her elbows, bare legs drawn up in a moored skiff among floating lotus lanterns.",
    ],
    autumn: [
      "A wine-plum velvet robe slipping off her shoulders over a sheer black lace chemise, a cup of pear wine in hand at a round moon-viewing window, red maple leaves on the sill, a harvest moon.",
      "A smoke-grey lace bodysuit with a deep open back, a maple-red silk shawl around her elbows, sitting on a rooftop rail under the full autumn moon, red maple leaves blowing past her.",
    ],
  },
  nights: {
    winter: {
      title: "Cold Fingers",
      pages: [
        `*The rooftop pavilion has been shuttered against the snow, and a brazier glows in the middle of the floor.* *Ming Yue kneels beside it in a deep indigo jacket of fur-lined silk, worn open over a crimson lace balconette, high-cut briefs and a fine silver chain of crescent moons that loops her waist and throat. Her pipa lies beside her, untouched.* *She holds her hands over the coals, turning them like something roasting.* “Not tonight, darling. Don’t ask.” *She tries one string anyway. The note comes late and a little flat, and she winces as if it had been said about her.* “There. That’s winter. My fingers go first, every year, and then my temper.”`,
        `*She flexes her fingers slowly, one by one.* “On the boat, Madam Rong kept us on deck in winter. The patrons liked it, darling: girls in thin silk, snow falling, music. Very poetic. They wore furs.” *Her voice goes quiet and plain, the way it does for only a few things.* “Liu Qing used to take my hands between songs and put them inside her sleeves, against her skin, until I could feel the strings again. Every song. All winter.” *She smiles at the coals.* “She still writes it at the end of every letter. ‘Keep your hands warm, idiot.’ It’s the most romantic thing anyone has ever called me.”`,
        `*She gives up on the brazier and crawls into the nest of fur throws heaped along the pavilion wall, where the snow hisses against the lattice.* *The jacket comes off somewhere on the way. Under the furs she has changed into a slate-violet lace camisole, a pair of short lace drawers edged in silver thread and grey wool stockings to the thigh, and she pulls you down beside her.* “You’re warmer than the brazier. You always are. It’s indecent.” *She slides both her cold hands inside your robe and flattens them against your chest, and laughs when you flinch.* “There it is. The deep note. Even it jumped.” *She leaves her hands where they are.* “Hush. I’m listening.”`,
        `*For a while she says nothing. Her fingers slowly warm against your skin.* “There was a woman on the boat. Auntie Sang. She played the zither better than anyone I’ve ever heard.” *Her voice is very plain now.* “One winter her hands went stiff, and they didn’t come back in spring. Madam Rong put her ashore at a fishing village with a bundle and a month’s rice.” *She presses her palms flatter, as if checking they are still hers.* “I think about her every first snow. Every single one. I play a scale before breakfast just to prove I still can.” *She looks up at you from the furs, unsmiling.*`,
      ],
      ask: "“If my hands ever stopped, darling, if one winter they simply didn’t come back, what would I be to you then? Don’t be kind. Be in tune.”",
      answers: [
        {
          label: "Tell her what note she is",
          reply: `*You tell her she is a note too. She has spent years naming yours; you have heard hers since the gate.* *Her hands stop moving on your chest.* “Which?” *You tell her: something bright and slightly sharp, that bends down to meet whoever is listening, and never quite resolves.* *She stares at you.* “That’s...” *She laughs, wet-eyed.* “That’s horribly accurate, darling. Who taught you to listen like that?” *Her hands tighten on your chest.* “If you can hear that without a string, I suppose I don’t need fingers to be heard. Say it again. Slower.”`,
        },
        {
          label: "Say she’d sit across your lap anyway",
          reply: `*A slow, delighted smile spreads across her face.* “Without even the excuse of a pipa.” *She considers it.* “I’d have to find some other reason to be there.” *She shifts in the furs until she is half across you, her chin on your chest.* “I’d think of one. I’m very inventive.” *Then, softer, under the teasing:* “You’d let me? Every evening, with nothing to play?” *You tell her the pipa was always the excuse. She buries her face in your shoulder and hums something that sounds very much like relief.*`,
        },
        {
          label: "Remind her the music was never in her fingers",
          reply: `*She frowns.* “Where else would it be?” *In her ears, you tell her: she hears lies as sour notes and truth as tuned strings. And in the voice she had at eight, before anyone bought it.* *She tilts her head as if listening for a sour note, and hears none.* “Auntie Sang had a terrible ear. She only had her hands.” *She turns that over.* “I have an ear Heaven can’t fool. And a voice I haven’t sold.” *She takes a long breath.* “So I’d be your listener, then. The one who tells you who’s lying.” *A crooked smile.* “That’s still music, darling. It’s just quieter.”`,
        },
      ],
      close: `*Somewhere in the long night her hands stop being cold, and she stops checking.* *The brazier sinks to a red glow, the snow piles up against the lattice, and the fur throws slide to the floor and stay there.* *At dawn she sits up in the grey light, flexes her fingers once, and plays a perfect scale on her pipa without getting out of bed. Then she plays it again, for no reason at all.*`,
    },
    spring: {
      title: "The Unfinished Song",
      pages: [
        `*Spring rain drums on the pavilion roof, and Ming Yue sits at the rail in a sheer lavender gauze robe embroidered with silver moons, a silver-white lace bralette and briefs beneath it, with her pipa on her knee and a coil of new silk strings in her teeth.* *She is restringing, slowly, lovingly, with her eyes half closed.* “Listen to the rain, darling. Thousands of little drums and not one of them out of time. The only orchestra I’ve ever envied.” *She takes the string from her mouth and threads it through the peg.* “Every spring I put on new strings. The old ones have heard too much.”`,
        `*Beside her is a small sandalwood box, its lid open. Inside lie neat coils of old silk string, each tied with a thread.* “Eighteen,” *she says, without counting.* “One for every spring since I was nine.” *She lifts one out and plucks it in the air, though it is attached to nothing.* “I can tell you which year each one is by the colour. That grey one was a bad year. That gold one was the year I learned to make men weep on purpose.” *She drops it back.* “And this one’s from last spring. The first set I wore out here.” *She looks at you over the box.* “It’s the only one that’s never heard a lie.”`,
        `*Once the strings are on she gets up, declares that nobody can compose in sleeves, and lets the gauze robe slide down onto the rail.* *Underneath she has changed into a deep plum lace bodice with garters holding up dark sheer stockings, a rain-damp lilac shawl slipping from her elbows, and she stretches out on her front on the pavilion floor among a drift of scattered song sheets, chin on her hand, brush in the other.* “Lie down, darling. No, there. Where I can see your face.” *She scratches a line of notes, crosses it out, writes it again.* “I’m writing you something. You’re not allowed to hear it until it’s finished.” *A pause.* “I’m going to let you hear it anyway.”`,
        `*She picks up the newly strung pipa and plays it to you, lying on her side among the papers.* *It is slow and warm and rises like steam off a spring field, and it is very clearly about you: the deep note runs under all of it.* *Then, just before the end, it stops.* *She lifts her fingers from the strings.* “That’s where I always stop.” *Her voice is plain.* “On the boat you played a song to its end, and then they paid, and then they left. Every ending I ever played, someone went out the door.” *She looks at the rain.* “So I can’t finish yours. I keep trying.”`,
      ],
      ask: "“It wants an ending, darling, and I can’t choose. Home, the way a song should end? Or leave it hanging, and keep playing it forever?”",
      answers: [
        {
          label: "Home. End it on your note",
          reply: `“Home.” *She looks at the last line, then at you.* “On your note.” *She lifts the pipa, plays the song again from the beginning, and this time, at the place where it always stops, she lets it fall all the way down to that deep low note and rest there.* *The rain fills the silence after.* *You don’t move toward the door. You don’t move at all.* *She lets out a long, shaky breath.* “Nobody left.” *She sets the pipa down very gently.* “Darling, I think that’s the first song I’ve ever let end with someone still in the room.”`,
        },
        {
          label: "Leave it hanging; she’ll play it every night",
          reply: `*A slow, wicked smile.* “Every night.” *She plucks the last unresolved chord again and lets it ring, aching and sweet.* “You realise you’ll have to come back every night to hear how it doesn’t end.” *You tell her that was the plan.* *She laughs, low in her throat, and drags herself across the scattered pages until she is lying against you.* “Clever. A song with no ending is a song that’s never paid for.” *She plays the chord once more, right beside your ear.* “I’ll keep you waiting forever, darling. You’ll love it.”`,
        },
        {
          label: "Finish it, and write the next one",
          reply: `*She frowns at you, brush in her teeth.* “And the next?” *You tell her: endings aren’t doors. A quarrel on a dock was not the end of Liu Qing. A song finished is only a song finished.* *She takes the brush out of her mouth slowly.* “No,” *she says.* “It wasn’t, was it.” *She writes the last bar fast, before she can change her mind, and blows on the ink.* “There. Finished.” *She pulls a clean sheet from the pile at once.* “Now hold still. I’ve already started the second one, and it’s much ruder.”`,
        },
      ],
      close: `*The rain goes on all night, steady and perfectly in time, and the song sheets slide off the pavilion floor one by one.* *The new strings stay on the pipa; the old ones stay in their box.* *At dawn she is asleep on her front with ink on her cheek, and on the top sheet, in her lazy hand, a title has been written and crossed out four times.*`,
    },
    summer: {
      title: "Learning the Water",
      pages: [
        `*The mountain pool is warm at the top and cold underneath, and the moon lies on it like a coin.* *Ming Yue stands waist-deep in a midnight-blue gauze shift that the water has made almost nothing of, pale blue lace showing through it, her long black curls floating out around her, both hands locked on your forearms.* “Don’t you dare let go, darling. If you let go I shall haunt you. I shall sing flat outside your window for a hundred years.” *She takes one careful step deeper and gasps.* “It’s cold. Why is the bottom so cold? Who designed this?”`,
        `*You hold her while she lies back on the water, rigid as a plank, glaring at the moon.* “I grew up on a river and I can’t swim. Isn’t that funny?” *It doesn’t sound funny.* “Madam Rong never let us learn. Girls who can swim can leave.” *The water laps at her ears.* “Summer was the worst season on the boat, darling. Busiest. The river thick with lantern-boats and the whole hull stinking of sweet wine gone off. I used to lie in my bunk and listen to the water against the planks and think: it’s right there. Right through the wood. And I can’t.” *For three whole breaths she floats, and you are not holding her.*`,
        `*She notices, shrieks, and grabs you again, but she is laughing.* “Three! Three breaths, darling, I counted!” *She wades for the bank, triumphant, and climbs into the little skiff moored at the edge of the pool among a scatter of floating lotus lanterns.* *She peels off the wet gauze, wrings it out over the side, and from the skiff’s locker pulls a dry jade lace dudou and briefs to match, ties the dudou with a red cord at her neck and back, and lets a wisp of white silk hang at her elbows, bare legs drawn up on the bench.* “My boat,” *she says, patting the planks.* “Bought it with my first wages here. Nobody sells anything on it.”`,
        `*She dips a hand over the side and listens to the water slap against the hull.* “I bought it so I could hear that sound and not feel sold.” *She tips her head.* “It’s working. Slowly. Tonight it’s nearly a lullaby.” *The lotus lanterns turn around the skiff.* “Liu Qing laughed when I wrote to her about it. She said I’d sink it.” *A small, fond smile.* “She also asked whether you’d taught me to swim yet. I told her I would rather drown than be taught by anyone.” *She looks at you sidelong.* “Then you held my arms and said nothing, and I floated for three breaths.”`,
      ],
      ask: "“Madam Rong kept us from the water so we could never leave. So if I learn, darling, and one summer night I swim off, will you come after me? Or let me go?”",
      answers: [
        {
          label: "Tell her you’d come after her, every time",
          reply: `*She smiles at the lanterns.* “Every time.” *She trails her fingers in the water.* “That’s a very possessive thing to say, darling. I should mind.” *She doesn’t seem to.* “On the boat, nobody ever came after a girl who left. They just wrote her debt on someone else.” *She leans over the side of the skiff until her face is close to yours where you stand in the water.* “So if I swim off, you’ll be behind me, splashing like a buffalo, ruining the whole romantic gesture.” *Softly:* “Good. I’d hate to get anywhere and find you weren’t there.”`,
        },
        {
          label: "Say you’d wait on the bank with her clothes",
          reply: `*She bursts out laughing, so hard the skiff rocks.* “With my clothes!” *She looks down at the jade lace and the wisp of white silk and nothing else.* “You wicked man. That’s not letting me go, that’s a siege.” *She wipes her eyes.* “I’d swim off with all my dignity, and the moon on the water, and a whole new life ahead of me. And then I’d have to swim back, darling, because I’m wearing a dudou.” *She leans down and kisses you, upside down, over the side.* “Fine. Keep the clothes. I’ll keep coming back.”`,
        },
        {
          label: "You’d let her go; she’d come back",
          reply: `*She lets the silence run the length of a held note.* “You’d let me go.” *You tell her: a door you can’t walk out of isn’t a door. She once said she chose her own cage and left it open. You mean to keep it that way.* *She hums one bar under her breath, then stops.* “Every door on that boat was locked, darling. Every single one. I used to dream about doors.” *She lets out a breath.* “If you’d let me go, then I’ll never need to.” *She holds out her hand to pull you into the skiff.* “Come on. Teach me the next three breaths.”`,
        },
      ],
      close: `*The skiff drifts slowly round the pool among its lanterns, and she does not take her hand out of the water once.* *Later, the lanterns gutter and the boat bumps gently against the bank and stays there.* *At dawn she is floating on her back in the shallows by herself, perfectly still, counting out loud and grinning at the sky.* “Fifty, darling. Fifty-one.”`,
    },
    autumn: {
      title: "The Reckoning",
      pages: [
        `*Pear wine glows amber in the cup by the round moon window, where the autumn moon sits in the lattice as if it had been hung there for her.* *Ming Yue leans on the sill in a wine-plum velvet robe that is slipping off both shoulders, a sheer black lace chemise beneath it, her curls loose.* “First of the year, darling.” *She pours a second cup and pushes it toward you.* “I make it every autumn now. From pears. Obviously.” *She sips, and frowns at it.* “Too sweet. It’s always too sweet. I can’t seem to stop myself.”`,
        `*She turns the cup in her fingers and watches the moon through the wine.* “On the boat, autumn was the reckoning.” *The lazy voice goes plain.* “Every girl knelt on the deck while Madam Rong read the year out loud. Rice. Silk. Strings. The doctor. The broken cup. And every year the debt was bigger than the year before, no matter how well we sang.” *She sets the cup down.* “I can still hear the abacus. Click, click. Every autumn I wake up one morning and I can hear it.” *She laughs softly.* “Liu Qing and I paid it all off, in the end. My hands still count.”`,
        `*She finishes her wine, declares the velvet far too warm for an evening of confession, and lets it fall where she stands.* *Beneath the chemise, it turns out, she has put on something else for the roof: a smoke-grey lace bodysuit with a back so open it is barely there, and a maple-red shawl about her elbows.* *She takes the jar and your hand and leads you up the ladder to the rooftop rail, where the moon is enormous and the maples below have gone red, their leaves blowing past in the dark.* *She sits on the rail with her bare back to the drop as if nothing in the world could tip her.* “Up here I do my own reckoning, darling. What I have. Not what I owe.”`,
        `*She ticks them off on her fingers, slowly, half singing.* “A pipa with a mended neck. A rooftop with a moon. Strings that have never heard a lie. A letter from Liu Qing every month, rude.” *She stops.* “And you.” *Her hands fall into her lap.* “That’s the trouble. I can’t stop counting the other column too. Every kindness you’ve ever done me, I’ve tallied. The pavilion. The neck of my pipa. The banquet.” *Her voice drops.* “I hear the abacus, darling. Click. I keep waiting for someone to read the sum out loud.”`,
      ],
      ask: "“So tell me the sum, darling. Everything I owe you. I want to hear it once, out loud, so I can finally stop counting.”",
      answers: [
        {
          label: "Nothing. You keep no ledger for her",
          reply: `*She listens to you say it the way she listens to everything, head tilted, eyes half shut.* *Then she opens them.* “It’s in tune.” *She sounds almost frightened.* “Darling, it’s perfectly in tune. You mean it.” *She stares at you, then out at the red maples.* “Eighteen years of reckonings, and the one man with every reason to keep accounts doesn’t keep any.” *She pulls her knees up onto the rail and rests her chin on them.* “I don’t know what to do with my hands now. They’ve always been counting.” *She holds one out to you.* “Here. Hold it still.”`,
        },
        {
          label: "A song a night, for ten thousand years",
          reply: `*She bursts out laughing, nearly tips off the rail, and grabs your sleeve.* “Ten thousand years!” *Her lips move as she counts.* “Darling, that’s three and a half million songs.” *She looks at her fingers in mock horror.* “I’ll need so many strings. A whole caravan of strings. The silkworms will riot.” *Then she settles, smiling crookedly.* “That’s not a debt, though, is it? That’s a residency.” *She leans her forehead to yours.* “Very well. I accept the terms. But I choose what I play. Every night. No requests.”`,
        },
        {
          label: "Read her own column aloud instead",
          reply: `“My column?” *She blinks.* *You start it for her: the lies she has caught in the hall below, the qi backlash she has soothed, the gate she played open, the chord that turned the Script’s banquet into a farce.* *She takes over halfway, slowly at first, then faster.* “The envoy who lied about the grain. The night Bai Ruoxi’s meridians knotted. The...” *She stops, startled.* “It’s long, darling.” *She looks at you.* “It’s quite long. Madam Rong only ever read the one column.” *A slow smile.* “I think I’m owed a cup of wine.”`,
        },
      ],
      close: `*She pours the last of the too-sweet wine and drinks it on the rail, under the moon, with her back to the drop and her hand in yours.* *Somewhere in the night the grey lace slides off the rail and is found next morning in a maple below.* *At dawn she wakes, listens for the abacus out of habit, and hears only geese going south.*`,
    },
  },
};
