import type { SeasonWriting } from "./types";

/** Shen Yi’s seasons. */
export const SEASONS_SHENYI: SeasonWriting = {
  id: "shenyi",
  turn: {
    winter: `*Snow lies on the arena, untouched but for one set of footprints: a single sword form, perfectly executed, forty times.* “Sovereign. The first snow.” *She bows, flawless, her cheeks red with cold.* “The Pavilion found this one on its steps in the first snow, and counted it her birthday.” *A pause.* “She has decided snow is a good omen. It is against the rites to decide that. She decided anyway.”`,
    spring: `“The cranes have come back to the cloud-sea, Sovereign.” *She points, very straight, at a line of white wings.* “In spring they dance for each other on the terraces. The Pavilion forbade us to watch.” *Her red wrist ribbon flutters.* “This one watched every year through a crack in the shutters. She regrets nothing. They are very bad dancers. It is wonderful.”`,
    summer: `*She arrives at the arena in full white robes, all nine layers, in this heat, and stands perfectly composed while sweat runs down her temple.* “The Pavilion’s rule is nine layers in every season.” *A pause.* “This one has been reconsidering the rule.” *She removes one layer, folds it with immaculate care, and looks at you as if she has drawn a sword.* “Item twenty. Done. Do not comment.”`,
    autumn: `“The ginkgos on the cloud-steps have turned gold, Sovereign.” *She holds out a leaf on her palm, as formally as a warrant.* “The Pavilion swept them away every dawn. Disorder, they said.” *Her mouth twitches.* “This one has asked the disciples not to sweep ours. They looked at her as if she had grown a second head. Walk in them with me? They make a very satisfying noise.”`,
  },
  outfits: {
    winter2:
      "A white quilted sword-robe lined in silver-blue, her floating ribbons tucked into the sash, gloved, sword drawn, practising forms in fresh snow on the Sword Pavilion’s steps.",
    spring:
      "A pale blue spring outing dress embroidered with apricot blossom, her red ribbon at the wrist, walking a crowded lower-realm market fair with a paper crane in hand.",
    spring2:
      "A hooded white oiled-silk rain cape over her robes, ribbons streaming wet, standing at the balustrade of the cloud terrace in spring rain as cranes dance below.",
    summer2:
      "A short-sleeved white and sky-blue linen training robe, hair tied high, sleeves bound, barefoot on a rock beside a waterfall pool on a bright morning, sword across her knees.",
    autumn:
      "A layered silver-grey robe with indigo trim and long floating ribbons, walking through drifts of gold ginkgo leaves on white stone steps above the cloud-sea.",
    autumn2:
      "A formal deep-blue court gown stitched with silver stars and a silver crane hairpin, for the autumn moon in Empress Hua Qing’s cloud palace, a moon-cake in her hand.",
  },
  festival: {
    title: "A Crane for the Cloud-Sea",
    painting:
      "Night on the white stone steps below the Sword Pavilion of Nine Heavens, above a moonlit cloud-sea: Shen Yi in white with floating ribbons and a red wrist ribbon releases a glowing paper crane lantern beside the Sovereign.",
    pages: [
      `*The Sword Pavilion of Nine Heavens stands at the very edge of the Upper Citadel, and below its gates a flight of white stone steps runs down into nothing: the cloud-sea, silver under the festival moon.* *Shen Yi stops on the lowest step, where the stone is worn smooth.* “This one was found here.” *She says it the way she would state a rank.* “Wrapped in a grey shawl, in the first snow. No name, no letter. The register says only: found, lowest step.” *Above you, faint and orderly, the Pavilion’s nine white lanterns rise from the gate in perfect silence, one for each Heaven.* “Disciples are forbidden lanterns of their own. Nine is correct. Ten would be vanity.” *Her red wrist ribbon stirs in the wind off the clouds.* “This one has been vain for some time now.”`,
      `*She kneels on the step and takes from her sleeve a square of white paper, creased many times and smoothed flat.* “Every festival from the age of six, this one folded a crane in secret and dropped it from this step at midnight. No flame. Flame would have been seen.” *Her fingers fold as she speaks, swift and exact, a sword-hand learning a gentler form.* “I wished, every year, that whoever left me would see it fall and know I had not died in the snow.” *She sets the finished crane on her palm.* “At nineteen I stopped. I had carried out my first sentence by then. I did not think I was allowed to wish for anything.” *She smooths one creased wing flat with her thumbnail, and then the other.* “This one would like to light it. Properly. Tonight.”`,
      `*You hold the wick while she fits it into the crane’s hollow back; her hands are perfectly steady and her ears are scarlet.* *When the flame takes, the little crane glows from within, white paper turned gold, and its shadow spreads its wings across the step.* *Along the Pavilion wall above, a shutter creaks open, then another. Young disciples, faces pressed to the cracks, exactly as she once was.* *Shen Yi sees them. She does not order them back.* *She lifts the crane in both hands, as formally as a sword offered in a duel, and raises her voice on Pavilion ground for the first time in her life.* “By no rite at all,” *she says clearly,* “this one releases a lantern.” *Behind the shutters, a small voice gasps.*`,
    ],
    ask: `“The cranes of the Pavilion carry one wish each, Sovereign. By no rite at all, this one asks: what is yours?”`,
    wishes: [
      {
        label: "That Cloudpeak’s disciples never need forbidding",
        reply: `*She looks up at the cracked shutters and the faces behind them.* “Never need forbidding.” *She weighs it like a verdict.* “The Pavilion forbade because it feared what we would become unwatched. Cloudpeak watches its disciples become things, and is pleased.” *A short, astonished breath.* “It is a better sect. This one has thought so for some time and never said it on these steps.” *Your crane rises. Behind the shutters someone small begins to clap, and is hushed, and claps again anyway.*`,
      },
      {
        label: "That my Dao answers to no one’s script",
        reply: `*She considers it with the gravity of a duel.* “To no one’s script. Not Heaven’s. Not the Tribunal’s.” *A pause.* “Not this one’s either, Sovereign? This one has a great many opinions on how you should conduct yourself.” *Her mouth twitches.* “Very well. Your Dao is yours. This one will only stand beside it and object.” *The crane catches an updraught and climbs, straight and steady, higher than the Pavilion’s nine.* “…It went higher than theirs. That is not a sign. This one is noting it anyway.”`,
      },
      {
        label: "That she never again asks leave to be happy",
        reply: `*Her composure goes entirely. She stares at you, scarlet from collar to hairline, and the crane trembles in her hands.* “That is,” *she begins,* “that is not a wish. That is an instruction.” *She looks at the lantern. She looks at the shutters. She looks at you.* “…This one accepts it.” *She lets the crane go without any form at all, simply opening her hands, and it rises gold over the cloud-sea.* “No leave. No rite. It is very frightening.” *Barely audible:* “Thank you.”`,
      },
    ],
    close: `*When her crane is a speck among the stars, she unties one of the white ribbons from her sleeve and ties it in a bow around a second paper crane, small and unlit.* “For you. Item nineteen on the list is ‘a lantern’. This one has ticked it.” *She presses it into your hands, bows exactly, and does not let go of your sleeve all the way up the steps.*`,
    keepsake: {
      name: "Shen Yi’s Foundling-Step Crane",
      desc: "A small crane folded from white paper on the lowest step of the Sword Pavilion, tied with one of her own white ribbons. The creases are perfect. The bow is crooked; she tied it herself.",
      icon: "A small white paper crane lantern tied with a white silk ribbon bow, a faint gold glow, resting on a white stone step.",
    },
  },
  boudoir: {
    winter: [
      "Shen Yi in an ivory lace bodysuit wound loosely with her white ceremonial ribbons, a red ribbon at her wrist, a white fox stole slipping from her shoulders, kneeling on a white fur throw by a round snow-lit window.",
      "Shen Yi in a dove-grey lace balconette and briefs under a sheer silver-blue nightrobe trimmed with white fur and hanging open, warming her hands at a brazier, her sword racked behind her, snow at the window.",
    ],
    spring: [
      "Shen Yi in a rain-soaked pale blue lace chemise with ribbon-thin straps, a damp sheer silk shawl at her elbows, wet hair down her back, at the cloud-terrace balustrade at dusk as cranes dance on the cloud-sea.",
      "Shen Yi in a white lace bralette and briefs, a sheer gauze robe sprigged with apricot blossom slipping from her shoulders, red ribbon at her wrist, kneeling on blossom-strewn silk bedding beside a long handwritten list.",
    ],
    summer: [
      "Shen Yi thigh-deep in a moonlit pool under a waterfall, a soaked white gauze shift gone sheer over a pale gold lace bralette and briefs, her hair loose and streaming, fireflies over the water.",
      "Shen Yi in a silver-blue lace dudou tied with red cords and high-cut lace briefs, bare legs, a paper fan in hand, sitting barefoot on a warm bamboo veranda at night among drifting fireflies.",
    ],
    autumn: [
      "Shen Yi in a deep indigo silk robe slipped to her elbows over a red lace bralette and briefs, standing barefoot in gold ginkgo leaves in a private courtyard under the full autumn moon.",
      "Shen Yi in a sheer midnight-blue lace chemise embroidered with tiny silver stars, a maple-red shawl at her elbows, leaning on a balcony rail above a moonlit cloud-sea, osmanthus wine in hand.",
    ],
  },
  nights: {
    winter: {
      title: "The Lowest Step",
      pages: [
        `*The first snow, and at the Pavilion a bell would ring at dawn and a steward would enter one more year beside a foundling’s name in the register, and nothing else.* *Tonight Shen Yi has bolted your door with great deliberation and sits on a white fur throw beneath the round window wearing her ceremonial ribbons over a bodysuit of ivory lace: the long white silk wound loosely around her, across her breasts, about her waist and hips, the ends trailing on the fur, the red ribbon alone at her wrist.* *She is very straight-backed. She is scarlet to the collarbone.* “This one is aware of how this looks.” *A pause.* “It is item thirty-three. ‘A gift, wrapped.’ The Pavilion forbade presents. This one was unclear on the correct procedure, and has improvised.”`,
        `*You ask what the occasion is. She looks at the snow drifting past the round window.* “The Pavilion counted my birthday from the first snow. Not the day I was born; nobody knows that. The day I was found.” *Her fingers smooth a ribbon at her hip.* “Every year the bell rang and the steward wrote another winter beside my name, and the elders said a saintess has no need to mark the passing of a body.” *A small, exact breath.* “I used to go down to the lowest step at night and sit where I was left, and wonder if anyone but the register remembered the date.” *She looks back at you, and her chin lifts.* “This one would like someone to remember it. She has decided you will do.”`,
        `*Later the ribbons lie unwound across the fur like a long white road. She has put on a nightrobe of silver-blue silk trimmed with white fur, so sheer the brazier glows through it, open over a balconette and briefs of dove-grey lace and nothing more, and kneels at the coals warming her hands, her sword on its rack behind her.* “The ribbons were impractical,” *she says, with dignity.* “This one has noted it for next year.” *She turns her hands over in the warmth.* “There is something I have never told anyone. Not Su Qingxue. Not the Empress.” *She keeps her eyes on the coals.* “The farmer was found on a step too. His village told me, after. A temple step, in the snow. A foundling.” *Her voice holds.* “When I read that, I put the record down and could not pick it up again for a day.”`,
        `“Two children left on steps in the snow.” *She says it very evenly.* “One was taken in by the Pavilion and given a sword. One was taken in by a farmer and given a field. And Heaven marked one of them black, and sent the other to carry out the mark.” *The brazier crackles.* “Every first snow since I learned it, I think: it could have been the other way. If the Pavilion had stood above his step, and the temple above mine.” *She turns at last, kneeling very straight in the sheer silk, her eyes wet and her face composed.* “I do not know how to keep a birthday, Sovereign, when somebody else’s was given away so that mine could be counted.”`,
      ],
      ask: `“So this one must ask, and you must answer truly, by no rite at all: is it permitted to be glad I was found, when he was found as well, and it did him no good?”`,
      answers: [
        {
          label: "Tell her Li Dahe would want her glad",
          reply: `*She flinches at the name, and then does not.* “You cannot know that.” *A long pause.* “His widow said he laughed at everything. Even the tax collectors. She said he would give a stranger his last bowl.” *She looks into the coals.* “A man like that would not want a foundling to spend her birthdays on a cold step for his sake.” *Her voice cracks very slightly, and she lets it.* “That is an argument from character. It is not proof. The Pavilion would reject it.” *She leans into your shoulder.* “This one accepts it. Provisionally. You may wish me a happy birthday now.”`,
        },
        {
          label: "Say you’ll be glad for her, loudly",
          reply: `*She stares at you.* “On this one’s behalf.” *You are glad, you tell her, that someone found a girl on a step in the snow, and gladder still that she walked up your mountain with a warrant, and you intend to be glad about it every first snow, loudly, whether she permits it or not.* *Her face goes through several expressions and settles, helplessly, on a smile.* “That is not how gladness works. One cannot be glad on another’s behalf.” *She draws the silver-blue silk closed, and then, deliberately, lets it fall open again.* “…Be very glad, then. I will catch up.”`,
        },
        {
          label: "Suggest she keep the day for both of them",
          reply: `*She folds her hands formally and considers the matter. The snow goes on falling past the round window.* “For both.” *She tests the idea like a new form.* “A birthday for a foundling and a birthday for a farmer. The same snow.” *Her hands loosen on her knees.* “The rites have no form for that either.” *A small, steadying breath.* “Then this one will write one. A bowl of rice on the lowest step, for him. A bowl of noodles here, for me, which the Pavilion forbade as frivolous.” *She glances at you, a little shy.* “You will eat the noodles with me. That part of the rite is not negotiable.”`,
        },
      ],
      close: `*She tells you, gravely, that a birthday gift must be unwrapped by its recipient, and since there is some doubt as to who the recipient is tonight, you had both better proceed with care.* *The brazier burns low. The ribbons are not needed again.* *At dawn she wakes, looks out at the snow, and says to no register at all, “Another winter,” and smiles at the sound of it.*`,
    },
    spring: {
      title: "The Cranes Dance",
      pages: [
        `*Spring rain on the cloud terrace, and Shen Yi has been out in it for an hour.* *You find her at the balustrade where she first kissed you, in a chemise of pale blue lace with straps no wider than ribbon and a silk shawl at her elbows, soaked through, her hair a wet black rope down her back. Out on the cloud-sea the cranes are dancing: tall white birds bowing to each other, leaping, flinging their wings wide, ridiculous and solemn.* “Do not say anything,” *she says without turning.* “This one is observing.” *A crane stumbles on landing. She makes a small, delighted sound and covers her mouth.* “They are so bad at it, Sovereign. Every spring. They never improve. And they never stop.”`,
        `*You stand beside her at the wet rail.* *She waits until the last crane has settled on the far pine before she speaks.* “The Pavilion taught us forty-nine sword forms and not one dance. Dance was a form without purpose. A body moving for its own sake.” *Rain runs from her chin.* “When I was small I watched through the shutters and copied the cranes in my cell, very quietly, so the floor would not creak. Bow, leap, wings.” *She lifts her arms an inch, and lowers them again at once.* “The novice mistress caught me once. I said it was a footwork drill.” *A breath.* “It was not a footwork drill. I have told that lie for nineteen years, and you are the first person this one has corrected it for.”`,
        `*Inside, she peels off the wet lace behind a screen and comes out in white lace, a bralette and a pair of lace briefs, a gauze robe sprigged with apricot blossom slipping from her shoulders, the red ribbon at her wrist and her damp hair loose.* *She kneels on the silk bedding, where apricot blossom has blown in through the open window, and unfolds the list: forty-one items in her flawless hand, a good many of the boxes ticked now.* *She runs a finger down it to one near the bottom.* “Item thirty-eight. ‘To dance.’” *She does not look at you.* “This one has drafted the rite four times. Every draft comes out as a footwork drill. She cannot seem to write it any other way.”`,
        `*She sets the list down among the blossom.* “I am a very good swordswoman, Sovereign. When I move, I know what every step is for: where the blade goes, where the enemy stands, how the weight falls.” *She looks at her hands.* “To move for nothing. For no one to see, or for only one person, and not to win. I do not know how.” *She lifts her chin, and her face is very brave and very red.* “Cranes are poor dancers and are not ashamed. I should like to be poor at something in front of you, and not be ashamed. It is the most frightening item on the list.” *A pause.* “Item two is less frightening.” *Another pause.* “No. Item two is far more frightening.”`,
      ],
      ask: `“Will you dance with this one? Not well. There is no form. If she treads on you, you must not tell the arena, and you must not let go.”`,
      answers: [
        {
          label: "Take her hand and let her lead",
          reply: `*She stares at your offered hand as if it were a sword she does not know how to hold.* *Then she takes it, and stands, and does the only thing she knows: she bows, exactly, like the opening of a duel.* *You bow back.* *She leads you in a slow, stiff circle on the silk, counting under her breath, and treads on your foot at the fourth step and stops dead.* “…This one did not count that.” *She tries again. Somewhere around the tenth step she stops counting. Somewhere around the twentieth she starts, astonishingly, to laugh.* “It has no purpose,” *she says, breathless.* “None at all. It is wonderful.”`,
        },
        {
          label: "Offer to show her what cranes do after",
          reply: `*Her eyes go wide.* “After.” *She knows perfectly well what cranes do after dancing; she watched through the shutters for nineteen springs.* *She looks at the list. She looks at you.* “That is item two,” *she says faintly.* “Item two is not suitable to be read aloud in an arena.” *She folds the list very carefully and slides it beneath the pillow.* “We are not in an arena.” *She rises on her knees, white lace and blossom and burning cheeks, and gives you a crane’s solemn bow.* “By no rite at all. Dance first. This one insists on the order of proceedings.”`,
        },
        {
          label: "Tell her the sword forms were dances all along",
          reply: `*She frowns, ready to object.* *Then she stops, and looks down at her own feet, and you can see her walking through the forty-nine forms in her mind.* “The third form,” *she says slowly.* “The one that hesitates. It turns on the left foot, like a crane before it leaps.” *Her fingers twitch.* “The Pavilion stole it from the cranes and called it a drill.” *She laughs, short and astonished.* “Then this one has been dancing for twenty years and confessing it as swordwork.” *She stands, takes your hands, and turns on her left foot.* “Very well. The third form. Without the sword.”`,
        },
      ],
      close: `*The rain comes back near midnight, drumming on the terrace, and neither of you hears it.* *The list lies under the pillow with one more box ticked, and another, she informs you later, ticked in part.* *At dawn the cranes are dancing again on the cloud-sea, very badly, and Shen Yi watches them from your bed with her chin on her folded arms and does not hide her face at all.*`,
    },
    summer: {
      title: "Wheat to the Shoulder",
      pages: [
        `*Midsummer, and the heat has not broken even at midnight.* *Shen Yi has brought you to a pool high on the mountain where a waterfall comes down out of the dark, and she stands in it to her thighs in a shift of white gauze that the spray has soaked utterly, gone so clear in the moonlight that it hides nothing of the pale gold lace beneath, her hair plastered down her back.* *She is not looking at you. She is looking at the water with deep suspicion.* “The Pavilion taught us to bathe in nine layers, behind a screen, in silence.” *She lowers herself inch by inch until the water reaches her waist, and gasps.* “Item twenty-two. ‘To swim.’” *She has not let go of the rock.* “This one does not, strictly, know how.”`,
        `*You teach her. It takes most of an hour, and she is very bad at it, and very grim, and then suddenly, between one stroke and the next, she is not bad at all.* *She floats on her back in the middle of the pool with her arms out and the gauze drifting around her like the cloud-sea, staring up at the summer stars.* “It is the harvest month in the lower realms,” *she says to the sky.* “Wheat to the shoulder. I remember the smell of it. His field was ready to cut.” *The water laps at her ears.* “I came at harvest. The warrant said a demon hides best among the ripest crops.” *She closes her eyes.* “Every summer the heat smells of wheat, and I cannot swim, and I cannot sleep.”`,
        `*Later, on the veranda of the little pavilion above the pool, she has dried her hair and put on a short dudou of silver-blue lace tied at her neck and back with red cords, and high-cut briefs of the same lace, and nothing else; her legs are bare to the hip and her feet are drawn up on the warm bamboo.* *Fireflies drift over the water below.* *She watches them for a while.* “I went back to his village this spring. Alone. I did not tell you.” *She is very straight, even sitting.* “His widow fed me. She still does not know who I am. She thinks I am the woman who rebuilt the field.” *Her hands are folded in her lap.* “The wheat came up very well, Sovereign. She showed me. She was so proud.”`,
        `“I stood in it to my shoulders.” *Her voice is low.* “The whole field gold, and the wind in it, and the larks. And for one moment I was happy. Only happy. The heat on my face, the smell, the sky.” *She looks down at her hands.* “Then I remembered where I was standing, and whose field it was, and what I had done in it the last time the wheat was that high.” *A firefly lands on her knee and she does not move.* “I left before supper. I told her I had duties.” *She looks at you, and for once her composure is entirely gone.* “I had no duties. I could not bear to be happy there.”`,
      ],
      ask: `“You see a great deal, Sovereign. Tell this one truly: may a judge be happy in the field where she was wrong? Or must she always leave before supper?”`,
      answers: [
        {
          label: "Tell her to stay for supper next time",
          reply: `*She breathes out as if struck.* “Stay.” *She turns the word over.* “And eat at his table. With his widow. Knowing what she does not.” *The firefly lifts from her knee.* “That is either the kindest thing this one could do, or the most cowardly.” *She lets the silence run the length of a bow.* “She was so proud of the wheat. She wanted someone to eat the bread.” *She leans against you on the warm bamboo, her cheek on your shoulder.* “Next summer, then. You will come. You will sit beside me so that I cannot leave, and you will praise the bread very loudly.”`,
        },
        {
          label: "Point out she was happy tonight, in the water",
          reply: `*She opens her mouth to object, and closes it.* “…I was.” *She sounds faintly scandalised.* “In the water. Floating. With you watching me in a shift the Pavilion would have burned.” *Her eyes narrow.* “You are arguing that this one has already broken the rule she is asking about.” *She unfolds herself from the bamboo, deliberately, bare legs and silver-blue lace, and reaches for the red cord at her neck.* “That is a very good argument. It is also unfair.” *She pulls it.* “This one intends to break the rule again. At once. To be thorough.”`,
        },
        {
          label: "Tell her the field needs her joy, not her grief",
          reply: `*She frowns, the judge again for a moment, weighing it.* “You mean grief takes nothing from the field. It only takes me away from it.” *She looks out at the fireflies over the dark water.* “His widow did not want a mourner. She wanted someone to see the wheat.” *A long breath.* “The Pavilion taught that a sentence must be served. It never said a sentence could be served by staying, and being glad, and working the field.” *Her hand finds yours on the bamboo.* “This one will bring in the harvest with her. With her own hands. And she will try very hard not to leave before supper.”`,
        },
      ],
      close: `*The fireflies drift up from the pool and in among the eaves, and she watches them with her head on your shoulder until she falls asleep there, in the heat, without a single rite.* *You carry her in.* *At dawn she wakes in the cool and announces, with perfect gravity, that item twenty-two has been ticked, and that she would like to tick it again tomorrow, at noon.*`,
    },
    autumn: {
      title: "Item Forty-Two",
      pages: [
        `*The ginkgos in the little courtyard behind your pavilion have turned the colour of old gold, and the disciples, on her strict instructions, have not swept a single leaf.* *Shen Yi stands in the middle of them under the full autumn moon in a robe of deep indigo silk, let slip from both shoulders to her elbows over a bralette and briefs of red lace; her white ribbons drift loose in her hair and the red one is at her wrist.* *She shuffles her bare feet through the leaves, very deliberately, making them hiss and crackle.* “Disorder,” *she says, with tremendous satisfaction.* “The Pavilion swept these every dawn. This one swept them for eleven years. She has always wanted to know what they sound like.”`,
        `*She sits down among the leaves and pats them, and you sit beside her, and she leans against you, the silk slipping further.* “Do you know what autumn was, at the Pavilion?” *She picks up a leaf.* “Reckoning. The end of the year’s record. Every disciple stood before the elders and recited her faults, and they were entered, and she bowed.” *She turns the leaf by its stem.* “At sixteen I recited forty-one. I had saved them all year so the list would be complete.” *A dry breath.* “The elders were very proud. The purest disciple in a century, because she confessed the most.” *She lays the leaf on your knee.* “The list in my sleeve began as those forty-one. I copied them the night I came to Cloudpeak, and turned every fault into a box.”`,
        `*The night turns cold, and she takes you up to the balcony that hangs over the cloud-sea, changes behind the shutter, and comes out in a chemise of sheer midnight-blue lace embroidered with tiny silver stars, a maple-red shawl at her elbows, so fine the moon passes straight through it.* *She leans on the rail with a cup of osmanthus wine, which the Pavilion forbade, and unfolds the list on the rail beside her.* *Every box is ticked. Every one.* *She runs a fingertip down the column of ticks as though counting sentences served.* “I finished it three days ago.” *She says it as though confessing a fault.* “Item forty-one. And then I sat with it in my lap and felt as if someone had taken away my sword.”`,
        `*She turns the cup in her hands.* “All my life, Sovereign, there has been a list. The Pavilion’s rites, then the Tribunal’s verdicts, then the forty-one things they forbade. Something to obey, and then something to break.” *The moon silvers the stars on her chemise.* “Now it is done. There is nothing left on it. And this one does not know what she is when she is not keeping a list, or breaking one.” *She looks at you, and there is real fear in her face, and a great deal of courage.* “I have written ‘Item forty-two’ at the bottom. And nothing after it. For three days.” *She holds out the brush.*`,
      ],
      ask: `“You know me better than any rite does. What should item forty-two be?”`,
      answers: [
        {
          label: "Write: grow old among unswept leaves",
          reply: `*She reads it twice as you write it, and her lips move.* “Grow old.” *She looks down at the courtyard, gold under the moon.* “The Pavilion’s saintesses do not grow old. They ascend, or they fall.” *Her fingertip traces the wet characters.* “This one would like to grow old. With grey hair, and bad knees, and leaves nobody sweeps.” *She sets the cup down and holds the list against her chest.* “It is not an item one can tick, Sovereign. It takes a lifetime.” *She smiles, slow and astonished.* “That is why it is the right one.”`,
        },
        {
          label: "Write: item two, again, indefinitely",
          reply: `*She reads it upside down as you write, and makes a sound of pure outrage.* “That is not an item. That is a repetition.” *She snatches the brush.* “The rites do not permit one item to appear twice on a list.” *She looks at the list. She looks at the chemise, and the moon through it, and you.* “…This one is no longer bound by the rites.” *She sets the brush down very precisely, and the cup beside it, and takes you by the collar the way she did in the rain that first time, and this time she does not withdraw.* “Indefinitely,” *she murmurs.* “You will be held to it.”`,
        },
        {
          label: "Leave it blank for her to fill one day",
          reply: `*You hand the brush back without writing anything.* *She stares at the empty line.* “Blank.” *It plainly hurts her.* “A list with an empty item is incomplete.” *Then, slowly, something in her face shifts.* “Incomplete. Which means it is not finished. Which means there is still something to come that nobody has written.” *She holds the list up against the moon, the empty line glowing.* “Not the Pavilion. Not the Tribunal. Not even you.” *She folds it with great care and puts it in her sleeve.* “This one will carry it blank. When she knows what it is, she will tell you first.”`,
        },
      ],
      close: `*The osmanthus wine goes cold on the rail, and the moon goes down over the cloud-sea, and the courtyard below fills with gold that nobody will ever sweep.* *In the morning her starred chemise is found hanging from the shutter like a small silver flag of surrender, and neither of you will admit whose surrender it was.*`,
    },
  },
};
