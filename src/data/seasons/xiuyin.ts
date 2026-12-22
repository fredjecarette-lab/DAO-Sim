import type { SeasonWriting } from "./types";

/** Xiu Yin’s seasons. */
export const SEASONS_XIUYIN: SeasonWriting = {
  id: "xiuyin",
  turn: {
    winter: `*She breathes on her fingers before she lifts the flute.* “Snow on bamboo makes no sound at all. Rain is louder. I used to prefer the snow.” *A pause.* “The cold flattens the jade, so I’ll tune a little sharp until spring. Mm. Walk with me before the paths fill? Your footsteps are… restful. Steady, I mean.”`,
    spring: `“Rain on bamboo again.” *She stands at the open window with her eyes closed.* “Every grove has its own rhythm. Cloudpeak’s is uneven: three, then two, then three.” *She opens her eyes.* “I like it. I didn’t expect to like anything here.” *A small frown.* “That came out wrongly. Mm. I expected to like you.”`,
    summer: `“Heat makes every flute go sharp and every scholar go stupid.” *She fans herself with an array diagram, which is very nearly sacrilege.* “I shall work in the cellar of the Scripture Tower until autumn. You may visit. You may bring ice.” *A pause.* “Mm. Bring yourself. The ice is optional.”`,
    autumn: `*Maple leaves have blown into her study, and she is laying them out on the floor by colour, which she will deny.* “Autumn is when wards are redrawn. Everything shows its true lines once the leaves come down. Even mountains.” *She glances up.* “Even people. Yours are still blank. I checked. Mm. Good.”`,
  },
  outfits: {
    winter2:
      "A long misty-green quilted robe with a high silver-embroidered collar and a soft grey woollen shawl, jade flute in hand, on a snowy bamboo path beneath the Scripture Tower.",
    spring:
      "A pale jade outing hanfu with a sheer layered skirt embroidered with bamboo leaves, an oiled-paper parasol over one shoulder, walking among pear blossom on the Herb Terrace.",
    spring2:
      "A grey-green waxed rain cape with a deep hood over slim scholar’s robes, flute tucked inside against the wet, standing in spring rain in a dripping bamboo grove.",
    summer2:
      "A cool white linen scholar’s tunic over a celadon wrap skirt, sleeves tied back, hair pinned up with a writing brush, sketching an array on a shaded stone floor.",
    autumn:
      "A layered pine-green robe with a russet under-collar and a long silver-grey sash, a scroll case at her hip, among falling red maple at the Mist Pavilion’s gate.",
    autumn2:
      "Formal deep-jade Sanctuary scholar’s robes with wide silver-banded sleeves and a pale veil pinned in her hair, flute raised, on the tower roof beneath the harvest moon.",
  },
  festival: {
    title: "The Listening Stream",
    painting:
      "Night at the Emerald Bamboo Sanctuary: Xiu Yin in misty green kneels beside the Sovereign on a bamboo-shaded stream bank, setting a folded paper lantern inked with array lines on the water, while hundreds of lanterns drift downstream into a glowing pattern.",
    pages: [
      `*Mist lies along the Listening Stream below the Mist Pavilion, and the Sanctuary’s formation scholars kneel on both banks, folding lanterns out of paper.* *Xiu Yin walks half a pace ahead of you with a bundle under her arm, and nods to no one, and is nodded to by everyone.* “Every array that failed this year,” *she says.* “You fold it into a lantern and you let it go. The stream takes the mistakes.” *She kneels at the water’s edge and unrolls her bundle: wards, seals, a divination with one line struck through three times.* “I haven’t come down for this since Teacher. I didn’t think I would.” *A pause.* “Mm. I didn’t think I would want to.” *She hands you a sheet.* “Fold. Carefully. That was a good failure.”`,
      `*You fold. She watches with mounting distress.* “That corner is… ambitious.” *She takes it back, unfolds it, and refolds it in four exact movements without looking.* “There. Adequate. Excellent. Adequate.” *All along the banks small lights are being lit and set on the water.* “The stream bends twice before the wide pool,” *she says, quieter.* “Wherever you set your lantern, the current carries it into a pattern. Teacher called it the Drift Array. He used to set the first lantern of the night, and the whole Sanctuary would watch to see what shape the year made.” *She smooths a crease with her thumb.* “No one has set the first one since. They leave the head of the stream empty. Out of respect. Mm. Out of fear, I think.”`,
      `*The scholars fall quiet when she walks to the head of the stream.* *She kneels where no one has knelt in years, and you kneel beside her, because she reaches back for your sleeve without seeming to notice she has done it.* *She sets her lantern on the water and plays one low note on the flute.* *The lantern turns, as if it heard, and slides away into the mist, and one by one the others follow it: a hundred small lights bending twice and spreading across the wide pool until they settle.* *It is an array. Perfect, she will tell you later, except for one line in the very centre, where no lantern drifted at all.* *She looks at the gap for the time it takes to erase one line. Then she looks at you.* “Mm,” *she says.* “Of course.”`,
    ],
    ask: "“The last lanterns are going. Teacher said a wish is only a line you haven’t drawn yet. What line would you draw?”",
    wishes: [
      {
        label: "That Cloudpeak’s halls grow rich and well warded",
        reply: `“Practical.” *She sounds pleased.* “Most people wish for something vague and luminous. An array is only as strong as the stones that feed it, and a sect is the same.” *She takes a folded draft from her sleeve and makes a small note on it, there and then, by lantern light.* “The Spirit Vein’s ward wastes a fifth of what it draws. I’ll redraw it this winter. Mm. Efficient. Lovely… efficient, I mean.”`,
      },
      {
        label: "To read the lines beneath the world",
        reply: `*She follows one lantern round the first bend before she answers.* “The old arrays read like sentences. Teacher heard them. I hear them. It frightened everyone who ever learned we could.” *She watches the gap in the middle of the drifting lanterns.* “You wouldn’t be frightened. You’d be… curious. Then you would be annoyed with whoever wrote them.” *She looks at the floor.* “I’ll teach you to listen. Slowly. You’re terrible at the flute, but you are very good at listening.”`,
      },
      {
        label: "That she never locks a door from inside again",
        reply: `*She says nothing at all. The flute turns once in her fingers and stops.* *For a long moment you think the silence has come down over her, the old one, and then she breathes out.* “I left my window open this morning,” *she says, very low.* “And the door. Yao Ling came in to borrow ink and I didn’t mind.” *She looks at the water, not at you.* “Mm. I think the wish is already working. Please don’t take it back.”`,
      },
    ],
    close: `*The last lantern settles into the pattern and the scholars drift home along the banks.* *At the bamboo gate she presses something small into your hands without a word: a lantern no bigger than a teacup, folded from her own array paper.* “Every line is inked,” *she says.* “Except one. I left it for you.” *She walks off quickly before you can answer, and misses a step.*`,
    keepsake: {
      name: "Xiu Yin’s Blank-Line Lantern",
      desc: "A teacup-sized lantern folded from her array paper. Every line on it is inked in her exact hand except one, left blank on purpose, and it glows a little brighter near you.",
      icon: "A tiny folded paper lantern covered in fine green array lines, one line left blank, a soft glow within.",
    },
  },
  boudoir: {
    winter: [
      "A jade-green mantle lined with white fur, worn open over bare shoulders and a pale-green lace chemise and briefs, kneeling by the brazier in her tower study, snow at the lattice, scrolls everywhere.",
      "A moon-white lace teddy cut bare to the waist at the back, sheer white stockings, a grey fox throw slipping off one hip, curled on the window seat by frost-feathered lattice, jade flute on her knee, snow beyond.",
    ],
    spring: [
      "A sheer mist-green gauze robe open over a pale jade lace dudou patterned with bamboo leaves and matching briefs, barefoot on the tower balcony in soft spring rain, pear blossom scattered on the wet boards.",
      "A silver-grey lace camisole and short lace drawers, hair wrung out and loose, kneeling on a rain-darkened bamboo mat by an open screen, pear petals blowing in around her bare knees.",
    ],
    summer: [
      "A celadon lace bralette and high-cut briefs under an open celadon gauze wrap soaked to the waist, knee-deep in a bamboo-shaded stream at dusk, black hair loose down her bare back, fireflies over the water.",
      "A sea-green lace bandeau and matching briefs under a sheer silk wrap skirt knotted low and open at the hip, lying on a cool jade mat in a lamplit room, damp hair spread, a round fan in hand.",
    ],
    autumn: [
      "A deep pine-green velvet robe sliding off one shoulder over an ivory lace balconette, garter belt and sheer stockings, kneeling among unrolled array scrolls and blown-in red maple leaves, a brush in hand, warm lamplight.",
      "A jade-black lace bodice and high-cut lace briefs, a sheer grey silk shawl hanging from her elbows and lifting in the wind, on the Scripture Tower roof under a huge harvest moon, brush and paper beside her.",
    ],
  },
  nights: {
    winter: {
      title: "The Quiet Year",
      pages: [
        `*Snow has been falling on Cloudpeak since noon, and by midnight the mountain has stopped making any sound at all.* *Xiu Yin’s study at the top of the Scripture Tower is lit only by the brazier. She kneels beside it in her jade-green mantle, the white fur turned inward against her bare shoulders, and beneath it a chemise of pale green lace and briefs to match, so fine the glow of the coals shows through its hem.* *Her flute lies across her knees. She has not played it all evening.* “Listen.” *You listen. Nothing: not a bird, not a bell, not the wind in the bamboo.* “Snow eats sound. Every note you play into it simply… stops. No echo. Mm.” *She smooths the mantle over her knees.* “I used to think it was the kindest weather in the world.”`,
        `*She turns a coal with the brass tongs, very precisely, as if it were a line in a ward.* “The first winter in the Mist Pavilion I counted my words. Thirty-one, the whole winter. Most of them were ‘thank you’, said through a door to a pot of soup.” *One corner of her mouth lifts and is put back.* “Grandmother never knocked. She left it on the step every evening and went away. If she had knocked, I would have had to decide whether to open, and I couldn’t decide anything that year.” *She sets the tongs down.* “Snow was the only thing that agreed with me. Everything outside went as quiet as I was, and I thought: there. The world understands.” *She looks at you sidelong.* “This winter I stopped counting in the first week. You did that.”`,
        `*She rises and lets the mantle slide off onto the floor, and the cold makes her draw a sharp breath.* *She crosses to the window seat, takes up the grey fox throw and lets it lie loose over one hip, and settles there in a teddy of moon-white lace that leaves her whole back bare from nape to waist, sheer white stockings on her legs.* *Frost has feathered the lattice. She draws one finger through it, a clean straight line.* *Then she lifts the flute and plays a single note out into the falling snow. It goes nowhere. It simply ends.* “There. Gone.” *She lowers the flute.* “Sometimes it comes back. The quiet. Not because anything is wrong. A door closes inside me, and I can’t find the handle, and the words are all there behind it.”`,
        `“Last week, at the council, Grandmother asked me something in front of everyone. I knew the answer. I couldn’t say it. Not wouldn’t: couldn’t.” *Her fingers tighten on the flute.* “You didn’t notice.” *A pause.* “Mm. You did notice. You moved your cup so that it touched mine, and you asked her about the peaches, and everyone looked at you instead. That was all.” *She turns from the frost to face you, the throw slipping, her eyes very dark.* “It lasted an afternoon. I’m afraid of the year it lasts a winter. I’m afraid you will stand outside a door I can’t open and think I have gone away from you, when I am right there, behind it, listening to you breathe.”`,
      ],
      ask: "“If the quiet comes back, a whole winter of it, what will you do? Knock? Or leave soup on the step and wait?”",
      answers: [
        {
          label: "Neither: come in and sit in the quiet",
          reply: `“In.” *She tests the word.* “Without knocking. Without asking me to say anything.” *You tell her a silence is only lonely if you are in it alone, and that you have sat through longer ones than hers, and that you are very good company when you are saying nothing.* *She laughs, one soft breath.* “You are. That’s the worst of it. You’re restful.” *She pulls the fox throw over both your knees.* “Then come in. Sit on the floor of it with me. If I can’t speak, I shall lean on you, and you will understand that the leaning is a whole sentence.” *She leans, by way of example.*`,
        },
        {
          label: "Kiss her until she has to say something",
          reply: `*She stares at you. Then she goes completely, entirely silent, and scarlet to the ears, and you understand you are being shown the problem.* *You kiss her anyway. Once at the corner of her mouth. Once properly.* “…That’s cheating,” *she says at last, hoarsely.* “That isn’t a cure. It’s an ambush.” *Her hand has found your sleeve.* “It worked, though. I said four words. Five.” *She frowns, counting, and gives up.* “Mm. Clinically, I think we should test it more. Thoroughly. Over several winters. For the sake of the method.”`,
        },
        {
          label: "Agree on a sign she can give without words",
          reply: `“A sign.” *Something clears in her face, the way it does when a ward suddenly resolves.* “Yes. A protocol. I can keep a protocol even when I can’t keep a sentence.” *She lifts the flute.* “One note means stay. Two means come back later, and I’m not angry. Three means…” *She hesitates.* “Three means I’m frightened and I don’t know why, and please hold my hand and don’t ask.” *She plays all three, softly, so you will know them.* “There. Now even the quiet has a grammar. Teacher would have liked that. Mm. I like it more.”`,
        },
      ],
      close: `*She plays one note into the snow, and this time it seems to stay a while.* *The brazier burns down to a red eye, and the lattice frosts over completely, and somewhere below the tower the bamboo bows under its white weight without a sound.* *When grey light comes, she is asleep against your shoulder under the fox throw, flute still in her hand, and the first thing she says on waking is a whole sentence.*`,
    },
    spring: {
      title: "The Door Left Open",
      pages: [
        `*Rain on bamboo: three, then two, then three.* *Xiu Yin stands barefoot on the tower balcony with her eyes closed, letting it fall on her. Her robe is mist-green gauze, open at the front, and beneath it a pale jade lace dudou patterned with bamboo leaves and briefs to match, the lace already darkening where the drops find it.* *Pear blossom has blown up from the Herb Terrace and lies in wet white scraps across the boards.* “Come and stand here.” *You do.* “No. Here. Where the eave drips.” *She moves you by the sleeve, a finger’s width at a time, until the drip from the eave falls exactly between you.* “There. Now we are in the same rhythm.” *She lifts her flute and, very softly, plays the rain back to itself.*`,
        `*She lowers the flute.* “It was raining the morning I came down. Did you know that? Mist, then rain. I carried nine diagrams, and I had rehearsed one sentence for three days, and I said it wrongly.” *A small, dry smile.* “I told you I wanted to know why it had been worth it. Three years alone. I thought you were a puzzle. I thought I would solve you and go home.” *She nods towards the door of her study, propped open with a smooth grey stone.* “That is from the step of the Mist Pavilion. Every spring I take it out and set it against whatever door I am living behind. A promise. It doesn’t close this season. Not for anyone.” *Her ears colour.* “Mm. Except for you. Inwards.”`,
        `*The rain comes down harder, and in a moment the gauze is soaked through and clinging, and she gives a small startled gasp and retreats inside.* *She disappears behind the painted screen. Wet silk lands over the top of it, then the dudou, and you hear her muttering to herself about efficiency.* *When she comes out she wears a camisole of silver-grey lace and short lace drawers, her hair wrung out and loose down her back.* *She kneels on the bamboo mat by the open screen, where the rain-light comes in grey and soft, and pear petals blow past her bare knees.* “Grandmother would say I shall catch cold.” *She considers it.* “I’m… warm. Efficient, I mean. Mm. Warm.”`,
        `*She picks a petal off her knee and turns it over in her fingers.* “Everyone asks if I’m better now. As if I had been ill. I wasn’t ill. I was waiting to find out that I was wrong about the world.” *The petal turns.* “I thought everyone would always be afraid of what Teacher found. That anyone who learned there was a hand writing us would either kneel to it or break. And then a man came along whose line was blank, and he wasn’t afraid, and he didn’t kneel.” *She looks up.* “Every spring I ask myself the question from the gate. Was it worth it. And I answer honestly, even when the answer is hard.” *Her voice drops.* “This year I want you to be the one who asks.”`,
      ],
      ask: "“Ask me. The question from the gate. Ask it as if you don’t already know the answer, please.”",
      answers: [
        {
          label: "Ask her plainly, and wait for her answer",
          reply: `*You ask. Was it worth it.* *She doesn’t answer at once. She listens to the rain for three bars of it, and you wait through all three.* “Yes,” *she says.* “Not only because of you. I want to be exact. Because of the window. Because of Grandmother’s soup, which I eat at the table now. Because I spoke for a quarter of an hour once without stopping and nobody died of it.” *She lets the petal go.* “But it began with you. A line with no ink. I came down the mountain to read it.” *Very softly.* “I’m still reading. Mm. I’m a slow reader, when I like the book.”`,
        },
        {
          label: "Tell her you already know her answer",
          reply: `“Arrogant.” *She says it at once.* “Correct.” *A pause.* “Arrogant.” *She tries to look severe, kneeling there in damp lace with pear petals stuck to her knee, and fails badly.* “You are not supposed to know my answers before I give them. It ruins the rest note.” *She crawls across the mat, takes your face in both hands, and studies it as if it were a diagram she has been sent to correct.* “There. Now you don’t know what I’ll do next.” *She kisses you, slow and very deliberate.* “Yes,” *she says against your mouth.* “That was the answer. Write it down.”`,
        },
        {
          label: "Ask what she would tell the girl in the Pavilion",
          reply: `*She smooths the pear petal flat on her knee, the way she flattens a damaged diagram.* “I would tell her to eat the soup while it’s hot. She always let it go cold, to punish someone. I never worked out who.” *She folds her hands in her lap.* “I would tell her that his notes were right, and that one day she would say so aloud in front of everyone. And that in spring, when the rain comes, she should prop the door open with a stone, because someone is coming down the road whom Heaven forgot to write, and he will not knock either.” *She glances at you.* “She wouldn’t believe me. She was very stubborn. Mm. She was right to come down anyway.”`,
        },
      ],
      close: `*The rain does not stop, and she does not ask it to.* *She draws the screen half shut, not fully, so the sound can still come in, and the lamp is put out, and the pear petals go on drifting through the gap onto the mat.* *At dawn the grey stone is still against the study door, holding it open, and Xiu Yin is humming in her sleep: three, then two, then three.*`,
    },
    summer: {
      title: "The Untuned Voice",
      pages: [
        `*The heat lies on Cloudpeak like a lid, and even after sunset the stones of the Scripture Tower give it back.* *You find Xiu Yin in the stream that runs through the bamboo below, knee-deep in the shaded water at dusk. She wears a celadon lace bralette and high-cut briefs under an open wrap of celadon gauze, wet to the waist and clinging like a second skin, translucent where the water has touched it, and her black hair hangs loose to the small of her back.* *Fireflies drift over the water. Her flute lies on a flat stone on the bank, abandoned.* “Heat makes the flute go sharp,” *she says, without turning.* “Water doesn’t. Water is always in tune.” *She trails her fingers on the surface.* “You may come in. Mm. You may come in further than that.”`,
        `*You stand in the stream beside her, and for a while she says nothing at all, and the fireflies come and go.* *Then, so quietly you almost mistake it for the water, she begins to sing.* *It is a plain old Sanctuary tune, a child’s tune, and her voice is low and a little rough and not at all like the flute.* *She stops after one line, as if she has caught her own hand in a drawer.* “Teacher used to say my voice was the only instrument I refused to tune.” *She doesn’t look at you.* “When I was small I sang to the arrays while I drew them. He thought it was the most delightful thing in the Sanctuary. After the tribunal, the singing went first. Then the talking.”`,
        `*Later, in her room, she lies on the cool jade mat that she drags to the middle of the floor every summer, because it is the only cold thing in the tower.* *She has changed into very little: a bandeau of sea-green lace, briefs to match, and a sheer wrap skirt knotted low and open at the hip. Her hair is still damp and spread over the jade to dry.* *A single lamp. A round fan, which she moves very slowly.* “I sing in the stream every night in summer,” *she admits.* “When I am certain no one is there. Once Yao Ling’s leaves rustled on the terrace above and I very nearly drowned in knee-deep water.” *The fan stops.* “You are the first person to hear it in three years. Mm. Four.”`,
        `*She turns her head on the jade to look at you.* “At the tribunal they read his letters aloud. Every one. The tender lines, the jokes, the songs he wrote me for my birthdays. They read them in flat voices as evidence of madness, and everyone in the hall nodded.” *Her fingers close on the handle of the fan.* “After that, anything I said felt like evidence. Anything I sang. I thought: if I make no sound, no one can read it aloud in a hall.” *She is quiet.* “Tonight I sang because the water was cool and you were standing in it. That is all. And now I want to do it again, and I don’t know whether I want it to be a secret or a gift.”`,
      ],
      ask: "“Should I keep it only for the stream, and for you? Or should I let it be heard?”",
      answers: [
        {
          label: "Keep it for me a little longer",
          reply: `“A little longer.” *Her shoulders ease, as if you had set down something heavy for her.* “Not forever. Only until it stops feeling like evidence.” *She rolls onto her side on the jade to face you, the silk wrap shifting.* “Then it shall be yours for now. Every summer night, in the stream. You must stand very still and not applaud. Applause frightens it.” *She sings the next line of the child’s tune, right there, very low, close enough that you feel it more than hear it.* “There. That one was for you. Mm. They are all for you, this summer.”`,
        },
        {
          label: "Sing at a feast; I’ll glare down whispers",
          reply: `*She laughs, a startled, genuine sound.* “You would, wouldn’t you. Glare. At an entire banquet hall.” *She pictures it, and laughs again into the fan.* “Every elder looking into their soup. The villain of Cloudpeak, defending a flautist who has decided to sing.” *She sobers by degrees, but the light stays in her eyes.* “I don’t think I am ready for the hall. But I think I might be ready for the roof, at the dawn song, where everyone is half asleep. One line. If it goes wrong, you will glare at the sunrise for me.”`,
        },
        {
          label: "Tell her to sing first for herself",
          reply: `*She considers that seriously, the way she considers a flaw in a ward.* “For myself.” *She frowns.* “I have never done anything for myself. I did arrays for Teacher, and silence for the tribunal, and walking out of the Pavilion for… mm. For curiosity. For you.” *She sets the fan down on the jade.* “What would that sound like? Something I sing that isn’t a gift or a secret. Just a sound I wanted to make.” *She closes her eyes and, after a moment, hums: not the child’s tune, something new and a little crooked.* “Oh. It sounds like that. I didn’t know.”`,
        },
      ],
      close: `*The lamp burns low. She sings once more, under her breath, the crooked new tune, and the cicadas outside go quiet to listen.* *You lie on the jade beside her until it is no longer cool, and then a while longer, and the fan slips from her fingers somewhere in the small hours.* *At dawn there are wet footprints on the stair from the stream, two sets, and she does not tidy them away.*`,
    },
    autumn: {
      title: "Two Lines in Ink",
      pages: [
        `*Autumn is the season for redrawing wards, and Xiu Yin has been redrawing them for three days.* *Her study floor has vanished under unrolled scrolls. Red maple leaves have blown in through the open window and lie across the diagrams like seals, and she has not moved them, because she says they are in the right places.* *She kneels in the middle of it all in a deep pine-green velvet robe that has slipped off one shoulder and keeps slipping, an ivory lace balconette, a garter belt and sheer stockings beneath it, a brush in her hand and a smudge of ink on her collarbone she doesn’t know about.* “Don’t step on yesterday’s ward. Or the eastern gate. Mm.” *She points with the brush.* “You may step on that one. It was a bad idea.”`,
        `*She clears a space beside her and lays out nine sheets in a square.* “Every autumn I draw your thread. Nine formations, the same nine as the first time.” *She taps each one with the end of the brush.* “Blank. Blank. Blank. All of them, still.” *Her breath goes out of her, and you realise she has been holding it.* “Every autumn I’m afraid one will have ink in it. That Heaven will have found the place where you are, and written you something.” *Then she lays a tenth sheet over the square, face down, and turns it.* *It is her own thread, in Heaven’s dense black hand: a strategist bride, a besieged wall, an array held to the last breath.* *She has struck it through, nine times, in green.*`,
        `“I want to show you something else. Not here.” *She stands, and the velvet slides off altogether, and she lets it.* *She takes up a sheer grey silk shawl from the chair and lets it hang loose from her elbows over a bodice of jade-black lace and high-cut lace briefs, and she climbs the ladder to the roof without once looking back to see if you are following.* *The harvest moon is enormous over the ridges. She sits on the tiles with a single clean sheet of array paper and her brush, the shawl lifting in the wind.* “Autumn moonlight is the truest light for ink,” *she says.* “Teacher said so. Nothing written under it can lie.”`,
        `*She dips the brush in the little ink-stone she has carried up in her sleeve, and draws one line on the sheet: your thread, blank, marked only by two small points where it begins and where it ends.* “There. You.” *The brush hovers.* “I want to draw my own line beside it. In my ink. Not Heaven’s.” *Her hand trembles very slightly.* “But your line is the only blank one in the world. Anything I draw next to it will be the only ink near you. It will shape you. A line beside a line becomes a formation, whether you mean it to or not.” *She looks at you in the moonlight, unguarded.* “I don’t want to write you either. I only want to be there. I don’t know how to draw that.”`,
      ],
      ask: "“I want to draw my line beside yours, in my own ink. Tell me where it should go.”",
      answers: [
        {
          label: "Touching mine, all the way along",
          reply: `“Touching.” *She breathes it.* “Not crossing. Not running ahead. Touching, the whole length.” *She draws it slowly: a fine green line that lies against the blank one like a shoulder against a shoulder, never once over it.* *When she reaches the end she lifts the brush and studies it, and you see her eyes fill.* “It doesn’t change yours at all. It only… keeps it company.” *She sets the paper down on the tiles, weighted with the ink-stone.* “Mm. I was wrong. That isn’t a formation. That’s a duet.”`,
        },
        {
          label: "Crossing mine: tangle them on purpose",
          reply: `“Tangle them.” *She stares at you, scandalised, and then her mouth twitches.* “That is the worst possible array. Every line would interfere with every other. Nothing would hold.” *She draws it anyway, a green line that crosses the blank one, loops back, crosses it again, a knot no scholar would ever forgive.* *She looks at it and begins to laugh, silently, folding over her knees.* “It’s hideous. It’s completely illegible.” *She wipes her eyes.* “Heaven could never read that. Mm. No one could. Only us.” *She does not let go of the brush, or your sleeve.*`,
        },
        {
          label: "Draw neither: leave both blank and walk them",
          reply: `*She is quiet while the moon clears one whole ridge.* “Both blank.” *She looks at her own crossed-out thread, nine times struck in green, and then at the clean sheet.* “Not mine in ink, not yours. Just the two points where we began, and nothing between them but what we do.” *Slowly she sets the brush down.* “An unwritten array. Teacher spent his life trying to imagine one. He thought it couldn’t hold.” *She folds the sheet in half, with nothing drawn on it, and tucks it into the lace at her breast.* “We’ll find out. Mm. I think it holds very well.”`,
        },
      ],
      close: `*The wind takes one red maple leaf off the eaves and lays it on the paper, exactly where she would have put it.* *She draws the shawl around you both and leans into your side, and the moon goes over the roof, and somewhere below the study lamps go out one by one without anyone touching them.* *At dawn there is ink on your collar, and on hers, and she says it is a very good array.*`,
    },
  },
};
