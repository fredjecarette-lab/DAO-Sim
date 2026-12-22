import type { SeasonWriting } from "./types";

/** Princess Feng Zhi’s seasons (Jade Merchant Metropolis). */
export const SEASONS_FENGZHI: SeasonWriting = {
  id: "fengzhi",
  turn: {
    winter: `*Frost has drawn ferns across the observatory window, and she is scraping a clear circle in it to see the harbour.* “Winter, Sovereign. We dislike it on principle. The junks lie idle, the guilds hoard coal, and every magistrate discovers a sick aunt in the north.” *She presses a cup of hot tea into your hands.* “Stay a while. We are short of people worth arguing with.”`,
    spring: `“Spring tide.” *She leans on the ledge to look down at the Lower Ward, where the canals have come up through the floorboards and whole families are cooking on their roofs.* “Three days of everyone upstairs, Sovereign. The ward thinks it a holiday. So, privately, do We.” *A faint smile.* “Walk the canals with Us when it ebbs. We shall show you where the lantern-makers dry their paper.”`,
    summer: `*The harbour shimmers below the spire, and she has the brass lens trained on a sail no larger than a fingernail.* “Summer. Forty ships a day, and every captain swears his cargo spoiled in the heat.” *She does not look up from the lens.* “Half of them are lying, Sovereign. We know which half. That is the pleasure of summer.” *She pats the cushion beside her.* “Come and guess.”`,
    autumn: `*She is at her abacus when you arrive.* “Autumn, Sovereign. The guilds close their ledgers, and We open them.” *Click.* “Every year the Salt Guild finds an error in its own favour. Every year We find it was not an error.” *She sweeps the beads back and looks up.* “Sit. When the sums are done We shall play you a game. We are in the mood to win.”`,
  },
  outfits: {
    winter2:
      "A high-collared quilted jacket of imperial purple brocade with gold phoenixes and jade buttons, her phoenix pin in her hair, at a brass lens by a frosted window.",
    spring:
      "A jade-green and gold outing dress with layered sleeves and a parasol of purple oiled silk, crossing a pearl-studded white bridge over a canal among pear blossom.",
    spring2:
      "A plain grey cloak and a merchant wife’s simple hairpins over a purple underrobe, standing on raised planks in a flooded spring-tide lane of the Lower Ward.",
    summer2:
      "A short-sleeved robe of pale gold silk with a jade-green sash, hair up with a phoenix pin, on the harbour quay at dusk holding a brass spyglass.",
    autumn:
      "Layered robes of deep purple and russet gold embroidered with ginkgo leaves, a lavender silk stole, at the weiqi board in her observatory beneath the harvest moon.",
    autumn2:
      "Formal imperial robes of gold brocade with purple phoenixes and a jade diadem, seated in her audience hall for the guilds’ autumn audit, an abacus at her elbow.",
  },
  festival: {
    title: "The Grey Aunt’s Lanterns",
    painting:
      "Lantern night in the Jade Metropolis: paper lanterns rising from the canals past a white bridge with a brass line across it; Feng Zhi, grey-cloaked over purple, on her side of the line, the Sovereign on the other, the emerald spire behind.",
    pages: [
      `*She meets you at the foot of the spire not as a princess but in a plain grey cloak, her hair pinned like a merchant’s wife, and says nothing about it, so neither do you.* *The Lower Ward is a riot. On the lantern-makers’ row a thousand lanterns that hung drying all month are coming down off their lines, and children from the lantern school run them through the lanes in armfuls.* *At Old Gan’s noodle stall she sits on a stool no one else may touch, and pays double without a word.* “He gives it to the school,” *she murmurs, when he has gone.* “He thinks We do not know. The Grey Aunt knows everything in this ward, Sovereign. It is her one vice.”`,
      `*At the hour the lanterns go up, five men in dockhands’ jackets come out of an alley with knives.* *The crowd scatters. Feng Zhi does not move at all, except to set down her noodle bowl.* *You take the first knife out of a man’s hand before he has finished lunging, and he looks at you with such naked horror that you hesitate.* “Sovereign,” *she says gently.* “That one is paid for.” *The other four stop dead. The first is apologising to her.* “We arrange it every year,” *she tells you, rising, as the men melt back into the crowd.* “Five dockhands, paid in advance and told to miss. One is a little nervous; We pay him a pension.” *She brushes off her cloak.* “Ask Us why some other year.”`,
      `*She takes you to the Pearl Bridge, where a bright brass line crosses the deck at its centre and sweethearts from the two quarters stand on either side of it to kiss across without stepping over.* *Feng Zhi stops on the spire’s side, exactly at the edge, and regards the brass with great disdain.* “Three finger-widths towards the Golden Vault,” *she says.* “We had it measured. The heiress has never troubled to.” *Below, the canals let go their lanterns all at once, hundreds rising past the bridge into the dark, and the whole city looks up.* *She does not.* *She is watching you from her side of the line, her hands folded in her grey sleeves.*`,
    ],
    ask: "“Every lantern in this city was made by Our ward and taxed by Our treasury, Sovereign. Tell Us what you would write on one, and We shall judge whether it is worth the paper.”",
    wishes: [
      {
        label: "That Cloudpeak’s trade runs through her harbour",
        reply: `*She laughs, low and genuinely delighted.* “A trade wish. At a festival. With sweethearts kissing all round you.” *She takes the lantern and reads it with the attention she gives a guild contract.* “Through Our harbour. Not round it, not past it. You have just proposed a treaty on festival paper, Sovereign, and We accept the terms.” *She lights it and lets it rise.* “Our customs house will expect you in the spring. We shall charge you fairly, which is to say exorbitantly.”`,
      },
      {
        label: "To see the whole board, every stone",
        reply: `“The whole board.” *She tilts her head, as she does at an opening she has not seen before.* “Most players wish to win. You wish to see.” *She watches your lantern climb among the others.* “That is the more dangerous wish. A man who sees every stone knows exactly which ones he must sacrifice, and cannot pretend he did not.” *Her voice is cool, and approving.* “Very well. We shall play you, Sovereign, until you see it. It will take years. We are prepared to be patient.”`,
      },
      {
        label: "That one year she is celebrated without knives",
        reply: `*She goes absolutely still on her side of the brass line.* “Without knives.” *Her voice is very low.* “No one has ever noticed that the knives are the celebration.” *She takes the lantern from your hands and does not light it. She holds it against her grey cloak as if it were cold.* “Not this year,” *she says at last.* “We are not ready.” *Then she lights it and lets it go, and watches it rise with the rest, and for the first time all night, she looks up.*`,
      },
    ],
    close: `*When the last lanterns have become stars, she buys a small one from the lantern school’s stall at the foot of the bridge: purple paper, a gold phoenix painted on it by a child, crooked and very proud.* “The children sell these to buy their paper,” *she says, and pays double.* “This one is yours. It has a flaw. We chose it for that.”`,
    keepsake: {
      name: "Feng Zhi’s Phoenix Lantern",
      desc: "A small purple paper lantern from the Lower Ward’s lantern school, a gold phoenix painted on its side by a child’s hand, crooked and proud. The Princess paid double for it, and chose it for the flaw.",
      icon: "A small purple paper lantern with a crooked gold phoenix painted on it by a child, on a thin bamboo handle.",
    },
  },
  boudoir: {
    winter: [
      "A robe of imperial purple velvet lined with white fur, hanging open over a purple lace balconette and high-cut briefs, a thin gold chain low on her waist, kneeling at a brazier with a half-written letter.",
      "A lavender lace chemise on thin straps hemmed in gold lace, thigh-high white wool stockings, her mother’s phoenix pin in her hair, at a round window watching snow fall on the harbour.",
    ],
    spring: [
      "A sheer jade-green gauze robe embroidered with pear blossom, open over a violet lace bandeau and high-cut briefs, kneeling at a weiqi board by a rain-streaked window, petals on the sill.",
      "His black silk outer robe, far too large for her, slipping off one shoulder and parted over an ivory lace teddy, curled in a window seat as rain and pear petals blow against the glass.",
    ],
    summer: [
      "A lilac lace bralette and briefs under a short sheer silk slip clinging in the heat, at the edge of a moonlit rooftop pool high on the spire, bare feet drawn up, fanning herself.",
      "A wet jade-green lace band and high-cut briefs with gold ties, a gold anklet, waist-deep in the moonlit rooftop pool, gripping his hand, the spire’s lanterns trembling on the water.",
    ],
    autumn: [
      "A purple lace dudou worked with a gold phoenix and matching briefs, a plum velvet robe slipping round her elbows, her back bare on a moonlit balcony as golden ginkgo leaves blow past.",
      "A gold lace bralette edged in purple, garter belt and sheer stockings under a loose robe of gold gauze, among cushions by moonlight peeling a pomelo, ginkgo leaves drifting across the floor.",
    ],
  },
  nights: {
    /* ---------------------------------------------------------------- winter: the ninth letter */
    winter: {
      title: "The Ninth Letter",
      pages: [
        `*Snow is falling on the Jade Metropolis, which happens perhaps one winter in five, and the harbour has gone white and silent below the spire.* *Feng Zhi has had a brazier carried up to the observatory and kneels before it with her writing box, in a robe of imperial purple velvet lined with white fur over a purple lace balconette and high-cut briefs, and a thin gold chain that sits low on her waist and catches the coals when the robe falls open.* *She lets it fall open. She is writing.* “A moment, Sovereign,” *she says, without looking up.* “We are nearly finished. Sit where We can see you. It helps Us choose Our words.”`,
        `*When she finishes she reads it through once, folds it, and holds it over the coals.* *Then she stops, the paper hovering, and looks at you.* “Every winter, at the first snow, We write to Our mother.” *Her voice is perfectly composed.* “She died the winter We came south. No one sent word until the spring; We were busy surviving. So We missed it.” *She turns the letter in her fingers.* “The first year I wrote to tell her I was alive. Since then, every first snow: the year’s accounts, the ships, the guilds We broke. Eight letters.” *Her mouth curves very slightly.* “Then We burn them. The palace never delivered anything of hers to me. I will not trust it with mine.”`,
        `*She does not burn this one. She sets it on the writing box and rises, goes behind the screen, and leaves the purple velvet on the cushion.* *She comes out in lavender lace, a chemise on two thin straps that ends at the thigh in a hem of gold lace, thigh-high white wool stockings against the cold, and she has put her mother’s phoenix pin in her hair.* *She crosses to the round window, where the snow is falling past the glass in the lamplight, and stands with her arms folded against the cold.* “I have not written about you,” *she says to the window.* “Three drafts. I burned them all. They were either a report or a poem, and she would have laughed at both.”`,
        `*She watches the snow settle on the harbour, on the masts, on the roofs of the Lower Ward where she knows every lane.* “She was the only person in the palace who ever played Us as a person rather than a piece.” *Her breath fogs the glass.* “She would want to know who you are. Not your rank. Not your cultivation. She would want to know whether you let me win.” *A small, dry laugh.* “And I sat there with the brush for an hour, Sovereign, and could not decide what was true.” *She turns from the window to face you, the lavender lace pale in the snow-light, the phoenix pin gold in her hair.* “It is the ninth letter. It has to be right.”`,
      ],
      ask: "“So tell Us. If you were writing to my mother, what would you have Us say about you?”",
      answers: [
        {
          label: "Tell her I keep you warm in winter",
          reply: `“Warm.” *She considers the word as if pricing it.* “Not powerful. Not feared across nine provinces. Warm.” *She comes back to the brazier and kneels, and draws you down beside her, and lays her cold hands flat against your chest under your robe without asking.* “Yes. That is what she would want. She used to warm my hands in her sleeves after lessons, when the palace halls were freezing and no one else noticed.” *She takes up the brush and writes one line at the foot of the letter.* “There. ‘He notices when my hands are cold.’” *She folds it.* “That will do. She will understand everything from that.”`,
        },
        {
          label: "Tell her I never let you win",
          reply: `*She looks up sharply, and then her eyes begin to glitter.* “Never.” *A slow smile.* “Not once. Not even when We are losing badly and sulking.” *She takes up the brush.* “She would have adored that. The palace let Us win at everything because We were a princess, and she was the only one who did not, except when it mattered.” *She writes, fast and sure, and reads it back aloud.* “‘He beats me at weiqi. He does not apologise. I have never been so pleased to lose.’” *She laughs.* “She will think We have finally gone mad. She will be delighted.” *She sets the brush down.* “Now come and lose to me.”`,
        },
        {
          label: "Say nothing of me; tell her the city holds",
          reply: `*She is quiet for a moment.* “Not you at all.” *Then she sees it.* “The city. The Lower Ward. The lantern school, and Old Gan’s stool, and the harbour.” *She sits back slowly on her heels.* “That is what she would want to hear. Not who keeps me, but what I have kept.” *She takes the brush and writes for a long while, and you watch her write the names of lanes and wards and ships, and, at the very end, a single short line she covers with her hand.* “That one is about you,” *she says.* “You may not read it. Some things a daughter tells her mother alone.”`,
        },
      ],
      close: `*This time she burns it, and the two of you watch the paper curl and glow and lift in pieces up the brazier’s draught, towards the snow.* *Then she pinches out the lamp and draws you down onto the fur-lined velvet before the coals.* *At dawn the harbour is white and still, and the Princess of the Metropolis is asleep with her cold hands tucked against you, warm at last.*`,
    },

    /* ---------------------------------------------------------------- spring: one stone a spring */
    spring: {
      title: "One Stone a Spring",
      pages: [
        `*Spring rain has fallen on the canals for three days, and the pear trees along the Pearl Bridge have flung their blossom into the water all at once.* *In the observatory Feng Zhi kneels not at her mother’s board, nor at the dusty one by the east window, but at a third you have never seen: a small travelling board from a cedar box kept under the window seat, in a robe of sheer jade-green silk embroidered with pear blossom.* *It hangs open over a bandeau of violet lace and briefs cut high on her hips, and the rain on the window throws moving shadows across her bare skin.* *A single black stone lies in her palm. She has been holding it for an hour; you can tell by the way she has stopped noticing it.*`,
        `“You are wondering about this board,” *she says.* “Ling wonders too. Ling has dusted round that cedar box for eight years and never once asked.” *She tilts her head at it: a game half-played, the stones grey with dust at the edges and bright at the centre.* “We have played it for fifteen years. One move each spring, sent across the brass line on the Pearl Bridge in a sealed box, and answered the next.” *She does not say with whom. She does not need to; the white stones are the creamy jade the Golden Vault uses for its counters.* “Linyu and I began it at the governor’s lessons, when we were girls and hated each other properly. It has outlasted her father, my mother, my exile and every treaty either of us has signed.”`,
        `*She rises, crosses to the chair, and comes back not in her own silk but in a teddy of ivory lace and your black outer robe over it, which you left there, and which is far too large for her: it slides off one shoulder and parts over the lace, and she has to push the sleeves up to keep her hands free.* *She curls up in the east window seat with the board beside her, and rain and pear petals blow against the glass.* “I am wearing this,” *she informs you,* “because I am about to say something undignified, and it seems only fair that you should be implicated.” *She turns the black stone over.* “Linyu’s move came this morning. It is a mistake.”`,
        `“A blunder. A child’s blunder. If I play here,” *she touches a point without setting the stone down,* “her whole eastern group dies, and fifteen years are over by summer.” *Her voice is cool; her fingers are not.* “Linyu does not blunder. Not at weiqi, not at auction, not in her sleep.” *She looks out through the rain towards the Golden Vault across the canal.* “She is letting me win. Do you understand? She has decided I have had a hard year, and lost enough.” *The robe slips further; she does not fix it.* “It is the kindest thing she has ever done to me, and I could kill her for it.”`,
      ],
      ask: "“So tell Us, Sovereign, as the only man who has ever been shown this board. Do We take the gift, or do We refuse it?”",
      answers: [
        {
          label: "Go to her, and tell her you saw it",
          reply: `“Go to her.” *She looks at you as though you had suggested she swim the canal.* “Cross the brass line in person, and say: I saw your blunder, Linyu, and I know what it means.” *She lets the pause sit until it becomes a ruling, the black stone in her fist.* “She would deny it. She would call me arrogant. We would quarrel for an hour.” *Her mouth twitches.* “And then she would pour the good wine, the one she keeps for her father’s day, and we would sit on the bridge and not speak.” *She sets the stone back in its bowl, unplayed.* “Tomorrow. You will walk me to the line. Not over it.”`,
        },
        {
          label: "Take the group; she’d hate pity more",
          reply: `*Her eyes narrow, and then gleam.* “Take it.” *She weighs the stone.* “Yes. You are quite right. If I refuse, she will know I saw, and that it moved me, and she will be insufferable for a decade.” *She leans over the board, your robe sliding off her shoulder entirely, and sets the stone down with a crack that rings through the observatory.* “There. Dead. Her whole eastern group.” *She sits back, flushed.* “And next spring I shall make a blunder of my own, worse than hers, and we shall see which of us is too proud to take it.” *Her laugh is wicked.* “Fifteen more years, at least.”`,
        },
        {
          label: "Play the move that keeps the game alive",
          reply: `*She stares at the board for three slow breaths, and you watch her see it: a quiet move on the far side, neither a kill nor a refusal.* “Neither,” *she breathes.* “I neither take the gift nor throw it back. I play elsewhere, and leave her group alive, and the choice returns to her next spring.” *She sets the stone down softly.* “She will look at this for a week. She will understand exactly what I said, and exactly what I did not say.” *She lets out a long breath.* “It is the most intimate move I have ever made, Sovereign. And on a board that is not even yours.”`,
        },
      ],
      close: `*She seals the box herself, with her own seal and an old green ribbon, and sets it by the door for the morning.* *Then she comes back to the window seat in your robe and does not give it back, not then and not later.* *The rain softens towards dawn. When Ling comes up with the morning tea she finds the Princess asleep in a man’s black robe beside the cedar box, a pear petal stuck to her cheek, and withdraws without a sound.*`,
    },

    /* ---------------------------------------------------------------- summer: the pool she never used */
    summer: {
      title: "Teach Us to Float",
      pages: [
        `*The heat of high summer sits on the Metropolis like a lid, and even the spire, ninety-nine stairs above the harbour, has no air in it.* *Above the observatory there is a roof garden you did not know of, and at its centre a square pool of black stone fed by a cistern, the moon lying flat on its surface.* *Feng Zhi sits on its edge in a short slip of sheer lavender silk that the heat has made cling to the lilac lace bralette and briefs beneath, fanning herself with a ledger.* *Her bare feet are drawn up on the warm stone beside her. Not one toe is in the water.* “We had it built the first summer,” *she says.* “For the look of the thing. A princess should have a pool.”`,
        `*You sit beside her and put your feet in, and the water is cool and silky and the only good thing in the city.* *She watches your feet as if they were doing something reckless.* “We have never been in it,” *she says at last.* “Eight summers. Ling swims in it at dawn, and thinks We do not know.” *She closes the ledger.* “A city of canals, Sovereign, a harbour, three rivers, and its princess cannot swim.” *Her tone is light. Her knuckles on the ledger are not.* “The palace did not teach daughters to swim. And on the road south, at a river crossing, We learned that there are forms for a princess who drowns. Since then I have not liked water above my ankles.”`,
        `*She stands, very abruptly, the way she places a stone she has decided not to think about.* *She draws the lavender slip over her head, steps behind the cistern, and comes back in jade-green lace, a band across her breasts and briefs cut high with gold ties at the hips, a gold chain at one ankle.* “We had them made for this,” *she says.* “Three summers ago. We have never worn them.” *Then she gives you her hand and steps down into the pool, one stair, two, three, until the water is at her waist and the green lace has gone dark, and her grip on your fingers is hard enough to hurt.* *She does not let go.*`,
        `“There.” *Her voice is steady by an effort you can see.* “Waist-deep. In water. At night.” *The moon shakes on the surface around her.* “If you were anyone else, I would be counting the ways this could be arranged to look like an accident.” *She laughs, short and not quite even.* “That is what I am, you know. I test every floor before I stand on it. I count everything, so that nothing can be done to me while I am not looking.” *She turns to face you, wet to the ribs, her hair coming loose from its pin.* “And I want to lie back in this water and look at the stars and not be afraid. I have wanted it for eight summers.”`,
      ],
      ask: "“So We will ask you, and you must answer honestly. If We lie back in this water, will you let go of Us?”",
      answers: [
        {
          label: "Never; hold her up the whole night",
          reply: `“Never.” *She searches your face for the lie, and does not find it.* *Then, slowly, as if lowering herself onto a throne she suspects of being trapped, she lies back.* *Your hands under her shoulders and the small of her back. Her hair spreading dark on the water. The stars.* “Oh,” *she says, very softly.* *She lies there while the Weaver Star climbs a hand's width, rigid at first, then less, then floating in your hands with her eyes open on the sky.* “The palace would never believe this. The Princess of the Metropolis, held up like an infant.” *Her fingers find your wrist and stay there.* “Do not let go. That was not a question.”`,
        },
        {
          label: "Yes, once she floats, and catch her",
          reply: `“You will let go.” *Her eyes flash.* “You will hold Us up and then let go, deliberately, and let Us sink.” *You tell her you will let go when she is floating, and catch her if she isn’t.* *She considers that with narrowed eyes, as she would a merchant’s guarantee.* “A test.” *Then, unexpectedly, she smiles.* “You are testing me. How dare you. That is Our method.” *She lies back into your hands and floats, and at some point she does not notice you take them away.* *When she does, she does not sink.* “You wretch,” *she breathes at the stars.* “You wonderful wretch.”`,
        },
        {
          label: "Teach her to float alone, so no one must",
          reply: `“Alone.” *She frowns.* “That is not romantic, Sovereign.” *But she is listening.* *You show her: the breath held high in the chest, the head back, the arms out, the water doing the work if she lets it.* *She sinks four times and swears at the pool in court language.* *On the fifth she floats, alone, in the middle of her own roof, looking up at the stars with an expression of total outrage.* “No one can drown Us now,” *she tells the sky, astonished.* “Not by accident. Not by arrangement.” *Then:* “Come here. Being safe is exhausting. Hold me anyway.”`,
        },
      ],
      close: `*Much later the moon has gone behind the spire, the jade-green lace lies on the pool’s edge where she left it, and she floats on her back in the dark with her hair spread round her, one hand in yours, because she wants to and not because she must.* *At dawn Ling comes up to swim, finds the pool occupied, and goes back down ninety-nine stairs, smiling.*`,
    },

    /* ---------------------------------------------------------------- autumn: her father’s colour */
    autumn: {
      title: "Her Father’s Colour",
      pages: [
        `*The harvest moon rises over the harbour as large and gold as a seal, and the ginkgo trees along the canals have turned overnight, so that every lane in the city is paved with small golden fans.* *Feng Zhi stands on the observatory balcony with her back to the room, in a dudou of purple lace worked with a gold phoenix, tied at her neck and once at her waist, briefs of the same lace, a plum velvet robe slipping round her elbows.* *Her back is bare to the moon. Ginkgo leaves blow past her and catch in her hair.* *She does not turn when you come out.* “An envoy came from the capital today,” *she says.* “From my father.”`,
        `*She holds up a letter between two fingers, its purple seal unbroken.* “We know what it says without opening it. We pay people in the palace to tell Us before he does.” *Her voice is completely even.* “A summons. Home for the Mid-Autumn, the first in eight years. A title restored. Something that will pass, in the right light, for an apology.” *She turns the letter, and the moon catches the seal.* “He wants the Metropolis. He wants the harbour revenues inside the imperial ledger. And he means to get them by asking his third daughter to come home and sit at the family table, as though nothing had happened.” *She looks at you at last.* “And the worst of it, Sovereign, is that I want to go.”`,
        `*She comes in, slips behind the screen, and comes back to drop the purple lace over the letter on the table, as if to keep it warm or keep it quiet.* *She has changed into a bralette of gold lace edged in purple, a garter belt and sheer stockings, and a robe of gold gauze lies over the chair; she pulls it on, loose, so sheer the lamplight makes it a kind of glow over the lace.* *She sits among the cushions by the window with a pomelo in her lap, and begins to peel it with her thumbnails, carefully, in one long spiral.* “When I was six,” *she says,* “at the Mid-Autumn, my father peeled one of these for me. At the high table. In front of the whole court.”`,
        `“He has never touched me before or since. Not a hand on my head, not a word that was not an instruction.” *The peel comes away in one piece; she lays it in a perfect spiral on the cushion.* “But once, when I was six, he peeled a pomelo and put the first segment in my hand, and the whole court went silent, and I have worn his colour under everything I own ever since.” *She splits the fruit and does not eat it.* “He exiled me at nineteen for being better than his sons. My mother died alone that winter.” *Her voice is cool; her hands are shaking very slightly.* “And I still want to go home and sit at his table, and see whether he will peel one again.”`,
      ],
      ask: "“Tell Us what to do, Sovereign. No, that is not true. Tell Us what you would do, if it were your father and your table.”",
      answers: [
        {
          label: "Go or stay, you’ll wait at her stair",
          reply: `“Waiting.” *She studies you over the split fruit.* “Not advising. Not forbidding. Simply there at the foot of the ninety-nine stairs, whichever way I come down them.” *She sets a segment of pomelo in your hand, carefully, the first one.* “In the palace a wrong choice was met by a clerk with a ledger. You offer to meet mine on a stair.” *Her fingers close yours over it.* “I do not know yet. Perhaps I will go and sit at his table and be disappointed. Perhaps I will burn the letter.” *A breath.* “Either way you will be on the stair. That is enough to decide with.” *She watches you eat it.* “Is it sweet?”`,
        },
        {
          label: "Send him regards, and a bill for eight years",
          reply: `*She stares at you, and then laughs so suddenly that a ginkgo leaf blows off the sill.* “A bill.” *She draws the letter out from under the purple lace, eyes glittering.* “Eight years of governance, itemised. The harbour he never built, the guilds he never broke, the Lower Ward he never visited. At Our rates.” *She is already reaching for a brush.* “He would have to open the imperial treasury to answer it. My brothers would choke.” *She writes the first line and reads it aloud, delighted.* “‘To one daughter, exiled: services rendered.’” *Then, more softly:* “And regards. Yes. Real ones. He will not know which part hurts.”`,
        },
        {
          label: "Go, sit at his table, and come home",
          reply: `“Go.” *She looks startled, as though you had played a stone she had not considered.* “And come home.” *She turns the word over.* “Home. Not the palace. This.” *She looks round the observatory: the lens, the star maps, the harbour lanterns, you.* “I could go as what I am now. Not a third daughter begging for a title. A sovereign visiting another, with her own city behind her and someone waiting for her to come back.” *She lays the pomelo peel aside.* “He will not know how to seat me. That alone would be worth the journey.” *Her smile is slow.* “You will come as far as the city gate. Not one step further.”`,
        },
      ],
      close: `*She leaves the letter under the purple lace all night, unopened, and feeds you pomelo segment by segment by moonlight until the fruit is gone and the gold gauze has slipped from her shoulders onto the cushions.* *The ginkgo leaves blow in across the floor. The moon crosses the harbour.* *At dawn the long spiral of peel lies whole on the windowsill, where she has set it to dry, to keep.*`,
    },
  },
};
