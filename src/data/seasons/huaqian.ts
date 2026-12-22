import type { SeasonWriting } from "./types";

/** Hua Qian’s seasons. */
export const SEASONS_HUAQIAN: SeasonWriting = {
  id: "huaqian",
  turn: {
    winter: `*Snow on her shoulders. She has been on the roof all night.* “Snow. Good.” *She brushes it off.* “No footprints without being seen. No bells either. Frozen.” *A small, satisfied nod.* “Best season.” *She drops a hot roasted chestnut into your palm, already peeled.* “Attempt forty.” *A pause.* “Roasted. Not poisoned.” *Another pause.* “This time.”`,
    spring: `*A plum blossom lands on your desk. Then she does, without a sound.* “Spring.” *She sits on the edge, legs crossed, mask pulled down to her chin.* “Blossoms everywhere. Good cover. Bad for hiding blood.” *She considers the open window for the length of a patrol passing below.* “...Pretty, though.” *She looks back at you.* “Don’t repeat that.”`,
    summer: `“Hot. Mask’s hot.” *She pushes it down to her chin, frowning at the sun as if it were a target.* “Rooftops burn by noon. Working nights only.” *She sets a cold peach on your desk, fresh from the well, beaded with water.* “Ate mine. Brought yours.” *A pause.* “Ate it slowly.” *Another.* “Mostly.”`,
    autumn: `“Leaves.” *She crunches one under her boot, very deliberately, and winces.* “Loud. Bad season for walking.” *She holds out a second leaf, red as her silk and uncrushed.* “This one’s quiet.” *She tucks it into your collar.* “Long nights coming. Good. More time.” *A pause.* “For attempts.”`,
  },
  outfits: {
    winter2:
      "A fitted black padded night-suit quilted in crimson thread, grey wrapped boots, wine-red silk mask and close hood, crouched motionless on snow-covered roof tiles in falling snow.",
    spring:
      "A wine-red slit-silk robe embroidered with silver plum branches, mask lowered to her throat, white plum blossom in her bun, on a cliff ledge beside a young plum tree.",
    spring2:
      "A short grey hooded mantle of oiled silk over crimson wrapped sleeves and black trousers, blades hidden, slipping along a wet rooftop ridge in spring drizzle.",
    summer2:
      "A sleeveless crimson silk bodice with silver clasps and loose black gauze trousers, blade-wraps at her bare wrists, mask down, sitting in an open window above a moonlit river.",
    autumn:
      "A long backless crimson silk robe with high slits and a black brocade sash, silver pins in her bun, standing on a moonlit eave among drifting red maple leaves.",
    autumn2:
      "Plain indigo-blue travelling clothes, a blue thread wound through her blade-wraps, mask off, bamboo hat on her back, walking a riverside lane hung with drying dyed cloth.",
  },
  festival: {
    title: "Stray Lanterns",
    painting:
      "Night rooftops above a river dyers’ town: masked Hua Qian in crimson and black crouches on a ridge beside the Sovereign, catching a stray paper lantern, as hundreds rise from the bridge below past lines of indigo cloth.",
    pages: [
      `*She does not take you through the festival. She takes you over it.* *From the gate of the dyers’ town below the Gorge she goes straight up a drainpipe, and you follow her across the roofs, ridge to ridge, while the streets beneath run red and gold with lanterns and noise.* *She moves without a sound. Above her mask her eyes keep flicking to the temple tower at the end of the street, where a great bronze bell hangs silent.* “Wrapped the clapper.” *She does not slow.* “Blade-cloth. Six layers.” *A pause.* “Monks think it’s a miracle.” *She drops onto a flat stretch of roof above the dyers’ yards, where long lines of indigo cloth hang drying in the dark like sleeping banners.* “Here. Best seat.”`,
      `*Below, the whole town is releasing lanterns from the bridge, hundreds rising at once into the warm dark.* *Hua Qian watches them climb past the eaves.* “Guild trained here. Rope lines. Roof to roof.” *She points with her chin at a frayed cord still strung between two chimneys.* “Festival night, not allowed down. Too many eyes.” *A lantern bumps against the gutter beside her and snags. She catches it one-handed without looking.* “Strays came up, though. Every year.” *She turns it to read the wish brushed on its side.* “Learned characters off these. Strangers’ wishes.” *Flat.* “Guild taught killing. Lanterns taught reading.”`,
      `*She reads the stray aloud, very quietly.* “‘For my mother’s cough to go.’” *From her sleeve she takes a brush no longer than a finger and a twist of plum-blossom ink, and adds one small mark at the bottom: a single blossom.* “Seconded.” *She lets it go, and it lifts away from the eaves, wobbling, then steadier.* “Never wrote my own. Only signed theirs.” *More strays drift up. She catches them as they come, reads, considers, signs some and not others.* “Not that one. Wants his brother dead.” *That lantern rises unsigned.* *Then she catches one with no wish on it at all, turns to you, and holds it out with the brush.*`,
    ],
    ask: "“Blank one. Caught it for you. Write. Short.”",
    wishes: [
      {
        label: "That Cloudpeak stands strong and wealthy",
        reply: `*She reads it over your shoulder.* “Wealth.” *She signs it with a blossom.* “Seconded. Rich sects pay better.” *A pause.* “Better guards. Fewer gaps.” *She watches it lift.* “Fewer gaps, fewer people like me get in.” *Dry:* “Except me.” *She seems satisfied with that, and catches the next stray before it can snag.* “Mountain’s yours. Anyone wants it, goes through the roof first.” *A small shrug.* “Roof’s mine.”`,
      },
      {
        label: "To walk my own path without faltering",
        reply: `“Path.” *She studies the characters.* “Good hand. Steady.” *She doesn’t sign it at once. She looks at you instead, a long, measuring look, the way she once looked at a target.* “Don’t falter. Seen it. Attempt one, blade at your throat. Poured tea.” *She adds the blossom.* “Don’t need the wish.” *She lets it go and watches it climb.* “Sending it anyway. Heaven’s slow. Remind it.”`,
      },
      {
        label: "That Hua Qian writes a wish of her own",
        reply: `*She turns her blade once on her fingertip, then puts it away.* *The lantern hangs between you, not yet released.* “...Cheat.” *She takes the brush back and holds it over the paper without writing until a drop of plum ink gathers at the tip.* “Never wrote one. Don’t know how.” *Then she writes, very small, three characters, and covers them with her hand before you can read them.* *She lets the lantern go before she can change her mind.* *Her ears, above the mask, are scarlet.* “Don’t look. Not for reading.” *A pause.* “...Maybe later.”`,
      },
    ],
    close: `*The last strays drift past and the street below begins to empty. She walks you back across the roofs the long way, and at the town gate she drops something into your hand: a small red paper lantern, crumpled at one corner, caught from the eaves.* *A stranger’s wish on one side. On the other, a single plum blossom in her ink.* “Stray.” *A pause.* “Kept.”`,
    keepsake: {
      name: "Hua Qian’s Stray Lantern",
      desc: "A small red paper lantern caught from the eaves above a festival she was never allowed down to: a stranger’s wish on one side, Hua Qian’s plum-blossom mark on the other.",
      icon: "A small crumpled red paper lantern with characters brushed on its side and a single plum blossom painted in dark ink.",
    },
  },
  boudoir: {
    winter: [
      "A black lace wrap-bodice and high-cut briefs, a silver dagger sheath strapped to one bare thigh, a crimson-lined black fur cloak hanging open from her shoulders, sitting on a snowy windowsill at night.",
      "A short crimson lace slip tied with a black ribbon at the waist, thigh-high grey wool stockings, curled on heaped dark furs on a wide bed beside a banked brazier, her mask set aside, snow at the shutters.",
    ],
    spring: [
      "A sheer blush-white gauze robe printed with plum blossom, open over a plum-pink lace dudou and briefs, kneeling at a low table with a teacup of fresh plum sprigs, mask off, rain on the screens.",
      "An ivory lace bralette and briefs under a thin wet silk shift clinging at the waterline, black hair loose and wet, in a steaming cedar tub strewn with plum petals by candlelight.",
    ],
    summer: [
      "A crimson lace breast-band and black lace briefs under a short wrap of sheer black gauze knotted at the hip, bare legs, lying on warm roof tiles under summer stars, arms behind her head.",
      "A short indigo lace camisole and matching briefs, sitting at the end of a moonlit lake jetty with bare feet in the water, fireflies over the reeds, a blue thread tied round her wrist.",
    ],
    autumn: [
      "A wine-red lace chemise cut low at the back, a maple-red shawl around her elbows, silver pins in her loosened bun, kneeling on a window seat beneath a huge orange harvest moon, leaves on the sill.",
      "A black lace bralette and high-cut briefs with a fine silver chain at the hips under his loose grey silk robe hanging open, kneeling among fallen red leaves on a moonlit balcony.",
    ],
  },
  nights: {
    winter: {
      title: "The Longest Night",
      pages: [
        `*Midwinter, the longest night of the year, and Hua Qian has not come to bed.* *She sits in the open window with her knees drawn up, snow blowing in past her onto the floor. A crimson-lined black fur cloak hangs open from her bare shoulders; under it, a black lace wrap-bodice and high-cut briefs, and a silver sheath strapped to one bare thigh, because some things she never takes off.* *She is watching the courtyard. Nothing moves in it but snow.* “Longest night.” *She does not look round.* “Working night.” *A pause.* “Habit.” *Then, quieter:* “Snow’s good. Footprints. Nothing gets in unseen.” *She tilts her head, listening.* “And quiet. No bells. Snow eats them.”`,
        `*You bring her a cup of hot wine. She tastes it first, from habit, then drinks.* “Guild winters.” *She turns the cup in her fingers.* “Long nights for training. Night-eyes.” *Two fingers touch her eyelid.* “Children kept awake. Whole night. Watch the door.” *Her mouth tightens.* “Doze, bell by the ear.” *She mimes it, a sharp flick of the wrist, and you understand at last why she hates bells.* “Learned to sleep a quarter-watch. Eyes half open.” *She sips.* “Never slept a longest night. Not one. Not since six. Guild’s test night.” *She says it like a soldier reporting the weather, and the snow keeps coming in past her.*`,
        `*At last the cold wins. She slides off the sill, kicks the shutters closed with her heel, and lets the cloak fall.* *From the third drawer of your chest, which has somehow become hers, she takes a short crimson lace slip with a black ribbon at the waist and a pair of thigh-high grey wool stockings, and changes into them with her back to you, unhurried, as if she had always undressed in front of you.* “Third drawer. Mine now.” *A glance.* “Noticed?” *You had.* *She climbs onto the bed and burrows into the heaped dark furs beside the banked brazier, but lies on her back with her eyes open and her face turned toward the door.* *The twenty-third knife is under your pillow. Her hand drifts toward it.*`,
        `*She lies there through two turns of the wind, listening.* *The house creaks. The snow ticks against the shutters. Down in the courtyard the night guard changes, and she counts his steps under her breath without meaning to.* “Twelve. Turned. Fourteen.” *She stops, and lets out a breath that isn’t quite a laugh.* “See.” *She turns her face toward you on the pillow.* “Can’t stop. Ears won’t shut.” *Her voice drops to almost nothing.* “Want to. Once. Longest night. Whole thing. Wake up and it’s light, and I missed it.” *The blade turns on her fingertip.* “Never wanted to miss anything. Dangerous. Missing.” *A pause.* “Want to miss this.”`,
      ],
      ask: "“Longest night. Never slept one through. Tell me how.”",
      answers: [
        {
          label: "Promise to keep the watch until dawn",
          reply: `“Your watch.” *She frowns.* “Sovereign. Guard duty.” *But she is already settling, a little.* “Unfair. You need sleep.” *You tell her you don’t need much; you never have.* *She lets the quiet stretch like a garrotte wire, taut and thin, as if she has always half known that.* “...Fourth watch. Wake me. My turn then.” *You agree, and do not intend to.* *She turns onto her side with her back against your chest, your arm across her, and her hand finally leaves the knife.* “Listening for me.” *A breath.* “Strange.” *Another, slower.* “Good strange.”`,
        },
        {
          label: "Offer to wear her out first",
          reply: `*One eyebrow lifts, the one with the scar through it.* “Wear me out.” *She considers this with professional seriousness.* “Tactical.” *She rolls over onto you, furs and all, the crimson ribbon already coming loose under your hand.* “Exhaustion. Good plan. Works on guards.” *Her mouth is at your ear.* “Warning. Long night. Very long.” *A pause.* “Stamina’s good. Trained.” *She sounds almost smug.* “Might be you sleep first.” *She finds out, much later, that she is wrong, and is asleep before she can be annoyed about it.*`,
        },
        {
          label: "Tell her to count your heartbeats instead",
          reply: `“Heartbeats.” *She thinks.* “Yours.” *You tell her: she counts everything anyway. Count something that stays where it is.* *She lays her head on your chest and listens.* “One. Two.” *Very quietly, steady.* “Slow. Always slow.” *The guard’s steps go by below; she doesn’t count them.* “Forty. Forty-one.” *A small stop at that number. Then on.* “Fifty.” *Her voice is thickening.* “Sixty. Sixty...” *She loses her place. She doesn’t start again.* *Her hand on your chest goes slack, and for the first longest night since she was six, Hua Qian sleeps without knowing she has.*`,
        },
      ],
      close: `*The brazier settles. The snow falls on through the longest night, and no bell rings anywhere in Cloudpeak; she has seen to that, and you see to the rest.* *She wakes late, to full daylight on the shutters, and lies very still, staring at the light as if it were an ambush.* “Missed it.” *Then, slowly, the smallest smile you have ever seen.* “All of it.”`,
    },
    spring: {
      title: "Eat Slowly",
      pages: [
        `*She has brought a branch down from the cliff ledge: the young plum tree has flowered, and three sprigs of white blossom stand in a teacup on the low table.* *Hua Qian kneels before them in a sheer blush-white gauze robe printed with plum blossom, open over a plum-pink lace dudou and briefs, her mask off and lying face down beside her bowl.* *Between you on the table is a supper she cooked herself: rice, fish cut with frightening precision, spring greens.* *She lifts a single grain of rice on her chopsticks, looks at it, and eats it.* *Then another.* “Practising.” *Very serious.* “Slow.” *Another grain.* “Hard.”`,
        `*It takes her as long to eat one bowl as it takes you to eat two, and she watches your face the whole time as if you might laugh. You don’t.* “Voice said it.” *She sets the chopsticks down.* “‘Eat slowly, little one.’” *She looks at the blossoms in the teacup.* “Found something. This spring. Tree flowered.” *She touches a petal with one fingertip.* “Smelled it. And heard her.” *Her voice drops.* “Same moment. The voice. The smell.” *A long silence.* “She smelled of plum, {name}.” *She says your name the way she says very few things, carefully, as if it might break.* “Think that’s why I planted it.”`,
        `*Afterwards she runs a bath. The cedar tub steams in the corner, and she strews it with blossom from the branch until petals float thick on the water.* *She sheds the gauze and the plum-pink lace, changes into an ivory lace bralette and briefs, pulls a thin ivory silk shift over them for no reason you can see, and steps in wearing it, so the wet silk clings at the waterline; her black hair falls loose and darkens to ink.* “Guild baths cold.” *She sinks to her shoulders.* “Count to thirty. Out.” *She leans her head back on the rim.* “Practising this too.” *She closes her eyes.* “Slow.” *She points, without opening them, at the stool beside the tub.* “Sit. Count for me. Don’t stop at thirty.”`,
        `*You sit and count. She stops you at four hundred with a hand flicked out of the water.* “Enough. Good.” *She opens her eyes and watches the petals turn on the surface.* “Pavilion bought me. Six.” *Flat.* “Someone sold.” *She lifts a petal on one finger.* “Stock books. Brokers’ names. Some burned. Not all.” *She studies the petal.* “Xie Wuyou could find them. A month. Less.” *The petal slides off.* “Could find who sold.” *She draws her knees up in the water, and the wet silk goes clear over them.* “If it was her.” *She does not finish.* “Afraid.” *One word, very small.* “Never said that one either.”`,
      ],
      ask: "“Could find who sold me. Maybe her. Should I look?”",
      answers: [
        {
          label: "Look, and you’ll stand beside her",
          reply: `*She watches your face the way she reads a target for the lie.* *There isn’t one.* “Whatever I find.” *She repeats it.* “Even if.” *You nod. Even if.* *She lets out a long breath and sinks until the water touches her chin.* “Then I look.” *A pause.* “Not this spring. Next.” *She reaches out of the tub, wet, and catches your sleeve.* “You come. Stand there. Don’t talk.” *Her grip tightens.* “If it was her, I’ll want to hear the voice. If it wasn’t...” *Her eyes go cold, briefly, beautifully.* “I’ll want the broker.”`,
        },
        {
          label: "If she was stolen, someone answers for it",
          reply: `*Her eyes ignite.* “Stolen.” *She hadn’t let herself think it.* “Not sold. Stolen.” *She sits up in the water, petals sliding off her shoulders.* “Brokers took children. Villages. Fevers. Floods.” *She is working it like a contract now, fast and cold.* “Then someone owes.” *You tell her that if it is so, they will answer, and you will be there when they do.* *She lets the silence be as long as it needs; assassins are patient.* “Together.” *Then, with a terrible, tender satisfaction:* “Blade’s mine, though.” *She holds out a wet hand to shake on it.* “Deal.”`,
        },
        {
          label: "Tell her the voice already told enough",
          reply: `*She frowns.* “Enough?” *You tell her: whoever says “eat slowly, little one” to a child wants that child to live, and grow, and taste things. That is not a woman who sold her lightly, if she sold her at all.* *Hua Qian stops moving in the water, and the petals stop with her.* “Wanted me to live.” *She turns it over.* “Didn’t think of that.” *She picks a petal off her shoulder and eats it, slowly, which makes you laugh.* “Bitter.” *She swallows it anyway.* “Keep the voice. Don’t need the name.” *A pause.* “This spring.”`,
        },
      ],
      close: `*The bath goes cool and she doesn’t notice. At last you lift her out, petals stuck to her skin, and she lets you, which is its own small miracle.* *Later, in the dark, she says one thing more, against your throat:* “Slow.” *And means it.* *At dawn the teacup of blossom is by the pillow, and she is asleep with her face beside it, breathing plum.*`,
    },
    summer: {
      title: "A Whole Summer",
      pages: [
        `*Summer heat sits on the mountain like a lid, and the roof tiles are still warm at midnight.* *Hua Qian lies on them on her back with her arms behind her head, in a crimson lace breast-band and black lace briefs under a short wrap of sheer black gauze knotted at the hip, her mask pushed up into her hair.* *Her bare feet keep moving, toes flexing, as if they want to run somewhere.* “Can’t lie still.” *She glares at the stars.* “Hot. Restless.” *She counts on her fingers.* “Today. Oiled every blade. Twice. Sharpened the cook’s cleavers. He cried.” *Another finger.* “Followed Lu Chen four hours. He didn’t notice.” *A pause.* “Bored.”`,
        `*She rolls onto her side to face you, the warm tiles under her cheek.* “First summer. No contract.” *She frowns, as if the words are in a script she reads badly.* “Guild summers. Rope lines over the river. Every night. Targets every month.” *She looks at her empty hands.* “Now nothing.” *Below, the cicadas shrill in the pines, and she winces.* “Noisy.” *Then, very low:* “Don’t know what to do with a day.” *She says it as if confessing a crime.* “Nobody to follow. Nobody to kill.” *One cicada stops; another starts.* “Everyone else knows. What people do. Summers.” *Her jaw sets.* “I don’t.”`,
        `*She sits up abruptly.* “Too hot.” *She drops off the edge of the roof without a sound, and you follow her down through the dark to the lake, where an old wooden jetty runs out over black water.* *Somewhere on the way she has shed the gauze and the crimson band and pulled on a short indigo lace camisole and briefs, the blue so deep it is nearly black in the moonlight.* *She walks to the end of the jetty and sits, bare feet in the water, and lets out a breath as the cold takes them.* “Better.” *She holds up her wrist. A blue thread is tied round it.* “Blue.” *A pause.* “Fell in a dye vat. Age eight.”`,
        `*She kicks the water slowly, watching the ripples break the moon.* “Blue for a month.” *Flat.* “Nobody laughed.” *A longer pause.* “Twice.” *She says it the way she always says it, and you realise that tonight, for the first time, she is almost smiling at it.* “Could’ve laughed. Was funny. Blue child. On a roof.” *She looks down at her blue lace, her blue thread.* “Didn’t know how. Then.” *She turns to you, moonlight on the scar through her eyebrow.* “Learning things. Laughing. Eating slow. Sleeping.” *In the shadow her fingers count something on her knee, the way she counts attempts.* “Still don’t know summers.” *She waits, as if for orders.*`,
      ],
      ask: "“Whole summer. Nobody to kill. What do people do?”",
      answers: [
        {
          label: "Nothing, slowly, together",
          reply: `“Nothing.” *She looks deeply suspicious.* “Nothing’s not a thing.” *You show her. You lie back on the jetty boards, still warm from the day, and do nothing at all, and after a while, grudgingly, she lies back beside you.* *She lasts eleven breaths before her foot starts moving. You put your hand on her ankle. It stops.* “...Hard.” *A long time later:* “Water’s loud. Nice loud.” *Later still, her head on your shoulder:* “Stars move. Didn’t know. Never watched long enough.” *She doesn’t speak again, and when you look, she is watching them, perfectly still.*`,
        },
        {
          label: "Attempts. A new one every night",
          reply: `*Something lights behind her eyes.* “Attempts.” *She sits up.* “Thought you’d say rest.” *She counts on her fingers again, and this time she is planning.* “Summer. Ninety nights. Ninety attempts.” *She leans in, and you feel the cold of the lake on her foot as she hooks it round your calf.* “Attempt one hundred and four.” *She tips you sideways off the jetty into the lake and dives in after you, and surfaces laughing, rusty and real, water streaming from her hair.* “Witnessed.” *She swims closer.* “Hundred and five. Now.”`,
        },
        {
          label: "Learn a thing that makes, not ends",
          reply: `“Makes.” *She frowns at her hands.* “Hands don’t make. Hands end.” *You remind her of the plum tree on the cliff, the blade-wrap holding it up against the wind.* *She stays where she is, a shadow with an opinion.* “Tree.” *She looks at her fingers differently.* “Planted that. Made blossoms.” *She thinks.* “Plums come after.” *Another pause.* “Summer.” *She nods slowly, decided.* “Plums. Then...” *She hesitates over the word as if it might be poisoned.* “Jam.” *She glares at you.* “Don’t laugh.” *You don’t. She is going to make jam, and it will be the best on the mountain.*`,
        },
      ],
      close: `*She stays on the jetty until the moon is down, feet in the water, the blue lace drying on her in the warm dark.* *Somewhere near the end of the night she says, to nobody, “Summer,” as if trying out the word.* *At dawn there is a basket on your desk with six hard green plums in it, and a note in her perfect calligraphy: ‘Not ripe. Waiting. Slowly.’*`,
    },
    autumn: {
      title: "Harvest Moon",
      pages: [
        `*The harvest moon rises huge and orange over the ridge, and Hua Qian is awake before it clears the trees.* *She kneels on the window seat in a wine-red lace chemise cut low at the back, a maple-red shawl around her elbows, her bun half loosened, two silver pins still in it. Red maple leaves have blown in onto the sill around her knees.* *As you watch, she turns her left wrist up to the moonlight, presses two fingers to the veins there, and holds them, counting.* *She sees you see.* “Habit.” *She doesn’t let go.* “Full moon. Poison used to wake.” *A pause.* “Gone. Burned the contract. Know it’s gone.” *She keeps counting anyway.*`,
        `*When she is satisfied she lets go of her wrist and looks out at the moon.* “Third moon.” *Flat.* “Night you died.” *She picks up a maple leaf from the sill and turns it by the stem.* “Not you. The part.” *Her mouth tightens.* “Your line. Shoulder to sky. My knife. You held still.” *The leaf goes round.* “Clerk read his file in the courtyard. Wrote ‘fulfilled’. Hand shook. Bell rang. Once. For you.” *She shuts her eyes.* “Poison drained. Felt it go. Cold, then nothing.” *She opens them.* “Burned the guild hall. Walked back. Thirty li. Knew you were alive.” *She turns the leaf the other way by its stem.* “Walked faster anyway.”`,
        `*She stands abruptly, lets the shawl and the wine-red lace slide to the floor, and steps out of them.* *From the chair she takes a loose grey silk robe, yours, and shrugs it on open over a black lace bralette and high-cut briefs, a fine silver chain looped at her hips.* *She goes out onto the balcony, where the maples have been dropping their leaves all week, and kneels among them in the moonlight.* *You follow. She doesn’t look round, but she reaches back, takes your hand and pulls you down beside her.* “Autumn.” *She picks up a leaf.* “Things die. Everywhere.” *She lets it fall.* “Pretty, though. Dying.”`,
        `*She watches you the way she watches a sleeping target, without blinking, turning leaves over one by one as if checking them for wounds.* “Planted a tree. Something that stays.” *She glances at you.* “Then you.” *Her hand is still in yours; she tightens it.* “Things that stay. Never had any.” *She looks down at your joined hands.* “One night dead. On a clerk’s paper. Fine. Clever. Worked.” *Her voice drops to almost nothing.* “Held the knife on your line. Thought: one day. Real.” *She does not look up.* “Don’t want to carry that one.” *A long silence.* “Can’t kill that. Can’t cut it. Tried to think how.” *Very flat, very small:* “Nothing to cut.”`,
      ],
      ask: "“Died once. For me. Pretend. Don’t do it real. Promise.”",
      answers: [
        {
          label: "Promise her anyway",
          reply: `*You promise.* *She studies you as if you were a lock she has already picked, the way she looks at a lie.* “Can’t promise that.” *Flat.* “Nobody can.” *You promise again anyway.* *She almost laughs.* “Liar.” *She leans her forehead against your shoulder.* “...Keep lying.” *Her hand slides inside the open grey robe, over your heart, and stays there, two fingers pressed to the pulse the way she pressed her own wrist.* “Counting.” *A pause.* “Every full moon. Yours now. Not mine.” *She settles in against you.* “Fair trade.”`,
        },
        {
          label: "Heaven tried once; it will have to try harder",
          reply: `“Tried.” *Her head comes up.* “Heaven.” *You remind her: Cardinal Yin paid her to kill you before you were anyone, and it failed. Everything Heaven has sent since has failed. It will have to try much harder.* *Something hot and pleased moves under the ice in her eyes.* “Then I guard the sky.” *She says it like an oath.* “Anything comes down. Goes through me.” *She picks up a leaf and slices it in half with one fingernail, cleanly.* “Practised.” *She tucks herself against your side.* “Long autumn. Long watch. Good.”`,
        },
        {
          label: "Tell her honestly: you always come back",
          reply: `*You don’t promise. You tell her the truth: no one can promise that, and you won’t lie to her. But you have come back from worse than a cut line, and if it happens again, you will come back again.* *She stares at you.* “Worse.” *She waits for more. You don’t give it.* *She doesn’t ask; she never asks for what she can wait for.* “Came back.” *She considers it, then nods once, a contract accepted.* “Then I wait.” *Her fingers close on yours.* “Good at waiting. Rooftops. Years.” *A pause.* “Come back faster.”`,
        },
      ],
      close: `*She stays out on the balcony with you until the harvest moon has climbed small and white, the leaves have stopped falling, and her fingers have stopped counting your pulse.* *Then she draws you inside and does not let go of you once.* *At dawn there is a red maple leaf on your pillow, pressed flat, and beneath it, in plum-blossom ink and her perfect hand, one word: ‘Stay.’*`,
    },
  },
};
