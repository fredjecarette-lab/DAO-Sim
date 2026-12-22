import type { SeasonWriting } from "./types";

/** Shu Yao’s seasons. */
export const SEASONS_SHUYAO: SeasonWriting = {
  id: "shuyao",
  turn: {
    winter: `“Winter, Sovereign. The one season this one is not the coldest thing in the room.” *She lays her fingers on the frosted window; for once the glass is colder than she is.* “The dead sleep deeper under snow, and the hall is very quiet. This one thought she might keep you company instead, if it please you. Ghosts are excellent at long nights.”`,
    spring: `*Rain patters on the lantern paper, and she stands listening as if to music.* “My father said spring rain was the only honest critic of a lantern. Every bad seam weeps.” *A small, dry pause.* “This one’s seams hold. Walk with me under the eaves, Sovereign. Slowly. The rain sounds better at a ghost’s pace.”`,
    summer: `*She has drawn every curtain in the east wing and sits in the cool dark with a paper fan she does not need.* “Summer is cruel. The days are long and the nights are short, and this one is obliged to live in the short part.” *The fan pauses.* “Come and sit in the shade, Sovereign. This one is cool to the touch. In summer that is almost a virtue.”`,
    autumn: `*A red maple leaf has caught in her hair. She has not noticed, or has decided to keep it.* “Autumn was the season for weddings, when this one was alive. Every street hung red.” *She turns the silver bell at her wrist.* “She used to dread it. This year she finds she is only counting the leaves. There are a great many. Help me, Sovereign?”`,
  },
  outfits: {
    winter2:
      "A long high-collared gown of black velvet with silver bell clasps and a grey wool shawl, holding a silver lantern on a snowy lantern bridge at dusk.",
    spring:
      "A pale lilac gossamer outing dress with layered trailing sleeves and silver bells at the sash, under an oiled-paper parasol among hanging wisteria.",
    spring2:
      "A hooded rain cloak of dark grey oiled silk over a violet robe, carrying a lit lantern across Cloudpeak’s lantern bridge in soft spring rain.",
    summer2:
      "A sleeveless violet-black silk dress, bare arms, shaded by a wide lantern-paper parasol at dusk beside the lotus pond, silver lanterns on the water.",
    autumn:
      "A layered plum and silver-grey robe embroidered with maple leaves, a basket of willow lantern frames on her arm, on a leaf-strewn mountain path.",
    autumn2:
      "A formal moon-grey silk robe under a black gossamer overlayer, silver bell hairpins in her high-pinned hair, on a moonlit balcony hung with silver lanterns.",
  },
  festival: {
    title: "The Lantern-Maker’s Daughter",
    painting:
      "Night on Lantern Street in the Velvet Abyss: Shu Yao in dark gossamer and silver bells kneels with the Sovereign at the edge of a great stair, both letting silver paper lanterns sink into the dark below, the street strung with violet lights.",
    pages: [
      `*Once a year the Velvet Abyss forgets to be cruel.* *Lantern Street runs down from the palace stair like a river of light, every stall hung with paper moons, and the lantern-makers stand at their doors selling the year’s best work to anyone who can pay, and to the children who cannot.* *Shu Yao walks beside you, feet almost touching the stones, a silver bell chiming at her wrist with each step.* “This one was born four doors down.” *She points with her chin, very correct.* “There. The shop with the crooked sign. My father hung it crooked on purpose, so that customers would stop to straighten it and stay to buy.” *A pause, perfectly dry.* “It still works. Look. Three of them are straightening it now.”`,
      `*She buys nothing. She only stops at every stall and looks at every seam, and the lantern-makers, who do not know her face, grow nervous under her silence.* *At the crooked-sign shop an old man is pasting paper by lamplight. She watches him a long while.* “He splits his willow against the grain,” *she murmurs, too softly for him to hear.* “My father would have thrown him into the street.” *Then she asks him, with four centuries of courtesy, if she might borrow his table.* *He blinks at her, and at you, and gives it.* *Her hands move as if they have been waiting since her father's shop on Lantern Street for this one task. A frame, a sheet, a seam. In the time it takes you to fumble one, she has made two lanterns, silver-white and perfect.*`,
      `“In the Abyss we do not send lanterns up to Heaven.” *She hands you one of the two and keeps the other, cradled.* “Heaven has never once answered. We send them down, to the lowest road, where the oldest dead are waiting, so that one night a year they have light to see by.” *She kneels at the edge of the great stair, where the street falls away into the dark, and you kneel beside her.* *All along the rim, families do the same. Below you the dark fills slowly with drifting silver, sinking the wrong way, beautifully.* “For four hundred years this one was down there, watching them come.” *Her cold shoulder touches yours.* “It is very strange to be on this side of the light.”`,
    ],
    ask: `“Before it goes, Sovereign: the custom is to whisper one wish into the paper. What will you ask the dark to carry?”`,
    wishes: [
      {
        label: "That Cloudpeak’s halls never lack for light",
        reply: `*She nods, as if you have chosen well at a stall.* “A practical wish. My father would have approved; he said a full house is a lit house.” *She touches your lantern’s seam.* “Cloudpeak has more dead than any sect this one has known, and more living than it had a year ago. Light for both is not a small thing.” *Your lantern sinks. A little way below it seems to catch on nothing and glow brighter, as if someone down there had taken it gratefully in both hands.*`,
      },
      {
        label: "To see the road ahead clearly",
        reply: `“Clearly.” *She considers the dark below.* “The dead see very clearly, Sovereign. It is one of the worse things about being dead.” *A faint, dry smile.* “But this one thinks you meant something kinder: to see without being made cold by it. That is a better wish.” *Your lantern drops, and for a breath the whole stair is lit silver, every face along the rim plain and gentle, as if the dark had looked up at you and decided to be clear.*`,
      },
      {
        label: "That she never has to wait again",
        reply: `*She goes very still, and every lantern along the stair dims for a heartbeat.* “That is not a wish for the dark to carry, Sovereign.” *She says it to the lantern, not to you.* “That is a wish only one person can keep.” *She takes your lantern from your hands and lets it go herself, carefully, the way she once held paper.* “This one will hold you to it. Ghosts are very good at remembering promises. It is the only thing we are good at.” *A pause.* “…Thank you.”`,
      },
    ],
    close: `*When the last lantern has sunk out of sight, she goes back to the crooked-sign shop and makes one more, small, with a tiny silver bell hung inside where the flame should be.* *She does not light it.* “For your desk, Sovereign. It needs no flame. When you are walking too fast it will ring, and you will remember to slow down.”`,
    keepsake: {
      name: "Shu Yao’s Silver Bell Lantern",
      desc: "A small willow-and-paper lantern made on her father’s old street, with a silver spirit bell hung where the flame should be. It rings softly whenever its keeper hurries.",
      icon: "A small white paper lantern on a willow frame, a tiny silver bell hanging inside it, a faint violet glow.",
    },
  },
  boudoir: {
    winter: [
      "Shu Yao in a white fox fur far too large for her, hanging open over a black lace bralette and high-cut briefs, a silver bell anklet, kneeling by a brazier in her shaded chamber, frost on the lantern-paper windows.",
      "Shu Yao in a violet lace dudou stitched with tiny silver bells and matching briefs, a fur-trimmed black gossamer robe hanging open, sitting on a snow-lit windowsill among glowing silver lanterns, hair loose.",
    ],
    spring: [
      "Shu Yao in a rain-damp pale grey silk robe hanging open over a soft peach lace bralette and briefs, at a rain-streaked window among half-made lanterns drying on strings, plum petals on the sill.",
      "Shu Yao in a lavender lace bralette laced at the front and lace briefs, a sheer lilac gossamer shawl slipping from her shoulders, lying on silk bedding strewn with wisteria, a lantern burning low.",
    ],
    summer: [
      "Shu Yao waist-deep in a cold grotto spring at night, a thin white gauze shift soaked translucent over a midnight-blue lace bralette and briefs, silver bells at her wrist, lanterns floating on the dark water.",
      "Shu Yao in a silver-grey lace bodysuit criss-crossed with fine black silk cords hung with tiny silver bells, bare legs, lying on a cool bamboo mat behind drawn curtains, a paper fan beside her.",
    ],
    autumn: [
      "Shu Yao in a deep plum velvet robe sliding off both shoulders over an amber lace balconette and briefs, sitting at a moonlit lattice window, red maple leaves drifting onto the sill and floor.",
      "Shu Yao in an ivory lace camisole and short lace drawers, a maple-red shawl at her elbows, kneeling among unlit lanterns and fallen leaves on a moonlit balcony, one red maple leaf tucked behind her ear.",
    ],
  },
  nights: {
    winter: {
      title: "Not the Coldest Thing",
      pages: [
        `*Snow has been falling on Cloudpeak since dusk, and the east wing is so quiet you can hear it settle on the lantern paper.* *Shu Yao has lit a brazier, which she has never once done in all the months you have known her. She kneels before it wrapped in a white fox fur far too large for her, hanging open over a black lace bralette and high-cut briefs; a silver bell at her ankle chimes when she shifts her weight.* “Mei Ying’s,” *she says of the fur, before you can ask.* “The fox left it at my door the first winter. She said a ghost who shivers is an embarrassment to the Abyss.” *She holds her hands to the coals.* “This one does not shiver. But she has never told the fox so.”`,
        `*She feeds the coals one more stick before she speaks.* “It was snowing the night I died, Sovereign. Did you know? It began as rain, on the red silk, and after the eclipse it turned. Everyone remembers the eclipse. No one remembers the snow.” *Her voice is as soft and level as ever.* “The altar stood in an open courtyard. My veil froze stiff by midnight. I could hear the guests leaving, one by one, very politely, and then only the snow.” *She turns one hand over in the firelight, studying it.* “For four hundred winters this one has been the coldest thing in every room. Children cry when I pass in winter. Dogs will not sleep near me.” *A small pause.* “Tonight, for the first time, the window is colder than I am. I keep going to touch it, to be sure.”`,
        `*She rises and lets the fur slide to the floor and walks to the window, and you understand at last that the brazier was never for her. It was for you.* *While you fed the brazier she changed behind the screen: a robe of black gossamer trimmed with white fur, open, over a violet lace dudou stitched with tiny silver bells and briefs of the same lace, and below it only her bare legs and the one bell at her ankle.* *She sits on the deep sill with her back to the frost and her knees drawn up, the snowlight silver on her skin and the lanterns behind her violet.* “Come and feel,” *she says, and holds out her hand.* *Her fingers are cool. Not cold. You would swear to it.* “You see? This one is warmer than the glass. Since you.”`,
        `“This one has a confession, and it is a foolish one.” *She looks out at the snow drifting past the lanterns.* “Every winter I am afraid of the snow. Not of the cold; I am the cold. Of the quiet. Of guests leaving one by one, so politely.” *Her fingers tighten on yours.* “Tonight I stood at this window and heard footsteps in the courtyard, and for one moment four hundred years went away, and I thought: they are leaving. And then it was only you, coming back from the Spirit Vein, stamping the snow off your boots and swearing at it.” *The ghost of a laugh.* “You swear at snow very rudely, Sovereign. This one has never been so relieved by bad language.”`,
      ],
      ask: `“When the snow is deep and the hall is quiet and this one is only a cold thing at a window: will you still come back stamping and swearing? Even when there is no reason to come?”`,
      answers: [
        {
          label: "Promise to come back every time, loudly",
          reply: `*Her mouth trembles, very slightly, at one corner.* “Loudly.” *She repeats it as if writing it down.* “Yes. Loudly, please. Every time. This one does not wish to mistake you for a guest leaving.” *She draws your hand against her cheek, and it is cool, and then it is not.* “I will listen for it. In the Abyss I listened four hundred years for footsteps that did not come. It will be a great pleasure to listen for ones that do.” *She lets out a breath that does not frost at all.* “Swear at the snow as much as you like, Sovereign. It is the sound of you arriving.”`,
        },
        {
          label: "Say you’ll simply stop leaving the bed",
          reply: `*She looks at you with the perfect gravity of a magistrate hearing a very small case.* “The Sovereign proposes to neglect the Spirit Vein, the sect, the court and the realm.” *A pause.* “For a ghost.” *The silver bells on her dudou chime very faintly as she leans in, which you suspect she has arranged.* “This one should refuse. It would be irresponsible. Mei Ying would never let me hear the end of it.” *Her cool lips touch the corner of your mouth.* “This one refuses. Tomorrow. Tonight she is a lantern-maker’s daughter, and her father always said: when a customer offers to stay, you do not argue with him at the door.”`,
        },
        {
          label: "Tell her not all quiet is guests leaving",
          reply: `*She is silent a while. The snow goes on falling.* “You mean this one should listen for something else.” *She tilts her head against the frost.* “The quiet is not only guests leaving. It is also the hall asleep. The disciples fed. The dead at rest. Snow on a roof that holds.” *Her thumb moves on the back of your hand.* “In the Abyss I heard only one kind of quiet, because only one kind ever happened to me.” *She closes her eyes and listens, and something in her face eases.* “…There. The well-house roof. It holds very nicely. I had never once thought to notice.”`,
        },
      ],
      close: `*She leaves the brazier burning, though she has no need of it, and draws the white fur over both of you like a snowdrift.* *The silver bells go quiet one by one. The lanterns dim themselves without being asked.* *Near dawn you wake to find her standing at the window in nothing but the fur, a fingertip on the frosted glass, smiling at it. She has written one word in the frost: warm.*`,
    },
    spring: {
      title: "Rain on Lantern Paper",
      pages: [
        `*All day it has rained, and Shu Yao has been making lanterns.* *They hang from strings across her chamber like a flock of pale moons, their paper still damp, and she moves among them in a robe of thin grey silk, open over peach lace, that the rain through the open window has dampened too, so that it clings to her hips and the small of her back.* *She does not seem to notice. She is listening.* “Hush.” *She lifts a hand, and you stop in the doorway.* *Rain patters on a hundred sheets of paper at once, each with its own small voice.* “That one is too thin. That one, the seam is crooked. That one,” *she tilts her head,* “is perfect.” *She looks round at you, faintly flushed.* “Forgive me. Spring is when my father taught me to hear them.”`,
        `*She leads you under the strings to the window and sets your palm flat against a lantern, so that you feel the rain through it like a pulse.* “In spring the Abyss rains for forty days. Every lantern-maker on the street opens his shutters and hangs his work in the wet, and listens, and weeps over his mistakes.” *A dry pause.* “My father wept loudest. He was very proud of it.” *Her cool hand stays over yours on the paper.* “When I was nine I made my first lantern alone and hung it in the rain, and it did not make a sound. Not one. He stood beside it all afternoon, listening, and then he picked me up and carried me down the whole street on his shoulders, shouting.” *Her voice goes very soft.* “I had forgotten that until this morning.”`,
        `*The rain eases towards midnight. She leaves you a moment and comes back changed, the damp silk gone, in lavender lace so fine it looks painted on: a bralette laced at the front, a scrap of lace at her hips, and over her shoulders a shawl of lilac gossamer that hides nothing at all.* *She lies down on the silk bedding, where someone (the fox, almost certainly) has scattered wisteria from the Abyss gardens, and props her chin on her hand.* “Mei Ying chose this. She says spring is wasted on a woman who dresses like a funeral.” *A long, measuring look.* “This one is undecided whether to thank her. You may advise.” *She lets you advise for some time.*`,
        `*Afterwards she lies with her head on your chest, listening to the last of the rain on the lanterns.* “Spring frightens me a little, Sovereign. Not the rain. The remembering.” *Her finger traces a seam of your shirt as if testing it.* “For four hundred years this one remembered one night. The altar, the eclipse, the rain turning to snow. Only that. It was easy; it was all there was.” *She lifts her head.* “Since you, other things come back. My father on the street. The taste of plums. My mother scolding me for paste in my hair. Every spring, more of them.” *Her eyes are dark and wondering.* “It is like being alive again, a little at a time. And this one does not know how many of me there were. Whether you will like them all.”`,
      ],
      ask: `“If more of her comes back, the girl with paste in her hair, the girl who shouted on her father’s shoulders, will you make room for every one of them? Even the ones this one does not remember yet?”`,
      answers: [
        {
          label: "Tell her you want to meet every one",
          reply: `*Her lashes lower.* “Every one.” *She sounds faintly scandalised.* “Some of them were very badly behaved, Sovereign. This one is fairly sure one of them bit a magistrate’s son.” *She settles back against you, and the rain whispers on the lanterns overhead.* “But yes. If you are going to meet them, this one would like to be there when you do.” *Her cool hand finds yours and holds it, the way she once held paper.* “We will hang them in the rain one at a time, and listen. And if any of them are crooked, you must not weep louder than my father did. Nobody could.”`,
        },
        {
          label: "Say you’ll start with the one who bit",
          reply: `*A sound escapes her, very small, that is unmistakably a giggle. She looks appalled by it.* “That was not this one. That was a girl of eleven.” *She props herself on one elbow, the lilac gossamer sliding from her shoulder.* “She was also, this one should mention, a very good swimmer, and climbed the palace wall twice for a dare, and once kissed the baker’s boy behind the drying racks to see what the fuss was about.” *A long, considering pause.* “She concluded there was no fuss.” *She leans down until her hair curtains you both.* “She was mistaken. She had simply not met you.”`,
        },
        {
          label: "Remind her she is more than any of them",
          reply: `*She is quiet so long that the rain stops entirely.* “More.” *She tries the word.* “Yes. The girl on the shoulders did not know about the altar. The bride did not know about the four hundred years. The ghost did not know about you.” *She turns your hand over and lays her palm in it, fitting the shape.* “And this one knows all of it. Every lantern, all at once.” *Something in her shoulders comes down, like a pack set aside.* “That is not frightening. That is only a very full shop.” *A dry, small smile.* “My father always wanted a full shop. He would have been unbearable about it.”`,
        },
      ],
      close: `*She gets up once in the night to turn the drying lanterns, every one, so the paper will set even; you watch her drift among them in lavender lace and nothing else, humming a street-song no one has sung for four centuries.* *Then she comes back, and the lanterns go dark, and the curtains fall.* *At dawn the rain has stopped. Every lantern hangs perfect and silent.*`,
    },
    summer: {
      title: "The Month the Gates Open",
      pages: [
        `*In high summer, when the sun lies on Cloudpeak like a weight, she shows you the grotto.* *It is a cave beneath the Scripture Tower where a cold spring rises, and she has hung it with lanterns on the dark water.* *She stands waist-deep in the spring in a white gauze shift, soaked through and clinging everywhere, gone so sheer the lantern light shows midnight-blue lace and the shape of her beneath, silver bells chiming at her wrist when she moves.* “Come in, Sovereign. It is very cold.” *A dry pause.* “That is the point. It is the only place on the mountain colder than this one, in the only season this one is of any use to anybody.” *She holds out a cool, dripping hand.*`,
        `*The water is cold enough to stop your breath. She watches you gasp with something like satisfaction, lays her palms flat on your chest, and they feel warm.* “You see.” *Then, more quietly:* “Tomorrow the seventh month begins. The Ghost Month. The gates open and the dead walk, and on the fifteenth night the living float lanterns on every river so the drowned can find their way.” *She lets a lantern drift past her fingers.* “For four hundred years this one stood on the far bank and watched them come. Thousands. Little lights from people who remembered someone.” *Her voice does not change.* “None of them were for me. My father was gone by then. Nobody else knew where I lay.”`,
        `*She leads you out of the spring and up the narrow stair to her chamber, where every curtain is drawn against the heat and the air smells of cool stone.* *She towels her hair, steps out of the wet gauze without ceremony, and puts on something that is hardly there: a bodysuit of silver-grey lace, fine black silk cords crossed over it and knotted at her hips, hung with tiny silver bells that chime with every breath.* *She lies down on the cool bamboo mat and picks up a paper fan she does not need.* “The fox says bells are vulgar. This one says the fox is jealous.” *She fans you, slowly.* “Lie down. This one will keep you cool. It is the one summer gift a ghost can give.”`,
        `*She fans you a long time in the dim room, the bells chiming softly as she moves.* “Last summer something happened, and this one has told no one.” *The fan pauses.* “On the fifteenth night I went down to the river with the disciples. I was going to float lanterns for the dead in the hall. And when I reached the bank there was one already there, in the reeds. Plain paper. Badly made. Seams crooked.” *Her voice drops.* “It had my name on it. Shu Yao, of Lantern Street. In your hand.” *She looks at you, and her eyes are bright.* “Four hundred years, and the first lantern anyone ever floated for me came from a man who cannot paste a seam straight.”`,
      ],
      ask: `“This one never asked. Why did you float a lantern for a ghost who was standing right beside you, and very much not drowned?”`,
      answers: [
        {
          label: "Say someone should have, four hundred years ago",
          reply: `*She sets the fan down.* “Someone should have.” *She says it slowly, as though she has never let herself think it in so many words.* “Yes. Someone should have. My father would have, if he had known. The fox would have, if she had dared.” *The bells chime as she lies down beside you on the cool mat.* “You did not wait to be sure it was needed. You only did it.” *Her cool forehead rests against your shoulder.* “That is the whole of it, Sovereign. Four hundred years of nobody, and then one crooked lantern. This one kept it. It hangs in the locked room, beside the fox’s.”`,
        },
        {
          label: "Admit you knew she would find it",
          reply: `*Her eyes narrow, very slightly.* “You knew this one would go down to the river.” *A pause.* “You put it where this one would find it.” *The fan taps your chest once, like a magistrate’s gavel.* “That was a scheme, Sovereign. A villain’s scheme. Heaven is right about you after all.” *She leans over you, the little bells cascading against your skin, cool and maddening.* “This one has decided to punish it.” *Her lips are cold on your collarbone and then, unmistakably, they are not.* “Slowly. It may take the whole of the seventh month.”`,
        },
        {
          label: "Tell her the drowned aren’t the only ones lost",
          reply: `*She inclines her head, an old courtesy, and waits, the fan quite still.* “Lost.” *She weighs the word as she weighs a seam.* “You mean this one was still in the water. Even standing on the bank.” *She does not argue. That is how you know she agrees.* “Perhaps. Four hundred years of waiting is a kind of drowning. One goes on holding one’s breath out of habit.” *She lets out a long, slow breath, and the bells along her skin chime with it.* “…There. This one has let it go. You may fan me now. Ghosts tire, after a breath like that.”`,
        },
      ],
      close: `*She falls asleep with the paper fan on your chest, which she has never done; ghosts do not sleep, she has told you many times, with perfect certainty.* *The curtains stay drawn against the summer. The bells go quiet.* *At dusk you wake to find her at the window in lace and cords and bells, holding a new lantern up to the low red light. Its seams are perfectly, deliberately crooked.*`,
    },
    autumn: {
      title: "The Season for Weddings",
      pages: [
        `*Autumn has turned every maple on Cloudpeak red, and the leaves blow in through her open lattice and lie on the floor like spilled wedding silk.* *Shu Yao sits at the window in a robe of deep plum velvet slipping off both shoulders over a balconette and briefs of amber lace, her hair loose down her bare back and the moon full in the lattice.* *She is turning a leaf by its stem.* “Red,” *she says.* “Everything in autumn is red. In the Abyss, in my day, every wedding was in the ninth month, after the harvest. The whole of Lantern Street would hang red lanterns for weeks.” *She lays the leaf on the sill.* “This one has hated autumn for four hundred years. This year she sat at this window all evening and did not hate it. She would like to know why.”`,
        `*You sit behind her on the window seat and she leans back against you, velvet and cool skin.* “Shall I tell you about the dress?” *She does not wait for an answer.* “Red silk, from the best shop on the street. My mother sewed the hem herself, nine nights, and pricked her thumb on the last one and cursed so loudly the neighbours came to see.” *A small, dry pause.* “It was the most beautiful thing I ever owned. I wore it for four hundred years. I could not take it off; I did not know how.” *She turns the silver bell at her wrist.* “When I burned it at last I thought I would be glad. I was. But I also missed my mother’s stitches. Is that foolish? To grieve a dress?”`,
        `*She slips from your arms and out onto the balcony, and when you follow she has let the plum velvet fall inside the door.* *She kneels among a dozen unlit lanterns and drifts of fallen leaves in a camisole of ivory lace and short lace drawers, a maple-red shawl at her elbows, the moon pale on her bare shoulders. A single red maple leaf is tucked behind her ear.* *She does not explain the leaf. She is folding a new lantern from red paper, the first red you have ever seen in her hands.* “This one has been thinking.” *Her fingers crease the paper precisely.* “The colour is not the wedding’s fault. The colour is only a colour. It was the waiting that was cruel.”`,
        `*She finishes the lantern and sets it on the boards between you, unlit.* “The fox asked me last week if I would ever wear red again.” *Her voice is very soft.* “I told her to mind her own tails. Then I went to the cloth market alone and stood in front of the red silk for an hour. I did not buy any.” *She turns the lantern so its seam faces away from you, the way a lantern-maker shows her best side.* “I am not asking for a wedding, Sovereign. This one has had a wedding. It was very dull.” *A faint smile.* “I am asking something smaller, and harder. And I would like you to answer honestly, even if the answer is no.”`,
      ],
      ask: `“If one autumn this one wore red again, not for a wedding, only because she wished to: would you look at her and see a bride who waited, or only Shu Yao, in a colour she likes?”`,
      answers: [
        {
          label: "Only Shu Yao, in a colour she likes",
          reply: `“Only Shu Yao.” *She says it under her breath, as though testing whether the name will hold its shape in red.* *Then she lights the red lantern with one breath, silver flame in crimson paper, and the colour washes over her bare arms and the ivory lace and the leaf in her hair.* “There. Look at me.” *You look.* *After a long moment she lets out a breath.* “…You are not seeing the altar. I can tell. You are seeing a woman on a balcony who has leaves in her hair and is cold.” *Very dry.* “Which is accurate. Come here and mend it.”`,
        },
        {
          label: "Say you’ll buy her the red silk tomorrow",
          reply: `*She looks at you sideways, the red leaf trembling behind her ear.* “Tomorrow. The Sovereign intends to walk into the cloth market and buy red silk for a ghost in front of the whole market.” *A pause.* “They will talk for a century.” *She sets the lantern aside and climbs into your lap, lace cool against you, deliberate as a seam.* “Good. Let them. Buy too much. This one will make a robe and wear it to the next audience, and watch Mei Ying drop her wine.” *Her lips brush your ear.* “And afterwards, Sovereign, you may take it off. Slowly. I have finally learned how.”`,
        },
        {
          label: "Tell her to keep her mother’s stitches",
          reply: `*She is very still.* “The stitches.” *She looks down at her hands.* “You mean this one could learn them. Sew the hem the way she did. Nine nights.” *Something moves in her face that you have not seen there before, and it takes you a moment to know it for hope.* “Not a wedding dress. Something of my own, red, with my mother’s hem on it, and if I prick my thumb on the last night I will curse loudly enough for the neighbours.” *A breath of a laugh.* “Ghosts have no blood to prick, of course. I shall have to curse anyway. For form.”`,
        },
      ],
      close: `*She lights the red lantern and hangs it from the balcony eave, where the whole of Cloudpeak could see it if anyone looked up; no one does, and she does not mind.* *The leaves go on falling. She draws the curtain herself.* *At dawn the red lantern is still burning, and Shu Yao is asleep in the crook of your arm with a maple leaf caught, forgotten, in her hair.*`,
    },
  },
};
