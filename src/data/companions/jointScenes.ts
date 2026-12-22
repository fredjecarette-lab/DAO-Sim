// Invitations between close companions (see JointScene in src/types/companionStory.ts).
// Only women take part. "lovers" pairs come from the romance web (interRomance); "close" pairs
// come from pack relations (the host's relation to the guest is friend, sister, lover, mentor
// or disciple). Every scene is adult, enthusiastic and mutual, and cuts away before anything explicit.
// Order matters: eligibleJointScenes() offers the first eligible scene in this list.
import type { JointScene } from "../../types/companionStory";

export const JOINT_SCENES: JointScene[] = [
  // ===================================================================
  // ROMANCE WEB — lovers (first a shy night, then a bolder one)
  // ===================================================================
  {
    id: "unsent_songs",
    // They have not spoken since the dock until Ming Yue's bond story brings them back together.
    flag: "bond_mingyue_complete",
    hostId: "mingyue",
    guestId: "liuqing",
    title: "The Unsent Songs",
    invitation:
      "Ming Yue asks you to the music room of the Inner Pavilion tonight. Liu Qing will be there. Ming Yue says she needs a witness, or she'll lose her nerve again.",
    hostLine:
      "Four years of songs I never sent, darling. Tonight I'm playing all of them, and I'd like you beside me so I can't run away halfway through.",
    guestLine:
      "*Liu Qing turns her wine cup slowly.* All of them? Shall we say... I've waited long enough to hear what my money bought?",
    scene:
      "*Rain needles the shutters while Ming Yue plays, and the songs are all one song: a boat on the Crimson river, a girl teaching a younger girl where to put her fingers on the strings.* *Halfway through, Liu Qing stops asking questions, for the first time in her life.* *When the last note fades, Ming Yue sets the pipa down with shaking hands and says the word she never dared to say when they quarrelled; Liu Qing answers by drawing her in by the sash and kissing her as if she's been owed it for twelve years.* *Then both of them look at you, flushed and laughing, and Liu Qing murmurs that a witness who only watches is a very poor investment.* *Ming Yue tugs you down onto the cushions between them, her fingers at your collar plucking it like a string; Liu Qing's sleeve slides from one bare shoulder and she doesn't fix it.* *The lamp gutters, and the last thing you hear clearly is Ming Yue humming, low and perfectly in tune, against your throat.*",
    declineText:
      "You kiss Ming Yue's brow and tell her this song belongs to the two of them first. Liu Qing hums, amused and touched. “Patron, you're terrible at business. Next time, then.”",
    repeats: [
      {
        invitation:
          "Ming Yue and Liu Qing have taken the Inner Pavilion roof for the night, with a jar of plum wine and one pipa between them. Ming Yue is teaching Liu Qing to play. Liu Qing is very bad at it, on purpose.",
        hostLine:
          "Darling, she's holding my pipa like a ledger. Come up and help me correct her fingers. All ten of them. Slowly.",
        guestLine:
          "*Liu Qing plucks a gloriously wrong note.* Shall we say I learn faster with an audience, patron? Mm. Or with a reward.",
        scene:
          "*The roof tiles are still warm from the day, and the whole sect's lanterns glow below like a second sky.* *Ming Yue sits behind Liu Qing with her arms around her, guiding her fingers on the strings, and every wrong note costs a kiss on the neck, and Liu Qing has never played so badly in her life.* *“You're a terrible investment, patron,” Liu Qing murmurs when you settle in front of them, “and I keep buying,” and she sets the pipa aside to pull you close by the collar.* *Ming Yue hums the old river song against both your shoulders, perfectly in tune, while sashes loosen one note at a time.* *When the plum wine tips over and runs down the tiles, nobody stops to save it.*",
      },
      {
        invitation:
          "Liu Qing has hired a pleasure boat on the Crimson river, the same kind she and Ming Yue were once sold onto. Tonight they own it. They want you aboard when they cast off.",
        hostLine:
          "We swore we'd ride one of these as free women someday, darling. Today we bought the whole boat. Come and help us christen it properly.",
        guestLine:
          "*Liu Qing lounges at the prow, trailing her fingers in the dark water.* Shall we say the old customers would faint? Mm. Let them.",
        scene:
          "*The boat drifts down the Crimson river under a fat red moon, silk curtains stirring and paper lanterns swaying from the eaves.* *Ming Yue plays the first song she ever learned here, and her voice cracks halfway through, and Liu Qing stops the music with a kiss instead of a question.* *“No one sells us anything now,” Ming Yue whispers, reaching for you with one hand and Liu Qing with the other, “except what we give away.”* *They give it away freely: robes sliding to the lacquered floor, laughter spilling across the water, the curtains drawn tight against the moon.* *The boat drifts on, unsteered, all the way to dawn, and none of the three of you minds where it takes you.*",
      },
    ],
    minAffection: 70,
    minChapter: 5,
    requires: "lovers",
  },
  {
    id: "the_contract_she_bought",
    // They have not spoken since the dock until Ming Yue's bond story brings them back together.
    flag: "bond_mingyue_complete",
    hostId: "liuqing",
    guestId: "mingyue",
    title: "The Contract She Bought",
    invitation:
      "A folded note in your sleeve, in Liu Qing's elegant hand: three lines of intelligence, then a fourth inviting you to her private salon, where Ming Yue is already waiting in very little silk.",
    hostLine:
      "I have a confession, my dear, and a gift, and a very wide bed. Shall we say I'll give them in that order?",
    guestLine:
      "*Ming Yue, lounging on the bed, plucks one wicked chord.* She says that, darling, but she never keeps her lists in order.",
    scene:
      "*Liu Qing's salon smells of plum wine and sandalwood, its silk screens painted with cranes that seem to look away on purpose.* *She lays an old, creased paper on Ming Yue's knee: the freedom contract of a young pipa player, bought out four years ago with money that never came from anyone's savings.* *Ming Yue reads it twice, goes very quiet, then hauls Liu Qing down by the collar and kisses her hard enough to scatter hairpins across the floor.* *“You, too,” she breathes at you over Liu Qing's shoulder, “don't you dare stand there and look composed.”* *Liu Qing undoes your sash with the unhurried grace of someone who has rehearsed it, naming each knot aloud as it falls; Ming Yue's laughter turns into something lower and much more musical.* *Silk, then skin, then the lamp knocked over by somebody's careless heel, and darkness, and three people who have all stopped keeping count.*",
    declineText:
      "You return the note with a fourth line of your own: tonight belongs to the confession. Liu Qing reads it and laughs softly. “Then I'll owe you one, my dear. I always collect.”",
    repeats: [
      {
        invitation:
          "Liu Qing is holding a private 'auction' in her salon. The lots are kisses, the currency is secrets, and Ming Yue has announced she'll be bidding in songs. Your attendance is required as the only buyer with any credit.",
        hostLine:
          "Lot one, my dear: one kiss, location of the buyer's choosing. Shall we open the bidding at one secret? Mm. Ming Yue's already cheating.",
        guestLine:
          "*Ming Yue strums a shamelessly suggestive chord.* That's not cheating, darling, that's a very competitive bid.",
        scene:
          "*The salon is lit with a single lamp and a gavel made of jade, and Liu Qing conducts the auction in her best courtesan's purr, every lot more scandalous than the last.* *You bid secrets; Ming Yue bids verses; and by lot six Liu Qing has abandoned all pretence and is selling herself, sash first, to the highest bidder.* *“Sold,” she breathes, “to both of you, and I'm keeping the profit,” and she pulls you down onto the wide bed beside Ming Yue.* *The gavel rolls off the table and clatters to the floor, forgotten.* *Later, Ming Yue insists the bidding was rigged, and Liu Qing insists, mm, that this was the point.*",
      },
      {
        invitation:
          "Ming Yue has booked the rose bath of the finest bathhouse in the Jade Metropolis and invited you and Liu Qing. For once she says she's the one setting the terms.",
        hostLine:
          "Twelve years she managed me, darling. Tonight I manage her. Come and watch me do it. Bring nothing, wear less.",
        guestLine:
          "*Liu Qing, already shoulder-deep among floating petals, raises one eyebrow.* Shall we say I'm... intrigued? I've never once been the one surprised. Mm. Surprise me.",
        scene:
          "*The bath is marble and steam and a scatter of red petals, and Ming Yue, who always let Liu Qing lead, slips into the water and takes her chin in her hand.* *She gives orders in a lazy, musical voice, where to sit, when to breathe, whom to kiss next, and Liu Qing, astonished, obeys every one with a soft delighted hum.* *You become Ming Yue's second instrument, played in turn, each touch a note in some long piece she has clearly been composing for years.* *Liu Qing is the first to lose her composure, laughing helplessly into your shoulder that she should have bought this contract long ago.* *Steam rises, petals scatter, and the bath attendants are wisely told not to come back until morning.*",
      },
    ],
    minAffection: 85,
    minChapter: 7,
    requires: "lovers",
    afterScene: "unsent_songs",
  },
  {
    id: "foxfire_and_cold_hands",
    hostId: "meiying",
    guestId: "shuyao",
    title: "Foxfire and Cold Hands",
    invitation:
      "Mei Ying invites you to the soul-lantern hall at midnight, 'to annoy the ghost'. Shu Yao has, against all precedent, not told her to leave.",
    hostLine:
      "Darling liar, I need a witness. I'm going to tease a four-hundred-year-old ghost until she admits she keeps my lanterns. Bring warm hands. She has cold ones.",
    guestLine:
      "*Shu Yao doesn't look up from her lantern.* This one keeps nothing. If it please you both, mind the wicks.",
    scene:
      "*The hall is a sea of soul-lanterns, blue and quiet, and Mei Ying fills it with a dozen illusory copies of herself, each one a little less dressed and a little more insulting.* *Shu Yao walks straight through all twelve without blinking and stops in front of the real one, close enough that her breath frosts the fox's lips.* *“Four hundred years,” the ghost says softly, “and you still think this one can't tell which of you is real.”* *Mei Ying's tails go rigid, and for once she has nothing clever to say; it is Shu Yao who kisses her, cool and unhurried, while the lanterns flare gold all around them.* *They reach for you together, one hand burning and one like moonlit water, and you warm Shu Yao's fingers between your palms while Mei Ying's real tail curls possessively around both your waists.* *Somewhere a wick hisses out, then another, and another, until the only light left is fox-fire.*",
    declineText:
      "You bow out and leave them to their lanterns. Behind you Mei Ying protests loudly, and Shu Yao says something too quiet to hear, and the protesting stops.",
    repeats: [
      {
        invitation:
          "Mei Ying has stolen Empress Ye Mo's throne room for the afternoon again, and wants you and Shu Yao to help her enjoy it before the Empress notices. Shu Yao has brought a lantern 'in case the fox needs supervision'.",
        hostLine:
          "Darling liar, I've stolen the earrings, the throne and the whole hall. Come and help me commit treason in comfort. The ghost is our lookout. She's terrible at it.",
        guestLine:
          "*Shu Yao drifts in through the wall.* This one is an excellent lookout. This one simply does not intend to look.",
        scene:
          "*The obsidian throne room is empty and echoing, and Mei Ying drapes herself over the throne with Ye Mo's earrings swinging from her ears, crowned in pure cheek.* *Shu Yao sets her lantern down at the foot of the dais and, very calmly, climbs into the fox's lap, which is the one thing Mei Ying did not foresee.* *“You're on the Empress's throne,” Mei Ying says faintly. “So are you,” the ghost replies, and kisses her, and then turns her cool mouth to yours.* *Earrings, hairpins, layers of silk and illusion slide down the throne steps one by one, and Mei Ying's real tail lashes happily against your knees.* *When footsteps sound far down the hall, Shu Yao simply waves her hand, and every lantern in the throne room goes out.*",
      },
      {
        invitation:
          "Shu Yao invites you and Mei Ying for a midnight walk through the old tomb gardens of the Abyss. She has promised to teach the fox a ghost's trick. Mei Ying has promised to behave. Nobody believes her.",
        hostLine:
          "If it please you both, this one would like to show you where this one walks when the lanterns are lit and no one is waiting. Hold this one's hands. Do not let go.",
        guestLine:
          "*Mei Ying, tail fluffed with nerves.* Walking through walls. Me. Darling, if I end up stuck halfway through a mausoleum, I'm haunting you.",
        scene:
          "*The tomb garden is silver with moonlight and white night-flowers, and Shu Yao leads you both by the hand straight through an old stone wall, into a hidden courtyard nobody living has seen in four hundred years.* *It feels like cool water, then like silk, and Mei Ying comes out the other side laughing in amazement and clinging to you both.* *For once the ghost leads everything: she lays the fox down on a bed of moon-blossoms, and slips her cold fingers into your collar, and tells you both, softly, exactly what this one would like.* *Mei Ying, nine hundred years old and utterly unguarded, does as she's told, and you do too.* *Above you the night-flowers close one by one, as if out of courtesy.*",
      },
    ],
    minAffection: 75,
    minChapter: 8,
    requires: "lovers",
  },
  {
    id: "the_veil_lifted",
    hostId: "shuyao",
    guestId: "meiying",
    title: "The Veil Lifted",
    invitation:
      "Shu Yao leaves a key on your pillow: the key to the locked room, where four hundred years of Mei Ying's lanterns are kept. She asks you to come at the third watch. The fox is invited too.",
    hostLine:
      "This one has kept a room for four centuries. If it please you, this one would like to stop keeping it, and to stop waiting, both on the same night.",
    guestLine:
      "*Mei Ying stares at the door, ears flat.* You kept them. All of them. You absolute… no. I'm not crying. Foxes don't. Open it.",
    scene:
      "*Inside, the lanterns hang from every beam in the room, four hundred years of fox-fire, each one dated in Shu Yao's small careful brush.* *In the middle stands the ghost in the crimson wedding veil she died in, her hands folded and perfectly still.* *“Not a vow,” she says. “This one doesn't want to be tied. Only seen.” She looks at you both. “Lift it.”* *Mei Ying lifts one side with trembling claws and you lift the other, and the face beneath is not a corpse-bride's at all but a young woman who is smiling, astonished at herself.* *The veil drifts to the floor; the wedding robe follows it, layer by crimson layer, and Mei Ying lets every illusion drop until only one true tail and one true heart are left in the lantern-light.* *Shu Yao's cool hands find you both, and she whispers that she has waited long enough for one lifetime, and that tonight she would very much like not to stop.*",
    declineText:
      "You kiss the key and leave it in Mei Ying's palm instead; some doors should be opened by two. Shu Yao inclines her head, the barest smile under the veil. “Another night, then. This one is very good at waiting. This one would rather not be.”",
    repeats: [
      {
        invitation:
          "A year has passed since the veil came off. Shu Yao invites you and Mei Ying to the lantern room again, which is no longer locked. She has something new to hang.",
        hostLine:
          "This one has kept a lantern for every night for four hundred years. Tonight this one would like to light one of this one's own. For both of you.",
        guestLine:
          "*Mei Ying, pretending to examine her claws.* I'm not emotional. Foxes aren't. I've simply brought a handkerchief for you, darling, because you're going to cry.",
        scene:
          "*The door stands open now, and the room is brighter than ever, four centuries of fox-fire and, newest of all, a single lantern of Shu Yao's own making, painted with a fox, a ghost and a third figure in a Sovereign's robe.* *She hangs it from the central beam herself, in a red gown she chose because she likes the colour and for no other reason at all.* *Mei Ying uses the handkerchief herself within a minute and denies it in the next breath, and Shu Yao kisses the denial right off her mouth.* *Then they turn to you together, unhurried and certain, as if this were a ritual they had been practising, and the red gown slips from Shu Yao's shoulders under two pairs of hands.* *The new lantern sways above you, burning steadily, all night.*",
      },
      {
        invitation:
          "Mei Ying asks you and Shu Yao to a maple grove on the edge of the Abyss, where her clan's warren stood before it burned. She has never brought anyone there. She says she wants to make it a place she likes again.",
        hostLine:
          "Two hundred years I avoided this hill, darling. Tonight I'd like better memories here. Help me make some. The ghost has promised to be scandalous.",
        guestLine:
          "*Shu Yao, a lantern in her hands.* This one promised nothing. This one simply intends to be very attentive.",
        scene:
          "*The grove is red with autumn maples and quiet as a held breath, the old burned stones still visible under the leaves.* *Mei Ying lets every illusion fall away here, all eight borrowed tails, and stands with her one true tail and the old scars at its root bared to the moonlight.* *Shu Yao touches the scars with cool, careful fingers and kisses each one, and the fox makes a sound she has not made in two centuries.* *You hold her from behind while the ghost holds her from the front, and the grief in her slowly turns to something warm and laughing and hungry, and she pulls you both down into the drift of red leaves.* *Foxfire kindles among the maples, one small flame at a time, until the whole hill glows.*",
      },
    ],
    minAffection: 88,
    minChapter: 9,
    requires: "lovers",
    afterScene: "foxfire_and_cold_hands",
  },
  {
    id: "leaves_and_ink",
    hostId: "yaoling",
    guestId: "xiuyin",
    title: "Leaves and Ink",
    invitation:
      "Yao Ling bounces into your study with a lantern and an excuse: she needs your help 'carrying books' in the Scripture Tower tonight. Xiu Yin is reading there. This is apparently a coincidence.",
    hostLine:
      "Mm-hm! Very heavy books, Sunlight! Enormous! And Xiu Yin's up there all alone, and she forgets to eat, and I brought peaches, and… I just want you to come, okay?",
    guestLine:
      "*From the top of a ladder, Xiu Yin drops an entire array folio.* I am… mm. Not alone. Evidently. That is… lovely… inconvenient. Inconvenient, I mean.",
    scene:
      "*The Scripture Tower at night is all lamplight, dust and the scent of old paper, and Yao Ling chatters for a full quarter-hour about bark density before she runs out of words.* *Xiu Yin, who has been silent the whole time, quietly turns her folio around: every margin is filled with one name, Yao Ling's, written over and over in her precise, beautiful hand.* *Yao Ling stares at it, and then at Xiu Yin, and her ears go pink to the tips. “Oh,” she says. “Oh! It wasn't about the bamboo!”* *She kisses the scholar clumsily and joyfully, knocking a stack of scrolls off the table, and Xiu Yin makes a small astonished sound and reaches blindly for your sleeve to steady herself.* *You end up on the reading-room cushions with a fairy in your lap and a scholar against your shoulder, both of them laughing, shy and bold by turns, and taking it in turns to kiss you whenever the other needs to catch her breath.* *Then Xiu Yin snaps her fingers, the lamps sink low, and a ward hums shut around the alcove: an array built, she admits, for exactly this.*",
    declineText:
      "You carry exactly one book upstairs and leave the two of them with the peaches. On the stairs you hear Yao Ling say “Oh!” and then nothing at all for a very long time.",
    repeats: [
      {
        invitation:
          "Yao Ling has invited you and Xiu Yin to the herb greenhouse at night, to teach the scholar the names of the moon-blooming herbs. Xiu Yin has brought a notebook. She has not written a single herb in it yet.",
        hostLine:
          "Mm-hm! Night-lily, moon-moss, dew-orchid... and this one's called 'kiss-me-quick', I just named it! Sunlight, hurry, she's blushing at the moon-moss and it's not even rude moss!",
        guestLine:
          "*Xiu Yin, pen frozen above the page.* I am… mm. Taking notes. Careful notes. Of the… herbs. Yes.",
        scene:
          "*The greenhouse is humid and fragrant, every moon-blooming flower open at once, and Yao Ling walks barefoot among them introducing each one like an old friend.* *Xiu Yin follows with her notebook, and every page is filled not with herbs but with small exact sketches of the fairy, and Yao Ling finds them and squeals with delight.* *“You're supposed to be learning!” she protests, and Xiu Yin says, very quietly, “I am,” and kisses her among the dew-orchids.* *They pull you in between them on a bed of soft moss, Yao Ling naming every place she kisses after a different flower, and Xiu Yin correcting her botany in a voice that keeps breaking.* *The night-lilies close at dawn, long after anyone in the greenhouse stopped paying attention to them.*",
      },
      {
        invitation:
          "Xiu Yin has unlocked the Mist Pavilion, the tower she shut herself in for three years, and invites you and Yao Ling inside. Nobody but her grandmother has ever crossed the threshold.",
        hostLine:
          "This is where I hid. I would like it to be… mm. Where I stopped hiding. With you both. I have tidied. Twice.",
        guestLine:
          "*Yao Ling, peeking in wide-eyed.* Oh! It's full of your teacher's notes! And there's my name on the wall! Lots of times! Xiu Yin, you said you burned those!",
        scene:
          "*The tower is all scrolls and arrays and lamplight, and one wall is covered in pages Xiu Yin swore she burned, every margin full of Yao Ling's name.* *Xiu Yin takes up her flute and plays the dusk piece she always played outside the fairy's window, and for the first time in her life she does not miss a single note.* *Yao Ling cries, laughs, cries again, and climbs into the scholar's lap mid-song, and the last bar is never finished.* *You find yourself drawn down onto the reading-mat between them, Xiu Yin unpinning her hair with a calm that only lasts until Yao Ling kisses her neck.* *The lamps sink low on their own; somewhere in the dark, an array the scholar drew years ago hums quietly awake.*",
      },
    ],
    minAffection: 70,
    minChapter: 6,
    requires: "lovers",
  },
  {
    id: "rain_on_the_bamboo",
    hostId: "xiuyin",
    guestId: "yaoling",
    title: "Rain on the Bamboo",
    invitation:
      "Xiu Yin sends you a diagram instead of a letter: a warded pavilion in the bamboo grove below the Mystic Herb Terrace, a rainstorm drawn in neat lines, and three small figures inside it.",
    hostLine:
      "I have calculated the storm. It will last until dawn. The ward is soundproof. Yao Ling is… mm. Already there. I would like you there too. That is all. That is… that is all.",
    guestLine:
      "*Yao Ling, barefoot on the pavilion steps, is catching rain in both hands.* Sunlight! She drew us a storm! Weather, for me, out of ink! Hurry up, I'm getting soaked. On purpose.",
    scene:
      "*Summer rain drums on the bamboo and runs in silver ropes off the pavilion eaves, and inside the ward the air is warm and still and smells of green things.* *This time it's Xiu Yin who leads, which surprises all three of you, most of all her: she unpins Yao Ling's damp hair with exact, careful fingers and tells her, without stammering once, precisely what she has wanted to do for a year.* *Yao Ling's leaves, the little sprigs she forgets to hide, burst into flower all along her collarbones, and she laughs and hides her face in your chest.* *Xiu Yin turns to you next and loosens your collar as methodically as she'd unpick a seal, murmuring a correction every time Yao Ling helps, until the corrections become a melody and the melody becomes breath.* *Wet silk peels away, and the scholar lays her flute carefully aside, the first instrument she has ever put down without finishing the piece.* *The rain keeps its schedule perfectly. Nobody inside the ward hears it.*",
    declineText:
      "You fold the diagram and send it back with one line altered: two figures instead of three, this storm. Xiu Yin returns it within the hour, corrected again: “Next storm, three. …Mm. Calculated.”",
    repeats: [
      {
        invitation:
          "Xiu Yin has calculated a snowstorm this time. Yao Ling hates the cold. So the scholar built the warmest ward on the mountain in the bamboo pavilion, with a brazier, and Yao Ling has declared she is in charge tonight.",
        hostLine:
          "*Yao Ling, bundled in three of your robes.* Sunlight! It's snowing and I'm a plant and I'm cold and I'm the boss tonight! Xiu Yin agreed! Mm-hm! Get in here and be warm at me!",
        guestLine:
          "*Xiu Yin, adding charcoal with exact precision.* I did agree. I am… mm. Curious what she will command. I have prepared for eleven possibilities.",
        scene:
          "*Snow sifts down on the bamboo outside, but inside the ward it's warm as early summer, the brazier glowing and the air smelling of green tea.* *Yao Ling sheds your robes one by one as she warms up, issuing cheerful, outrageous orders, and none of them are among the scholar's eleven possibilities.* *Xiu Yin obeys every one with a small astonished “Oh,” then a smaller “…mm,” then no words at all.* *You are ordered to the middle of the furs, and kissed, and commanded to kiss, and Yao Ling laughs and blooms with tiny white flowers along her shoulders whenever she's pleased, which is constantly.* *The snow falls on schedule until dawn, and nobody inside the ward is cold for a moment of it.*",
      },
      {
        invitation:
          "It's Yao Ling's three hundred and first sprouting day. Xiu Yin has drawn an array on the herb terrace that blooms when touched by joy, and invites you to help her test it. Yao Ling doesn't know yet.",
        hostLine:
          "The array responds to… mm. Happiness. Strong happiness. I require a test subject. And a second test subject. To be thorough.",
        guestLine:
          "*Yao Ling, arriving with mud on her knees.* What's all this glowing? Is that for me? Is it my sprouting day? It IS! Sunlight, she remembered! Nobody remembers mushrooms' birthdays!",
        scene:
          "*The terrace is laced with faint silver lines, and every time Yao Ling laughs, a ring of spirit-flowers opens around her bare feet.* *Xiu Yin kisses her, very deliberately, and the whole terrace bursts into bloom at once, white and gold and pink, so bright that the two of them stare and then dissolve into giggles.* *“Thorough,” Xiu Yin reminds you breathlessly, and draws you into the circle of flowers, and the array blooms brighter still.* *Robes are laid aside on the soft new petals, the scholar's precise hands growing bolder and the fairy's bright ones growing slower and sweeter.* *By midnight the terrace is a meadow, and Xiu Yin pronounces the experiment an overwhelming success, in a voice that is not at all composed.*",
      },
    ],
    minAffection: 85,
    minChapter: 8,
    requires: "lovers",
    afterScene: "leaves_and_ink",
  },
  {
    id: "moon_on_the_railing",
    hostId: "waner",
    guestId: "qingxue",
    title: "Moon on the Railing",
    invitation:
      "Ye Wan'er sends word that she and the frost saintess will settle their quarrel tonight in the moonlit plum pavilion, and that the Sovereign must referee. Su Qingxue has, astonishingly, agreed.",
    hostLine:
      "My saint~ our little icicle challenged me to a duel. Sword against fan, winner names a forfeit. I need a judge who won't be bribed. Or who will. Either is fun.",
    guestLine:
      "*Qingxue, sword drawn, does not look at either of you.* One: I did challenge her. Two: I will win. Three: you are both to stop smiling. Now.",
    scene:
      "*The duel is beautiful and short: frost spreads across the pavilion floor, the fan snaps open and shut, and on the ninth exchange Qingxue's blade slices clean through Wan'er's sash ribbon and stops a finger from her throat.* *“Forfeit,” the saintess says, breathing hard.* *Wan'er smiles slowly with the edge at her neck and asks what she wants, and the silence goes on far too long, and Qingxue's ears turn scarlet in the moonlight.* *“That you stop pretending you do not watch my forms,” Qingxue says at last, “because I have never once stopped watching yours,” and she drops the sword and kisses Wan'er as fiercely as she fights.* *Wan'er, for the first time in her life, forgets her lines; she clutches the saintess's robes and reaches back blindly for you, laughing breathlessly that the referee has to award the point properly.* *Plum petals fall through the frost, the fan lies forgotten on the floor, and Qingxue numbers the knots of your robe aloud as she undoes them, one, two, three, until she loses count.*",
    declineText:
      "You declare the duel a draw and leave them to argue about it. Wan'er pouts magnificently; Qingxue looks relieved and disappointed in equal measure. Neither of them leaves the pavilion.",
    repeats: [
      {
        invitation:
          "Su Qingxue has challenged Ye Wan'er to a rematch on the rooftops of the Inner Pavilion, at midnight, and named the Sovereign referee again. Wan'er has accepted, and announced she is wearing her cheapest sash.",
        hostLine:
          "My saint~ she's going to cut my sash again. I've bought a very cheap one for the occasion. And very little underneath it. Come referee. Closely.",
        guestLine:
          "*Qingxue, already on the ridge-beam with her sword drawn.* One: I shall win again. Two: she is being impossible. Three: I am provoking her first this time. Watch.",
        scene:
          "*They duel along the ridge-tiles under a high white moon, fan against frost, and this time it is Qingxue who taunts, coolly listing every one of Wan'er's flaws in numbered order.* *Wan'er laughs so hard she nearly falls off the roof, and the saintess catches her by the waist and doesn't let go.* *The cheap sash parts under one flick of the blade, as promised, and Wan'er gasps theatrically and then not at all theatrically.* *You end the duel the only fair way, drawing both of them down onto the warm tiles in the shadow of the eaves, and the saintess begins numbering kisses instead of flaws.* *She loses count at eleven. She does not seem to mind.*",
      },
      {
        invitation:
          "Ye Wan'er has staged a private play in the empty theatre hall: 'The Saint and the Seductress', a script she wrote years ago. Su Qingxue has read it and found the ending unacceptable. She intends to rewrite it on stage.",
        hostLine:
          "My saint~ in my original draft the saint slays the seductress in act three. Our little icicle has notes. Come sit in the front row. The only row.",
        guestLine:
          "*Qingxue, in costume, holding a prop sword.* The ending is wrong. One: the saint does not slay her. Two: the saint does something else entirely. Three: you will see.",
        scene:
          "*The theatre hall is dark except for the stage lanterns, and they play the old script word for word, Wan'er's purring villainess and Qingxue's stiff, magnificent saint.* *At act three the saint raises her sword, and pauses, and drops it, and drags the seductress into the most scandalous kiss ever performed on any stage in the Nine Provinces.* *“That,” Qingxue announces to the audience of one, scarlet to the ears, “is the correct ending.”* *Wan'er, laughing and breathless, calls for the director to join the final scene, and you climb onto the stage between them as the costumes begin to come apart.* *The stage lanterns burn down one by one, and the curtain, at last, comes down on its own.*",
      },
    ],
    minAffection: 75,
    minChapter: 5,
    requires: "lovers",
  },
  {
    id: "the_saint_falls_on_purpose",
    hostId: "qingxue",
    guestId: "waner",
    title: "The Saint Falls on Purpose",
    invitation:
      "Su Qingxue asks you, very formally, to her chamber at the first snow. She has invited Ye Wan'er too. She says she has a request for the both of you, and that she has thought about it for nine days.",
    hostLine:
      "{fullName}. Ye Wan'er. I have been the Alliance's shining example since I was six. I would like, tonight, to be shown something else. By the two of you. That is my request.",
    guestLine:
      "*Wan'er actually goes pale under her rouge.* Saintess... are you asking me to corrupt you? Me? With him watching? I… give me a moment. I didn't write this scene. I'm not prepared~",
    scene:
      "*Qingxue's chamber is austere (a sword rack, a plain bed, snow ghosting against the paper windows) and she stands in the middle of it with her hair already down.* *“One,” she says, unlacing her outer robe with steady fingers, “I am choosing this. Two, I know exactly what she is. Three…” and she hands Ye Wan'er the sash, “…teach me.”* *Wan'er, who has seduced princes for sport, takes the sash as if it were made of glass, and her kiss when it comes is gentle and almost reverent, and it is Qingxue who deepens it.* *The saintess learns quickly, with a duellist's focus; within minutes it's the enchantress who is gasping and laughing and begging you, of all people, to help her keep up.* *Frost blooms across the window lattice and melts at once from the heat of the room; the white robe slips to the floor beside the crimson one, and Qingxue pulls you down onto the plain little bed with both of them.* *“Do not be gentle,” she tells you both, perfectly composed, perfectly certain, and then she isn't composed at all.*",
    declineText:
      "You tell her the request honours you, and that some lessons should be savoured, not rushed. Qingxue nods, entirely unoffended. “Then I will ask again. I am patient. I am also,” she adds, glancing at Wan'er, “very determined.”",
    repeats: [
      {
        invitation:
          "Su Qingxue has decided it's her turn to teach. She invites you and Ye Wan'er to an ice cave above the Mountain Gate for a lesson in a saint's discipline: perfect stillness. Wan'er has never been still in her life.",
        hostLine:
          "Ye Wan'er taught me something. I am returning the favour. One: sit. Two: do not move. Three: whoever moves first loses.",
        guestLine:
          "*Wan'er, already fidgeting.* A contest of stillness, my saint~ against a frost saintess. In an ice cave. I've lost before it began, haven't I? ...Good.",
        scene:
          "*The cave glows blue, walls of old ice and a floor of furs, and Qingxue sits cross-legged and serene while Wan'er tries very hard not to squirm.* *The saintess's lesson is cruel and simple: she kisses Wan'er's throat, slowly, and Wan'er must not move; then yours, and you must not either.* *Wan'er lasts eight breaths before she breaks and pulls the saintess down into the furs, laughing and furious and utterly defeated.* *“You lose,” Qingxue says, perfectly composed, and then you move too, and she stops being composed at all.* *The ice walls drip and glitter in the heat of the cave until morning.*",
      },
      {
        invitation:
          "The Righteous Alliance has invited Su Qingxue home to Azure Peak for a banquet in her honour. She has brought you and Ye Wan'er as her guests, and requested a single guest chamber. Wan'er is speechless with admiration.",
        hostLine:
          "The elders will be sleeping two halls away. One: I chose that deliberately. Two: I want them to wonder. Three: close the door.",
        guestLine:
          "*Wan'er, clutching the doorframe.* Under the elders' own roof. My saint, she's worse than me. I've never been so proud of anyone in my life~",
        scene:
          "*The chamber is the very one Qingxue slept in as a disciple, plain white walls, a training sword on the rack and a window that looks out over the Azure Peak snows.* *She takes off the Alliance's ceremonial robes as if shedding a skin, and hangs them on the rack, and turns around wearing nothing but her composure.* *Wan'er makes a sound like a cat seeing cream, and the saintess pulls her close and kisses her with all the calm ferocity of someone who has finished asking permission from anyone but the people in this room.* *The three of you are very quiet, for a while, and then you aren't, and somewhere two halls away an old elder turns over in his sleep and wonders.* *At dawn Qingxue attends the farewell breakfast with a perfectly straight back, and only her ears give anything away.*",
      },
    ],
    minAffection: 88,
    minChapter: 7,
    requires: "lovers",
    afterScene: "moon_on_the_railing",
  },

  // ===================================================================
  // CLOSE FRIENDS, SISTERS, MENTORS — and rivals with a friendship underneath
  // ===================================================================
  {
    id: "the_kettle_for_three",
    hostId: "sutang",
    guestId: "linyue",
    title: "The Kettle for Three",
    invitation:
      "Su Tang slips you a cup with a note at the bottom: her little room above the tea terrace, tonight, and Little Mushroom has finally agreed to come. 'Don't you dare be late, it took me four days.'",
    hostLine:
      "Between you and me, she's been working up to this for a month, and I've been working up to it for a year, and you're the only one who's been calm about any of it, which is extremely annoying, so come be calm at us.",
    guestLine:
      "*Lin Yue clutches her teacup with both hands.* I... I asked Su Tang if it would be strange. She said it would be the least strange thing on this mountain. ...I'm sorry. I mean… I'm not sorry. Senior Brother. {name}. Please come.",
    scene:
      "*Su Tang's room is tiny and warm, crowded with kettles and ledgers and a quilt she stitched from old tea-house aprons.* *For once she doesn't chatter; she pours three cups and sits on the bed with her knees drawn up, and it is Lin Yue, of all people, who sets her cup down first.* *“I was written to die,” the little healer says, very firmly. “So I'm not going to waste anything,” and she kisses Su Tang on the mouth, quick and brave, and then turns, scarlet to the ears, and kisses you.* *Su Tang makes a sound halfway between a laugh and a sob, says “Little Mushroom, you absolute thief,” and pulls both of you down into the quilt.* *There is a great deal of giggling, a knocked-over kettle, Lin Yue's fingers solemnly checking your pulse and then Su Tang's and losing count of both, and two best friends discovering, with delight, how much they had never said.* *When the lamp finally goes out, Su Tang's voice in the dark is short and steady and certain: “Stay. Both of you.”*",
    declineText:
      "You drink one cup with them and kiss them each goodnight. Su Tang sighs dramatically; Lin Yue looks relieved and determined at once. “Next time,” she says, “I'll be braver.” Su Tang mutters that she's already terrifyingly brave.",
    repeats: [
      {
        invitation:
          "Lin Yue invites you and Su Tang to her healer's room this time, for 'a thorough examination of you both'. She's been studying with Shen Lian. Su Tang is, for once, speechless.",
        hostLine:
          "I'm hosting tonight. Teacher Shen Lian says a healer should be confident. So. Lie down, both of you. I'm going to... check everything. Thoroughly. I'm not sorry.",
        guestLine:
          "*Su Tang, perched on the edge of the cot, unusually pink.* Little Mushroom has gone completely mad and I love it, between you and me, I've never been so nervous in my life, is this how you feel all the time?",
        scene:
          "*Lin Yue's room smells of dried lotus and clean linen, rows of tidy jars on the shelves, and she rolls up her sleeves with an air of grave medical purpose.* *She takes Su Tang's pulse, then yours, then Su Tang's again, and announces in her softest voice that both are dangerously fast and must be treated at once.* *The treatment involves a great many kisses, applied with a healer's patience and none of her old apologies.* *Su Tang, who usually talks through everything, can only manage short, flat, breathless words, and Lin Yue looks delighted every time.* *“Thorough,” the little healer says firmly, and draws the curtain around the cot.*",
      },
      {
        invitation:
          "Su Tang has climbed onto the tea terrace roof with a quilt, a kettle and Lin Yue, to watch the shooting stars. She says each falling star is worth one cup of tea and one wish. She's saving the wishes for you.",
        hostLine:
          "They say, between you and me, a wish on a falling star comes true if you kiss someone before it fades, so I've been kissing Little Mushroom every star and we've had eleven, come help, we're running out of time.",
        guestLine:
          "*Lin Yue, under the quilt, giggling.* Twelve. She lost count. She never loses count. I think the stars are winning.",
        scene:
          "*The night sky above the tea terraces is streaked with silver, star after star after star, and the three of you lie wrapped in the old apron-quilt with a kettle warming on a charcoal pot.* *Su Tang keeps score aloud in cups of tea, and every time a star falls, somebody kisses somebody, and the rule gets less strict with every star.* *Lin Yue, braver than ever, makes her wish on the brightest one and won't say what it was, only takes your hand and slips it under the quilt.* *The kettle boils over and nobody moves to take it off the coals.* *By the last falling star there are no more wishes left, because all of them have come true.*",
      },
    ],
    minAffection: 75,
    minChapter: 4,
    requires: "close",
  },
  {
    id: "dual_qi_lesson",
    hostId: "shenlian",
    guestId: "yaoling",
    title: "The Dual-Qi Lesson",
    invitation:
      "Shen Lian informs you that the Nine-Tripod Alchemy Hall is closed tonight for 'an advanced practical'. Her disciple Yao Ling has volunteered. You are the third cultivator the formula requires.",
    hostLine:
      "Two cultivators and one very warm furnace, little Sovereign. That was the old formula. I've improved it. It now needs three. Purely for the yield, you understand.",
    guestLine:
      "*Yao Ling, sitting on the workbench swinging her bare feet.* Mm-hm! Teacher says it's very educational! I've been alive three hundred years and I've never been this educated! Come on, Sunlight, the furnace is getting cold!",
    scene:
      "*The furnace glows red-gold and the Alchemy Hall is warm as a summer noon; Shen Lian has already rolled her sleeves to the shoulder and loosened her collar 'for circulation'.* *She sits you cross-legged between them, palm to palm with Yao Ling, and lays two warm fingers under your collar to guide the qi, narrating every meridian in her driest, most scandalous clinical voice.* *Yao Ling is a dreadful student: she giggles, she fidgets, she asks forty questions, and somewhere around the Heart meridian she forgets the lesson entirely and kisses you, then twists around and kisses her teacher, bright as a sunrise.* *Shen Lian goes still for one heartbeat (the expelled elder who was told this was shameful) and then laughs, low and delighted, and kisses her disciple back, and pulls you into it too.* *The qi circles faster, hotter, three breaths and one furnace, and robes start sliding to the floor in an order that would make the Sanctuary elders faint.* *“The orthodox elders,” Shen Lian murmurs against your throat, “never got this result. Write that down, Yao Ling.” Yao Ling does not write it down.*",
    declineText:
      "You admire the formula and suggest they refine the first stage alone. Shen Lian snorts. “Coward. Charming coward.” Yao Ling waves cheerfully. “We'll save you the yield, Sunlight!”",
    repeats: [
      {
        invitation:
          "Yao Ling has announced that she's teaching Teacher a lesson for once: a herb-spirit breathing technique from the cliff cave where she first sprouted. Shen Lian is sceptical and insists on attending. So, she says, must the Sovereign.",
        hostLine:
          "*Shen Lian, arms folded.* My disciple thinks she can teach me something about circulation. I need a witness, little Sovereign. Preferably one with very open meridians.",
        guestLine:
          "*Yao Ling, beaming.* Mm-hm! Three hundred years of breathing with the cliff, Teacher! You just lie in the moss and let the light in! It's very relaxing! Mostly!",
        scene:
          "*The cave is green and glowing, soft with luminous moss and the trickle of a spring, the place where a lingzhi once decided to grow a girl.* *Yao Ling arranges you both on the moss and teaches the old breath, in through the skin like sunlight, out like slow sap, and Shen Lian's clinical commentary trails off into a startled silence.* *“Oh,” the alchemist says quietly, “oh, that's indecent, you little weed,” and Yao Ling laughs and kisses her, delighted to have finally impressed her.* *The breath passes between the three of you, warm and green and dizzy, and robes are shed so the light can reach the skin, which Yao Ling swears is the technique and Shen Lian swears is an excuse.* *Neither of them bothers to argue it for very long.*",
      },
      {
        invitation:
          "Shen Lian has a new cauldron in the Alchemy Hall, named after her master's lost Nine-Phoenix, and she wants to test the full dual-qi formula on it. She needs her disciple and her favourite patient. In that order. Supposedly.",
        hostLine:
          "Grandmaster Ling Su and I spent ten years on this formula, child. They burned the notes. I remember every line. Tonight I'm finishing it, and I want my two favourite people in the furnace's glow when I do.",
        guestLine:
          "*Yao Ling, very solemn for once.* I'll keep the fire steady, Teacher. Sunlight, hold her hand. She's pretending she isn't shaking.",
        scene:
          "*The new cauldron gleams red in the Alchemy Hall, and Shen Lian works with a stillness you have never seen in her, reciting her master's formula from memory, word by word.* *At the final stage she reaches out, takes your hand and her disciple's, and the three of you circulate your qi through the furnace together, breath to breath, exactly as the elders once called indecent.* *The cauldron rings like a bell; the pill rises gold and perfect; and Shen Lian bursts into tears and laughter at once and kisses you both as if she's drowning.* *“Forty years,” she gasps, “they called it shameful,” and Yao Ling says, “It's beautiful,” and unknots her teacher's sash with gentle fingers.* *The furnace is left to cool on its own, and nobody in the Hall goes to bed alone.*",
      },
    ],
    minAffection: 78,
    minChapter: 6,
    requires: "close",
  },
  {
    id: "the_nightingale_in_the_steam",
    hostId: "chilian",
    guestId: "mingyue",
    title: "The Nightingale in the Steam",
    invitation:
      "Demoness Chi Lian summons you to the deepest hot spring of the Crimson Gorge. Her nightingale, Ming Yue, will sing. Chi Lian makes it very clear that the singing is not the point.",
    hostLine:
      "Boy. My nightingale wants to sing for you, and I want to watch your face while she does. Get in the water. I'll decide what happens after.",
    guestLine:
      "*Ming Yue, perched on a steaming rock with her pipa, tunes one string.* She's been planning this for three days, darling. Don't tell her you can hear her heartbeat. It's terribly off-key.",
    scene:
      "*The spring is hot as a kiss and the steam is so thick the moon looks drowned, and Chi Lian lounges with one bare leg over the rim, beckoning you with a single crooked finger.* *Ming Yue plays a slow, lazy song in a low key, and every few bars she leans down to tell you exactly which note your pulse just skipped to.* *Chi Lian, in the water, is playing a different game: who looks away first, who reaches first, who asks; she circles you like a cat round a bowl of cream and refuses to touch you until you ask.* *When you ask, she laughs, triumphant, and pulls Ming Yue down into the water with you, pipa and all, and the songstress shrieks and then kisses the demoness, laughing, soaked to the skin.* *Wet silk floats away on the current; Chi Lian's hands are possessive on both of you, her voice a low purr: nothing this much fun has happened in her spring since she took the throne.* *Ming Yue hums one last chord against your shoulder, and then the steam closes over all three of you like a curtain.*",
    declineText:
      "You decline the water and stay for the song. Chi Lian narrows her eyes. “You'll pay for that, boy. Slowly.” Ming Yue just smiles and keeps playing, and the music follows you all the way home.",
    repeats: [
      {
        invitation:
          "Chi Lian has invited you and Ming Yue to her steam-throne in the Crimson Gorge. The twist, she warns you, is that tonight her nightingale will sit on the throne. Chi Lian lost a bet. She is taking it very badly, and very well.",
        hostLine:
          "Boy. Don't laugh. I lost a wager to a songstress, and the forfeit is that she rules the throne room until dawn. I'll kneel if she tells me to. Get in here and watch me hate it.",
        guestLine:
          "*Ming Yue, lounging on the steam-throne in Chi Lian's own robe, plucks one imperious chord.* Kneel, darling. Both of you. I've waited six years to say that.",
        scene:
          "*The throne room is a cavern of red stone and rolling steam, and Ming Yue sits on the demoness's throne with her pipa across her knees, utterly at ease.* *Chi Lian kneels at her feet with her jaw tight and her eyes blazing, and it is, very obviously, the most fun she has had in a century.* *Ming Yue issues orders in a lazy, musical voice, where to put hands, whom to kiss, how slowly, and the proud demoness obeys every one with a growl of pleasure.* *You are commanded closer and kissed by both of them, while the steam rises thicker and thicker around the throne.* *By dawn Chi Lian is demanding a rematch, and Ming Yue, purring, says she'll consider it.*",
      },
      {
        invitation:
          "Chi Lian has decided to invade Cloudpeak, specifically your private bath, and has brought her nightingale as a war-band. Ming Yue sends ahead a note: 'She's already in the water. Come and surrender.'",
        hostLine:
          "*Chi Lian, lounging in your bath as if she owns it.* Boy. Your water's tepid. I've fixed it. Your bath is mine now. Come and see if I'll give it back.",
        guestLine:
          "*Ming Yue, sitting on the rim with her feet in the water.* She heated it with her bare hands, darling. It's practically a hot spring. I brought music for the siege.",
        scene:
          "*Your bath has become a cauldron of steam, Chi Lian sprawled across it with one leg over the rim and the water bubbling faintly around her.* *Ming Yue plays a slow, wicked song from the edge, her feet trailing in the water, and the demoness beckons you in with a single crooked finger and makes you wait, as always.* *This time, though, you make her wait too, and her eyes narrow and then go dark with delight, and it's Chi Lian, for once, who reaches first.* *The pipa is set carefully on a dry stone, and Ming Yue slides into the water with a contented sigh, and the steam closes over the three of you like a velvet curtain.* *By morning the bath is ruined, the floor is soaked, and Chi Lian announces that she'll be invading again next week.*",
      },
    ],
    minAffection: 80,
    minChapter: 4,
    requires: "close",
  },
  {
    id: "terms_and_conditions",
    hostId: "qingcheng",
    guestId: "waner",
    title: "Terms and Conditions",
    invitation:
      "Gu Qingcheng requests your presence in the Shadow Intelligence Hall after midnight 'to negotiate a joint contract'. Ye Wan'er is co-signatory. There is wine. There are two copies of everything.",
    hostLine:
      "My lord. My younger sister in villainy and I have drafted terms concerning your evenings. We are reasonable women. We expect you to rewrite them anyway.",
    guestLine:
      "*Wan'er, already sitting on the desk with a wine cup.* Clause seven is mine, my saint~ It's the best clause. It has illustrations.",
    scene:
      "*The Hall is lit by one lamp, ledgers stacked like ramparts and the smell of amber wine over ink.* *Qingcheng reads the contract aloud in her precise courtly voice, every clause an innuendo dressed as accounting (collateral, interest, terms of possession) while Wan'er narrates the subtext in a stage whisper from the desk.* *By clause five Qingcheng has poured wine over her own fingertips and held them out to you; by clause six Wan'er has stolen the drop off your tongue with a kiss and then turned and stolen another from Qingcheng's mouth.* *“That was not in the draft,” Qingcheng says, very calmly, and then pulls the younger woman down by the collar and settles the matter properly, sisterhood and all.* *Clause seven, it turns out, does have illustrations; nobody reads past them.* *The contract ends up on the floor, wine-stained and countersigned by three very untidy hands, and the lamp goes out on Qingcheng's last dry remark that she always collects in full.*",
    declineText:
      "You take the contract home to 'review'. Qingcheng inclines her head: “Interest will accrue, my lord.” Wan'er blows you a kiss. “Clause seven stays open~”",
    repeats: [
      {
        invitation:
          "The contract is up for renewal. This time Ye Wan'er has drafted the terms, and Gu Qingcheng has agreed to sign them unread, which Wan'er considers the most romantic thing anyone has ever done for her. The signing will take place in the Phoenix Pavilion.",
        hostLine:
          "*Qingcheng, pen in hand.* I'm signing her terms blind, my lord. Professionally, it's madness. Personally, I'd like you to be there to see what I've agreed to.",
        guestLine:
          "*Wan'er, sitting on the contract.* Clause one, my saint: the spymistress is not allowed to negotiate. Clause two: you are not allowed to rescue her~ Clause three is a surprise.",
        scene:
          "*The Phoenix Pavilion's private room is all scarlet lacquer and gold leaf, and the contract lies on the table under Wan'er, who refuses to move off it.* *Qingcheng signs blind, and Wan'er reads the clauses aloud, one by one, each more scandalous than the last, and Qingcheng's composure wavers, cracks, and finally shatters into laughter.* *Clause three turns out to be you: the spymistress must spend the whole night being the one who is negotiated with.* *Qingcheng accepts with a slow, dangerous smile and lets the younger woman and her lord set every term, drop of wine by drop of wine.* *The contract ends the night on the floor again, signed by all three of you in a very untidy hand.*",
      },
      {
        invitation:
          "A scheme has just closed beautifully: the trap sprang shut at noon, and three enemies of the sect lost everything by dusk. Gu Qingcheng and Ye Wan'er are celebrating in a curtained carriage on the road back from the Metropolis, and they've saved you a seat.",
        hostLine:
          "My lord, the books balance perfectly. That deserves an audit. A long one. The carriage is slow and the road is very bumpy.",
        guestLine:
          "*Wan'er, sprawled across the cushions.* The best act three we ever wrote, my saint~ Now it's the curtain call. Get in before the horses start moving.",
        scene:
          "*The carriage is lined with silk cushions and the curtains are drawn tight, and the wheels jolt over every stone on the road south.* *Qingcheng reads the day's results aloud from her ledger like a love letter, every ruined enemy a line item, while Wan'er punctuates each with a kiss to whichever neck is closest.* *“Profit,” Qingcheng murmurs, closing the ledger and setting it aside, “must be shared among partners,” and she pulls you both close.* *The carriage lurches, someone laughs, someone's sash comes undone, and the coachman wisely decides not to stop for any reason.* *They arrive at Cloudpeak hours later than planned, and all three of you step out looking very thoroughly audited.*",
      },
    ],
    minAffection: 80,
    minChapter: 5,
    requires: "close",
  },
  {
    id: "two_who_walked_out",
    hostId: "fengzhi",
    guestId: "qingcheng",
    title: "Two Who Walked Out",
    invitation:
      "Princess Feng Zhi invites you to her spire observatory for the New Year fireworks over the harbour. Gu Qingcheng will be there; the two of them toast every year to walking out of palaces. This year they want a third cup.",
    hostLine:
      "We… I… have kept this toast for years with one friend. It is decreed that this year it has three. Come up the spire, {name}. Dismiss your guards. I've dismissed mine.",
    guestLine:
      "*Qingcheng raises her cup, eyes glinting.* To walking out with our heads high, my lord. And, tonight, to being carried back in.",
    scene:
      "*Fireworks burst over the Jade Metropolis harbour, gold and crimson, painting the star maps on the observatory walls.* *The princess and the spymaster drink to every palace they ever walked out of, and then, one cup later, to the man who made both of them want to walk into something again.* *Feng Zhi's golden hairpin slides loose beside the star charts; she doesn't touch it, only looks at you, and it is Qingcheng who reaches over and draws it out slowly so the princess's hair falls loose.* *“You always did have the better hands,” Feng Zhi murmurs, and kisses her old friend for the first time in eight New Years, regal and unhurried, as if decreeing it.* *They undress you between them like a negotiation: a clasp for a kiss, a sash for a secret, every term met with interest, the fireworks booming through the open roof.* *The last thing you see clearly is the princess's jade seal tapping thoughtfully against Qingcheng's lips, before it's set aside for better things.*",
    declineText:
      "You drink the toast and leave the two of them the spire. Feng Zhi taps her seal against her lips. “We are disappointed. I am… patient.” Qingcheng laughs. “She means next year, my lord. She's already planning it.”",
    repeats: [
      {
        invitation:
          "Princess Feng Zhi has dared Gu Qingcheng to walk back into a palace for one night: the abandoned summer palace where Feng Zhi grew up before her exile. They want you to come. It is, technically, trespassing on Feng Zhi's own childhood.",
        hostLine:
          "We were exiled from this palace at nineteen. I… I would like to make one good memory in it before I let it fall down. It is decreed. Come.",
        guestLine:
          "*Qingcheng, lantern in hand, eyes glinting.* Walking into a palace by choice, my lord. I didn't think I'd ever enjoy it. I'm enjoying it already.",
        scene:
          "*The summer palace is dust and moonlight, curtains hanging in rags, and Feng Zhi leads you both through it by memory to the bedchamber she was dragged out of the night of her exile.* *She stands in the doorway for a long moment, then laughs, and tears the dusty curtains down with her own hands, and tosses her jade seal onto the old bed.* *“Mine,” she says, and Qingcheng kisses her there in the moonlight, and then they both turn to you, regal and unhurried and certain.* *The old bed creaks under three people and eight years of dust, and none of you cares in the slightest.* *At dawn the princess leaves the palace with her head high again, and this time she's smiling.*",
      },
      {
        invitation:
          "Feng Zhi has challenged you and Gu Qingcheng to weiqi in her spire observatory. The stakes, she decrees, are articles of clothing. Qingcheng has already accused her of cheating. The game hasn't started.",
        hostLine:
          "It is decreed: each captured group costs one garment. We play to win. I play to win. You will both lose. Beautifully.",
        guestLine:
          "*Qingcheng, setting out the stones.* She cheats at weiqi, my lord. I know because I taught her how. Let's make her pay for it.",
        scene:
          "*The observatory is lit by star maps and a single lamp, and the weiqi board sits between three cushions, black and white stones gleaming.* *Feng Zhi plays like she rules, ruthless and elegant, and Qingcheng plays like she spies, patient and sly, and you play to make both of them laugh, which costs you your outer robe early.* *By the middle game the princess has lost her hairpin, her sash and her temper; by the endgame the spymistress has lost almost everything and claims she meant to.* *Nobody finishes counting the territory; Feng Zhi sweeps the stones off the board with one sleeve and pulls you both down onto the cushions.* *The game is officially declared a draw, which, she decrees, means everyone wins.*",
      },
    ],
    minAffection: 80,
    minChapter: 5,
    requires: "close",
  },
  {
    id: "two_furs_one_fire",
    hostId: "yingxue",
    guestId: "qinshuang",
    title: "Two Furs, One Fire",
    invitation:
      "A blizzard has pinned you, Ying Xue and Qin Shuang in a ranger's lodge on the Frostveil tundra. Ying Xue has lit the fire, shrugged off her wolf-fur, and announced it is a long way to morning.",
    hostLine:
      "Wind's turned, Big Cat. Snow till dawn. One fire, one pile of furs, three bodies. Practical. Qin Shuang's going to argue. Let her.",
    guestLine:
      "*Qin Shuang, very red, gripping her sabre.* I'm not ARGUING. I'm… it's COLD, that's all. That doesn't count. Stop looking at me like that, both of you!",
    scene:
      "*The lodge is one room of pine logs and furs, the fire snapping, the blizzard howling at the shutters like something that wants in.* *Ying Xue settles calmly against your side 'for the warmth' and starts teasing Qin Shuang in her flat, deadpan voice: how loudly she talks in her sleep, whose name she says, how often.* *Qin Shuang throws a boot at her, then a glove, then herself, and the two of them go rolling across the furs like wrestling cubs until Qin Shuang ends up pinned, breathless, under the ranger, with you laughing beside them.* *“Forty-two,” Ying Xue says, and kisses her, and the loud girl goes completely silent and red, then grabs the ranger by the collar and kisses her back, hard.* *“That doesn't count,” Qin Shuang gasps, and reaches for you too, “I want a rematch,” and Ying Xue says that's the most romantic thing she's ever heard.* *The fire burns down to embers; three cloaks, two sabres and one stubborn pair of boots end up in a heap by the door, and nobody in the lodge is cold any more.*",
    declineText:
      "You take the chair by the door and keep watch on the storm. Ying Xue shrugs. “Practical.” Qin Shuang throws a glove at you, then wraps herself in your cloak and falls asleep holding it.",
    repeats: [
      {
        invitation:
          "Ying Xue has found a hot spring in a tundra cave, after a long hunt, and leads you and Qin Shuang there to thaw out. She says it's practical. Qin Shuang says it's an ambush. They're both right.",
        hostLine:
          "Big Cat. Hot water, deep cave, no wind. Practical. Qin Shuang says she won't get in. Bet she does.",
        guestLine:
          "*Qin Shuang, already unbuckling her armour.* I'm getting in because I'm COLD, not because you said so! That doesn't count as you winning! Stop LOOKING!",
        scene:
          "*The cave opens onto a steaming pool lit by blue ice and the faint glow of the hot water, a rare warm place in the frozen tundra.* *Ying Xue strips without ceremony and slides in with a contented sigh; Qin Shuang lasts all of six seconds before she follows, scarlet from the heat or something else.* *The two of them splash, wrestle and argue like old friends until Qin Shuang ends up in your lap and decides, abruptly, to stay there.* *“That's two,” Ying Xue says, deadpan, and kisses her, and the sabre-girl doesn't even protest this time.* *Steam curls up into the cave, and the hunt is entirely forgotten until morning.*",
      },
      {
        invitation:
          "Qin Shuang has invited you and Ying Xue to her own room for the first time. She has tidied it. She has hidden her sabre. There are tally marks on the wall and she refuses to explain them.",
        hostLine:
          "Don't look at the wall! It's… they're duel scores! Mostly! Sit down! Both of you! I'm hosting! I can host!",
        guestLine:
          "*Ying Xue, counting the marks.* Sixty-two kisses, Big Cat. She's been keeping score. Wind's turned. This is going to be fun.",
        scene:
          "*Qin Shuang's room is small and fierce, a whetstone on the windowsill, a sabre badly hidden under the bed, and a wall covered in tally marks that she stands in front of with her arms spread.* *Ying Xue reads them aloud anyway, one by one, until Qin Shuang tackles her onto the bed to make her stop.* *“Sixty-three,” the ranger says, kissing her, and then, “sixty-four,” kissing you, and Qin Shuang groans and starts counting aloud herself.* *She is bolder in her own room than anywhere else, all thunder and impatience, tugging off sashes and ordering you both closer.* *The count goes very high that night, and in the morning there is a whole new wall of marks.*",
      },
    ],
    minAffection: 72,
    minChapter: 6,
    requires: "close",
  },
  {
    id: "the_rematch",
    hostId: "qinshuang",
    guestId: "yingxue",
    title: "The Rematch",
    invitation:
      "Qin Shuang has booked the Celestial Martial Arena for the whole night and posted a challenge on the gate: ‘REMATCH. Two against one. Sovereign must attend.’ Ying Xue has signed underneath.",
    hostLine:
      "You said the lodge didn't count. I SAID the lodge didn't count. So we're doing it again. Properly. With rules. And I'm keeping score!",
    guestLine:
      "*Ying Xue, leaning on the arena rail.* There are no rules. She just wants an excuse. So do I. Big Cat, come down here.",
    scene:
      "*The arena is empty and moonlit, sand raked smooth, and Qin Shuang stands in the middle in a light training robe with her sabre stuck point-down in the ground beside her.* *“Unarmed,” she announces. “First to make the other blush loses. I've never blushed in my life.” She is already scarlet.* *The bout lasts eleven seconds; Ying Xue sweeps her legs, you catch her before she lands, and she ends up in both your arms, furious and laughing and kissing whichever mouth is closest.* *This time there's no hesitation in her at all: she's bold as thunder, keeping score aloud, “That's one, that's TWO…”, tugging at sashes with a duellist's impatience while the ranger laughs low against her neck.* *Ying Xue's fur cloak goes down on the sand, then the training robes on top of it, and the scorekeeping dissolves into breathless, uncountable noise.* *At the very end Qin Shuang whispers your name, quietly for once, and says this one she's counting as a win.*",
    declineText:
      "You declare yourself the referee and refuse to take part. Qin Shuang yells “COWARD!” across the whole arena, then sits on the sand with Ying Xue, laughing, and you hear them sparring until dawn.",
    repeats: [
      {
        invitation:
          "The first snow has fallen, and Qin Shuang has declared a snowball war on the Mountain Gate steps. Losers must warm the winner afterwards. Ying Xue has already built a fort. It is extremely well constructed.",
        hostLine:
          "Two against one! No mercy! Loser warms the winner! I'm going to WIN! ...Somebody's going to warm me either way, right?",
        guestLine:
          "*Ying Xue, behind her fort.* Big Cat. Pick a side. Pick mine. Practical.",
        scene:
          "*The snowball war is short, loud and wildly unfair, and ends with Qin Shuang buried to the waist in a drift, laughing helplessly, and Ying Xue sitting triumphantly on the remains of her fort.* *Nobody can agree who won, so everybody loses, and everybody must be warmed.* *Back in Ying Xue's furs by the fire, three pairs of frozen hands thaw slowly against warm skin, and Qin Shuang yelps at every cold touch and then demands more.* *“That doesn't count,” she gasps when Ying Xue kisses her, and then, “AGAIN,” and the ranger obliges.* *The snow keeps falling all night, and the fire never once goes out.*",
      },
      {
        invitation:
          "Qin Shuang has reached a hundred on her tally. She insists on celebrating in the guest chamber of Queen Leng Shuang's ice palace in Frostveil, where she's staying as an honoured guest. Ying Xue says this is the most dangerous thing she's ever done.",
        hostLine:
          "A HUNDRED! That's a record! We're celebrating! In the palace! Quietly! I can be quiet! I'm being quiet NOW!",
        guestLine:
          "*Ying Xue, deadpan.* She can't. The Queen's chamber is three doors down. Big Cat, bring a gag. Practical.",
        scene:
          "*The guest chamber is carved of pale ice and hung with white furs, with a fire of blue spirit-flame that warms without melting, and Qin Shuang is trying very hard to whisper.* *She fails immediately, laughing too loud at Ying Xue's dry jokes, and has to bury her face in your shoulder to muffle it.* *“A hundred and one,” Ying Xue murmurs, kissing her throat, and Qin Shuang bites her lip so hard to stay quiet that she trembles.* *You and the ranger make it very, very difficult for her, and she makes it very, very worth it.* *In the morning, the Queen remarks at breakfast that the palace walls are thinner than they look, and Qin Shuang goes red to the roots of her hair.*",
      },
    ],
    minAffection: 85,
    minChapter: 7,
    requires: "close",
    afterScene: "two_furs_one_fire",
  },
  {
    id: "first_snow_spar",
    hostId: "ruoxi",
    guestId: "qingxue",
    title: "First Snow Spar",
    invitation:
      "Bai Ruoxi leaves three words on your door: ‘Stream. First snow.’ Below them, in a different hand, Su Qingxue has added: ‘She means tonight. I will be there. You will be there.’",
    hostLine:
      "Two swords. Two hours. She never flatters me. You never flatter me. Tonight nobody talks. Come.",
    guestLine:
      "*Qingxue, already on the frozen bank, sword drawn.* One: she is right. Two: I will not flatter her. Three: I do not intend to lose, to either of you.",
    scene:
      "*The first snow of the year is falling on the frozen stream below the Mountain Gate, and the two finest swords on the mountain spar across the ice in perfect silence.* *Frost against Shattered Glacier, blade against blade; you watch them circle for an hour, then step in, and for one more hour it's three swords and no words at all.* *It ends the way their spars always end, both of them panting, neither yielding, except tonight Ruoxi doesn't step back; she catches Qingxue's wrist, blade and all, and holds it.* *“Forty-eight,” Ruoxi says roughly. “Times I wanted to do this.” And she kisses the saintess, hard and clumsy as a first bout, and Qingxue's sword falls into the snow.* *Then they both look at you, and Ruoxi, sweat steaming on her throat, says “Wipe it,” and Qingxue says “Then the other side,” and neither of them is talking about sweat by the end of it.* *Your cloak goes down on the bank, snowflakes melting the instant they touch bare skin, and three rivals discover that the only fight none of them minds losing is this one.*",
    declineText:
      "You spar with them until midnight and then bow out. Ruoxi grunts. Qingxue nods. Neither of them sheathes her sword, and they're still out on the ice at dawn.",
    repeats: [
      {
        invitation:
          "Spring has come. The stream below the Mountain Gate has thawed, and Bai Ruoxi says the waterfall above it is perfect for cooling down after a spar. Su Qingxue has added a note: ‘She means skinny-dipping. I have agreed.’",
        hostLine:
          "Spar. Then waterfall. Water is cold. Good for the muscles. That is the reason. That is the only reason.",
        guestLine:
          "*Qingxue, sword over her shoulder.* One: it is not the only reason. Two: I will win the spar. Three: then we will discuss the waterfall.",
        scene:
          "*The spar is hard and fast and joyful, three swords flashing in the spring sunlight, and ends in a three-way draw that nobody will admit.* *Then the waterfall: cold, white and roaring, and Ruoxi strips and plunges in without hesitation, and Qingxue follows with her ears already scarlet.* *Under the roar of the water, Ruoxi presses close and says, roughly, the compliment she has rationed all winter, too low for anyone but you and the saintess to hear.* *Both of you kiss her for it, and she shoves you both under the falls and then pulls you back up again, laughing for once.* *Afterwards, wet and shivering on the sun-warm rocks, the three of you warm each other the most practical way there is.*",
      },
      {
        invitation:
          "Bai Ruoxi has asked you and Su Qingxue to walk north with her for three days, along the road she once fought her way down alone. She wants to stop at the inn where she slept the worst night of her exile. She says she wants to replace the memory.",
        hostLine:
          "Forty-seven duels on this road. One bad night at this inn. Alone. Tonight, not alone. That is all.",
        guestLine:
          "*Qingxue, setting her pack down.* I asked for one room. One: she did not object. Two: neither did I. Three: neither will you.",
        scene:
          "*The inn is small and creaky and smells of woodsmoke and rice wine, and the room is the same one Ruoxi slept in years ago, cold and alone, with her sword under her pillow.* *Tonight she puts the sword on the rack, beside Qingxue's, and stands looking at the two blades together, hilt by hilt, for the length of a held stance.* *Then she turns and kisses the saintess, and then you, slowly, without any of the fight she usually brings to everything.* *Qingxue unpins the duellist's hair with careful fingers, and Ruoxi lets her, and then lets you, and then lets herself.* *In the morning she leaves the innkeeper a whole silver tael and says nothing at all, but she's smiling.*",
      },
    ],
    minAffection: 78,
    minChapter: 6,
    requires: "close",
  },
  {
    id: "sparks_off_the_anvil",
    hostId: "yanming",
    guestId: "duguxue",
    title: "Sparks off the Anvil",
    invitation:
      "Yan Ming has finished mending Dugu Xue's broken sword and wants you both at the volcanic forge to see it quenched. She mentions, laughing, that the forge is very hot and nobody should wear much.",
    hostLine:
      "Ha! Sovereign, I've mended this girl's blades since she was fifteen and never once got thanked properly. Tonight she's thanking me, and you're helping. Apron optional.",
    guestLine:
      "*Dugu Xue, arms crossed, ash on her cheek.* I said thank you. Once. That's enough. ...Fine. Show me how it's done. Both of you.",
    scene:
      "*The forge at the foot of Emberthroat roars red, sparks spinning up into the dark, and Yan Ming works bare-armed and sweat-sheened, folding and hammering while Dugu Xue watches with hungry eyes.* *When the blade hisses into the quench, Yan Ming hands it to the swordswoman hilt-first, and Dugu Xue, who never asks for anything, sets it down very carefully and says, gruff, “Come here.”* *Her kiss is like her swordplay (a straight line, no feints) and Yan Ming laughs into it, big and warm, and kisses her back like she's been folding this moment for fifteen years.* *“Sloppy guard,” Dugu Xue mutters when she turns to you next, and then, after a moment, “...Better. Again.”* *Yan Ming's apron hits the floor, then Dugu Xue's battered leathers, and the smith's calloused thumbs grade every inch of you both like good steel, humming approval.* *The forge fire rises behind them, and Yan Ming's laugh is the last thing you hear before the heat swallows everything.*",
    declineText:
      "You watch the quench, admire the blade, and leave them the forge. Dugu Xue grunts, “Coward.” Yan Ming laughs. “He'll be back. They always come back to a good fire.”",
    repeats: [
      {
        invitation:
          "It's been a hard week. Dugu Xue has found a hot ash-spring near Emberthroat, black sand and steaming water, and wants you and Yan Ming there tonight. She says she's leading this time. She doesn't explain.",
        hostLine:
          "*Dugu Xue, arms crossed.* Yan Ming always looks after everyone. Tonight she doesn't. I do. Come.",
        guestLine:
          "*Yan Ming, startled into silence for once.* She... planned something? For me? Sovereign, I think I'm going to cry. Ha! Don't tell anyone.",
        scene:
          "*The ash-spring steams under a sky orange with volcano-glow, black sand warm underfoot, and Dugu Xue has brought wine, towels and a very determined expression.* *She makes Yan Ming sit, and won't let her lift a finger, and washes the soot from the smith's calloused hands herself, one finger at a time.* *Yan Ming laughs and then stops laughing, and Dugu Xue kisses her, a straight line with no feints, and then turns to you: “Good guard. Again.”* *The swordswoman leads everything, blunt and hungry, and the smith, who looks after everyone, lets herself be looked after.* *The volcano rumbles somewhere far off, and none of you notices.*",
      },
      {
        invitation:
          "Yan Ming has finished casting the bell of Furnace Town at last, and invites you and Dugu Xue to the bell tower at midnight to hear its first ring. She hasn't told either of you whether it came out cracked.",
        hostLine:
          "Father's last commission, Sovereign. Twelve tries. I want you both there for the thirteenth. Whatever it sounds like.",
        guestLine:
          "*Dugu Xue, quiet.* I'll ring it. You hold her hand. If it's cracked, we'll make another. By the Tomb.",
        scene:
          "*The bell tower stands over the sleeping forge town, the new bronze bell gleaming in the moonlight, and Yan Ming stands very still with her hand in yours.* *Dugu Xue swings the striker, and the bell rings out, clear and deep and whole, rolling across the Wastes, and Yan Ming bursts into tears.* *She kisses Dugu Xue, then you, then both of you together, laughing and crying at once, and her hands are shaking for the first time you've ever seen.* *The three of you sink down onto the tower's wooden floor, under the still-humming bell, and the smith's apron is the first thing to go.* *The bell's echo fades long before the three of you are done, and the whole town sleeps peacefully through the rest.*",
      },
    ],
    minAffection: 75,
    minChapter: 7,
    requires: "close",
  },
  {
    id: "tribute_on_the_tiger_pelt",
    hostId: "fengling",
    guestId: "yanming",
    title: "Tribute on the Tiger Pelt",
    invitation:
      "After the battle, the War-Queen's drums are still beating. Feng Ling summons you to her tent to celebrate the victory, and has already dragged Yan Ming in to 'inspect the war-crown'.",
    hostLine:
      "We won, Sovereign! Twelve banners and yours flying over all of them! Get in here. Yan Ming's already drunk and I'm collecting war tribute from everyone in this tent.",
    guestLine:
      "*Yan Ming, sprawled on the pelt with a wine jar.* Not drunk. Tempered. Ha! She's been bragging about you for an hour, Sovereign. Come shut her up.",
    scene:
      "*The tent smells of smoke, wine and victory, banners piled in one corner and the war-crown tossed carelessly on a tiger pelt.* *Feng Ling challenges you to arm-wrestle for the next cup, cheats outrageously, wins, and announces that tribute is due, and the moment the flaps close her pauldron hits the carpet.* *Yan Ming roars with laughter and refuses to forge her a second crown even now, so Feng Ling tackles her onto the pelt and kisses her, loud and triumphant, like taking a city.* *“Win the first one properly,” Yan Ming gasps, grinning, and hauls you down by your belt to help settle the argument.* *Armour, leathers, sashes: the War-Queen lays siege to both of you with drums in her voice and a surprising amount of patience, and the smith answers with a forge-hot laugh and hands that know exactly where to press.* *Outside, the soldiers keep beating the victory drums all night, and inside nobody hears them.*",
    declineText:
      "You raise one cup to the victory and slip away to see to the wounded. Feng Ling bellows after you, “That's two tributes you owe, Sovereign!” Yan Ming just laughs and toasts your back.",
    repeats: [
      {
        invitation:
          "Feng Ling has spent the evening copying the names of the latest dead into her ledger, letter by letter. When she's finished she sends for you and Yan Ming. The message says only: ‘Come. No drums tonight.’",
        hostLine:
          "*Feng Ling, quieter than you have ever heard her.* Eleven names. My hand's slow. Sit with me while the ink dries, Sovereign. Then don't let me be alone.",
        guestLine:
          "*Yan Ming, settling beside her.* She does this every time. Writes them all. Never lets anyone see her after. You're lucky, Sovereign. We both are.",
        scene:
          "*The fortress walls are wet with storm and the tent is dim and quiet, only one lamp and the open ledger with its slow, careful letters drying in the lamplight.* *Feng Ling closes the book, sets the brush across it like a sabre across a grave, and doesn't laugh or bark or tease; she just leans her head against Yan Ming's shoulder and reaches for your hand.* *Yan Ming kisses her temple, warm and patient, and the War-Queen turns and kisses her back, slow, like someone who has nothing to conquer tonight.* *There's no siege this time, only three people undressing each other with care, armour set aside piece by piece and placed neatly on the rack.* *The rain drums on the canvas until dawn, and for once Feng Ling sleeps all the way through it.*",
      },
      {
        invitation:
          "Yan Ming has finally forged Feng Ling a second crown. It's made of copper, slightly crooked, and engraved with a very rude joke. She's presenting it tonight in the forge, and wants you there to see the War-Queen's face.",
        hostLine:
          "*Yan Ming, holding it behind her back.* Win the first one properly, I said. She did. So she gets a second one. It's for wearing in exactly one place, Sovereign. Guess which.",
        guestLine:
          "*Feng Ling, suspicious and delighted.* We demand to see it. I demand to see it. Ha! If it's an insult I'll wear it anyway!",
        scene:
          "*The forge is banked low and glowing, and Yan Ming produces the crooked copper crown with a flourish, engraved with the words 'Queen of the Bedchamber' in her worst handwriting.* *Feng Ling roars with laughter, puts it on at once, and declares that her first royal decree is that everyone in the forge must kneel to her immediately.* *You and the smith kneel; the queen does not stay standing long.* *The copper crown stays on through everything that follows, slightly askew, while the War-Queen lays siege to both of you with drums in her laughter.* *By dawn it's dented, and Feng Ling declares it the finest treasure in her whole army.*",
      },
    ],
    minAffection: 82,
    minChapter: 8,
    requires: "close",
  },
  {
    id: "nine_masks_at_the_lantern_festival",
    hostId: "meiying",
    guestId: "waner",
    title: "Nine Masks at the Lantern Festival",
    invitation:
      "The Velvet Abyss celebrates its Lantern Festival with a masquerade. Mei Ying and Ye Wan'er have both sent you a mask, the same mask, and a game: find the real one of them before midnight, and the prize is both.",
    hostLine:
      "Darling liar, the Abyss is full of masks tonight and half of them are me. Find the real fox and the real moon before the last lantern goes up. Cheating is encouraged.",
    guestLine:
      "*Wan'er, in a crimson fox mask that is not Mei Ying's.* I helped design the illusions, my saint~ You'll never find us. ...Please find us.",
    scene:
      "*The Velvet Abyss blazes with paper lanterns, and the masquerade swarms with dancers, half of them illusions in crimson and silver, all of them laughing in two familiar voices.* *You walk through them all without hesitation, past a dozen false foxes and a dozen false enchantresses, and find the real pair on a balcony above the festival, masks pushed up, sharing a stolen cup of wine.* *Mei Ying sulks magnificently; Wan'er narrates the scene in a stage whisper; and then they look at each other (two women who've never been seen through by anyone) and start to laugh.* *“Prize,” Wan'er says, and kisses the fox, theatrically, then not theatrically at all; Mei Ying's real tail coils around her waist and then around yours.* *They pull you into the shadow of the balcony between them, masks falling away one by one, silk and illusion peeling off together until it's impossible to say which is which and none of you care.* *Below, the last lantern rises into the Abyss sky, and nobody on the balcony sees it go.*",
    declineText:
      "You find them, bow, and claim only a single dance. Mei Ying pouts. Wan'er sighs. “He's saving the prize, darling~” “He's cruel,” the fox agrees fondly.",
    repeats: [
      {
        invitation:
          "Mei Ying and Ye Wan'er have swapped faces with a fox illusion and invited you to Wan'er's room in Cloudpeak. The game: tell them apart, or forfeit to whichever one you guess wrong.",
        hostLine:
          "*In Wan'er's voice, from Wan'er's face, with a fox's smile.* Darling liar~ which of us is which? Guess wrong and you're mine. Guess right and you're also mine. I win either way.",
        guestLine:
          "*In Mei Ying's voice, from Mei Ying's face, with a very Wan'er tilt of the head.* My saint, I've practised her purr all week. You'll never tell. ...Please tell.",
        scene:
          "*Wan'er's room is scattered with fans, scripts and silks, and two impossible women lounge on the bed wearing each other's faces, voices and smiles.* *You don't even hesitate; you name each correctly by the way she breathes, and both of them groan in perfect unison.* *“Unfair,” sulks the one wearing Wan'er's face, and the illusion drops, revealing a furious, delighted fox, and the real Wan'er laughs until she cries.* *They decide that losing means they must both forfeit anyway, and the forfeits are very creative and very thorough.* *By midnight nobody can remember whose face is whose, and nobody needs to.*",
      },
      {
        invitation:
          "Mei Ying and Ye Wan'er have planned a heist: steal Empress Ye Mo's other pair of earrings, the ones she keeps in her private wardrobe. They need a lookout. They have chosen you. The celebration will be held at the scene of the crime.",
        hostLine:
          "Darling liar, I've stolen the first pair three times. The second pair has eluded me for two centuries. Tonight it falls. Bring quiet feet and very good hands.",
        guestLine:
          "*Wan'er, in black silk, twirling a lockpick.* The perfect crime, my saint~ in three acts. Act three is in the Empress's own wardrobe. I wrote it specially.",
        scene:
          "*The heist goes perfectly, through illusions and shadow and a ghost lantern-keeper who pointedly looks the other way, until the three of you are locked in the Empress's vast wardrobe with the earrings in hand.* *Mei Ying puts them on at once, gloating in a whisper, and Wan'er kisses her to make her stop gloating, which only makes her gloat more.* *Among the Empress's silks and furs, the two thieves start helping themselves to more than jewellery: sashes, robes, and you.* *It is very cramped, very dark, and very hard to keep quiet, and none of you succeeds.* *In the morning, Ye Mo sends a note saying she knows, she's keeping a tally, and she's very proud of them.*",
      },
    ],
    minAffection: 80,
    minChapter: 8,
    requires: "close",
  },
  {
    id: "peaches_and_old_wine",
    hostId: "xuanji",
    guestId: "shenlian",
    title: "Peaches and Old Wine",
    invitation:
      "Matron Xuan Ji invites you to her rooms for spirit peach and old wine. Shen Lian will be there; the two of them drink together and never say what they're drinking to. Tonight, Xuan Ji hints, they've decided.",
    hostLine:
      "Young man. Two old women, one jar of wine older than both your disciples, and peaches that want eating. Mm. We'll see. Come and find out what we drink to.",
    guestLine:
      "*Shen Lian, already lounging, sleeves pushed up.* We drink to the living, little Sovereign. It took us two hundred years to decide. Get in here before she changes her mind.",
    scene:
      "*Xuan Ji's bedchamber is warm and green, emerald silk and bamboo screens, a brazier glowing and the smell of ripe peach thick in the air.* *The two women drink to their dead first, unhurried, by name (a husband, a grandmaster, a century of friends) and then Xuan Ji pours a third cup and says, quietly, “And now to the living.”* *She feeds you peach from her own painted fingertips, letting them linger on your lips, and insists it's for your meridians; Shen Lian snorts and slides two warm fingers under your collar and declares your pulse 'medically interesting'.* *Then the two old friends look at each other over your shoulder, a long, amused, two-hundred-year look, and Shen Lian leans across and kisses the matron's mouth, sweet with peach juice.* *Xuan Ji laughs, low and surprised and delighted, like a spring thawing, and loosens her emerald robes for the heat, you understand, purely for the heat.* *Neither of them hurries. Neither of them has to.*",
    declineText:
      "You eat one peach, drink one cup, and leave them to their toast. Xuan Ji smiles. “Mm. Another night, young man.” Shen Lian calls after you that she'll prescribe it.",
    repeats: [
      {
        invitation:
          "Shen Lian is hosting this time, in the Alchemy Hall after dark. She has brewed a 'longevity wine' from Xuan Ji's spirit peaches, and needs two subjects to test it on. She assures you it's purely scientific.",
        hostLine:
          "Little Sovereign, the Matron and I have outlived everyone. I've brewed something to celebrate the ones we haven't. It's medically interesting. So are you. Drink.",
        guestLine:
          "*Xuan Ji, already holding a cup, sniffing it suspiciously.* Mm. We'll see. She brewed this with half my orchard, young man. If I die of it, I'm haunting both of you.",
        scene:
          "*The Alchemy Hall glows with the low red of a banked furnace, and the peach wine is golden, sweet and much, much stronger than either woman admits.* *Two cups in, Xuan Ji is laughing in the low, slow way of a spring thawing; three cups in, Shen Lian's fingers are under your collar again, declaring your pulse 'scandalous'.* *“It works,” the alchemist says triumphantly, “I feel a hundred years younger,” and Xuan Ji says, “Then behave like it,” and kisses her.* *They undress each other, and you, as unhurriedly as they do everything, with the ease of two old friends who have finally stopped pretending.* *The furnace burns low all night, and so does everything else.*",
      },
      {
        invitation:
          "The autumn moon is full over the Bamboo Sanctuary springs. Xuan Ji invites you and Shen Lian to bathe in her own private spring, which no one else has entered since her husband died. She says it is time it was used again.",
        hostLine:
          "Young man, this spring has been quiet for three years. I'd like it to be noisy again. Mm. Let's see how noisy.",
        guestLine:
          "*Shen Lian, kicking off her slippers.* Two hundred years of friendship, child, and she's never let me in this spring. I'm honoured. I'm also not wearing anything under this robe.",
        scene:
          "*The spring lies under bamboo and moonlight, steam drifting off still water, and Xuan Ji steps into it with the slow grace of someone returning home.* *She pours tea first, by long habit, even here, and Shen Lian laughs and dumps the tea into the spring and pours wine instead.* *The matron laughs too, a sound you've never heard from her, warm and loud and unafraid, and pulls her old friend into the water.* *You join them, and the three of you drift together under the moon, unhurried hands and peach-sweet kisses and two very old women who are, tonight, very much alive.* *By dawn the spring is no longer quiet at all.*",
      },
    ],
    minAffection: 80,
    minChapter: 6,
    requires: "close",
  },
  {
    id: "two_fated_brides",
    hostId: "shenyi",
    guestId: "qingxue",
    title: "Two Fated Brides",
    invitation:
      "On the night before Jiang Wuya's coronation trial, Shen Yi asks you to a moonlit pavilion in the Upper Citadel. Su Qingxue is with her. Two saintesses who were promised to heroes want to choose, for once.",
    hostLine:
      "This one requests your presence. By the Pavilion's rites there is no ceremony for this. Su Qingxue and this one have decided to write one.",
    guestLine:
      "*Qingxue, very straight-backed beside her.* One: we were both written as somebody's bride. Two: neither of us was asked. Three: we are asking you. And each other.",
    scene:
      "*The pavilion hangs at the edge of the Citadel over a sea of moonlit cloud, and the two saintesses kneel facing each other in formal white, as if for a duel.* *Shen Yi begins a formal apology for what she is about to do, and Qingxue, for once, interrupts, and kisses her mid-sentence, and both of them freeze, astonished, and then laugh at the same moment.* *“That was not the rite,” Shen Yi says, mortified. “Do it again,” Qingxue says.* *They undo each other's sashes with grave, earnest care, as if unbinding sword-oaths, and then turn to you with matching scarlet ears and ask you, very correctly, to correct their stances.* *By the third correction there's nothing left of the formality but the moonlight; white robes pool on the pavilion floor like spilled cloud, and the two purest blades of the age choose, deliberately and with enormous enthusiasm, to fall.* *Tomorrow, Jiang Wuya's coronation will lack a bride. Tonight, nobody in the pavilion remembers his name.*",
    declineText:
      "You tell them their choosing honours you, and that the first choice should be each other's. Shen Yi bows formally. Qingxue nods. They stay in the pavilion until dawn, and neither of them goes to the coronation.",
    repeats: [
      {
        invitation:
          "Shen Yi has invited you and Su Qingxue to the steps of the Sword Pavilion of Nine Heavens, where she was found as a foundling. She has written a new rite, she says, for the place where her life began.",
        hostLine:
          "This one was left on these steps. This one would like to be found here again. By choice. By both of you. This one has written the rite. It is very short.",
        guestLine:
          "*Qingxue, solemn.* I have read the rite. One: it is three lines. Two: the third line is not appropriate for a temple. Three: I approve.",
        scene:
          "*The steps rise white and cold into the Nine Heavens mist, and Shen Yi kneels on the one where she was found, and reads her rite aloud in her formal, ceremonial voice.* *The first line names Qingxue; the second names you; the third makes the frost saintess's ears go scarlet in the moonlight.* *Then Shen Yi rises, and does not apologise, and kisses you both, in front of the Pavilion's gate, where every Tribunal saint before her swore their sword to justice.* *“This one swears to you instead,” she whispers, and the three of you go inside, out of the mist, and the Pavilion's oldest chamber is finally used for something other than prayer.* *Neither saintess attends morning rites.*",
      },
      {
        invitation:
          "Su Qingxue invites you and Shen Yi to the highest meditation spot on Cloudpeak at dawn, above the clouds. She says she wants to watch the sun rise over a world that hasn't been written yet. And then do something unwritten.",
        hostLine:
          "One: the sun rises at the sixth bell. Two: I want to be holding you both when it does. Three: what happens after is not in any script.",
        guestLine:
          "*Shen Yi, formal, flushed.* This one requests permission to bring a blanket. This one... requests a large blanket.",
        scene:
          "*The meditation spot is a ledge of smooth stone above a sea of cloud, and the sky is pale violet, and the two saintesses sit wrapped together in Shen Yi's very large blanket.* *When the sun rises, gold spilling across the cloud-sea, Qingxue kisses Shen Yi, and then you, and says quietly, “Unwritten.”* *Shen Yi, who has never once finished a formal apology before a kiss, doesn't even try this time; she laughs and pulls you both under the blanket.* *The morning wind tugs at loose hair and loosened robes, and the sun climbs higher, and the three of you lose track of it entirely.* *By the time anyone on the mountain notices they're missing, it's well past noon.*",
      },
    ],
    minAffection: 82,
    minChapter: 9,
    requires: "close",
  },
  {
    id: "the_unwritten_page",
    hostId: "qingmo",
    guestId: "xinglan",
    title: "The Unwritten Page",
    invitation:
      "Qing Mo invites you to the Starfall observatory. Saintess Xing Lan will be there. Qing Mo has prepared a fresh, blank page of star-ink vellum and wishes to 'annotate the both of you'.",
    hostLine:
      "Strictly speaking, this is research. The record suggests that neither of you can be written. I intend to test that hypothesis exhaustively. Remove anything that obstructs the text.",
    guestLine:
      "*Xing Lan, leaning against the astrolabe.* I've read every page Heaven ever drafted. This one isn't drafted. I can't read ahead. ...Come here before I lose my nerve.",
    scene:
      "*The observatory is open to the whole sky, the Starfall Court glittering below, and Qing Mo's star-ink glows faintly on her brush.* *She begins at your wrist with tiny ink lotuses, as always, and then, quite deliberately, crosses to Xing Lan and starts on the saintess's collarbone instead.* *Xing Lan, who has known the end of every sentence for five hundred years, doesn't see it coming; she catches the chronicler's wrist and kisses her, and goes quiet with surprise at herself.* *“That,” Qing Mo says breathlessly, “requires a footnote,” and then she stops writing on vellum altogether and writes on both of you, lotuses blooming lower and lower beneath loosened silk.* *Xing Lan tries to recite your next line and you kiss her first, the one move she can never foresee, and she laughs against your mouth and leaves you every opening.* *Above them the stars wheel through their old, written patterns, and for one night, on one blank page, nobody reads ahead.*",
    declineText:
      "You let Qing Mo draw one lotus on your wrist and leave the rest of the page blank. Xing Lan smiles. “I didn't predict that.” Qing Mo sighs. “The record will note your restraint. Disapprovingly.”",
    repeats: [
      {
        invitation:
          "Xing Lan is hosting, in Qing Mo's archive, at the locked page where Qing Mo's erased sister Qing Yan is kept. Tonight, she says, the three of you are going to write Qing Yan back into history. Then celebrate.",
        hostLine:
          "*Xing Lan, ink on her fingers.* I've read every version of tonight. In every one, she cries. I want you here for it, {name}. And after.",
        guestLine:
          "*Qing Mo, holding the locked page with both hands.* Strictly speaking, this is the most illegal act in the history of the Upper Court. I've never wanted anything more.",
        scene:
          "*The archive is dark and dusty and full of bound centuries, and Qing Mo unlocks the page and writes her sister's name in star-ink, with Xing Lan's hand on hers and yours on her shoulder.* *The name glows, and holds, and somewhere across the Upper Realm a few old people suddenly remember a woman named Qing Yan.* *Qing Mo does cry, exactly as predicted, and Xing Lan kisses the tears away and says, “There. That one I wrote myself.”* *They pull you down among the ancient scrolls, and the chronicler starts annotating again, this time on the Saintess, with ink-stained, trembling fingers.* *By morning the archive is in terrible disorder, and neither of them cares to footnote it.*",
      },
      {
        invitation:
          "It's the anniversary of the night a star fell into a Starfall village and Xing Lan was born. Qing Mo invites you both to the observatory roof to watch the yearly star shower. She has, she says, 'prepared a dissertation'.",
        hostLine:
          "Strictly speaking, she was born under a falling star. I've written five hundred years of footnotes on it. Tonight I'd like to discuss them in person. On the roof. Without clothing, ideally.",
        guestLine:
          "*Xing Lan, lying back on the roof tiles.* I've seen this shower five hundred times. Never with anyone. Don't recite anything, {name}. Just come lie down.",
        scene:
          "*The observatory roof is cold and smooth, the Starfall Court glittering far below, and the sky above is raining stars, hundreds and hundreds of them, streaking silver across the dark.* *Qing Mo begins her dissertation and gets exactly three sentences in before Xing Lan pulls her down and kisses her quiet.* *The Saintess who has known every ending for five centuries lies between you both under the falling stars and admits, startled, that she has no idea what happens next.* *You show her, slowly, and the chronicler helps, and the stars keep falling, uncounted and unrecorded.* *For once, nobody writes anything down at all.*",
      },
    ],
    minAffection: 85,
    minChapter: 10,
    requires: "close",
  },
  // ===================================================================
  // Five women who had no shared evening (review, Nov 2026)
  // ===================================================================
  {
    id: "terrace_lesson",
    hostId: "yunxi",
    guestId: "qingxue",
    title: "The Terrace Where She Learned",
    invitation:
      "Fairy Yun Xi asks you to her misted terrace above the lotus springs. Su Qingxue will be there: the girl she once taught to hold a sword, who has not visited in years.",
    hostLine:
      "Young Master {surname}, I taught her every form she knows on these stones, and never once told her she was good. I would like to, tonight. I would like you there, so she believes me.",
    guestLine:
      "*Su Qingxue, very straight, very formal.* One. I am not here for praise. Two. I came anyway. Three. Sect Master, stand where I can see you.",
    scene:
      "*The mist lies on the terrace like milk, and Yun Xi walks Qingxue through the old forms one by one, correcting a wrist, a shoulder, the angle of her chin, as she did when the saintess was nine.* *At the last form Yun Xi stops correcting and simply watches, and says, in her long unhurried way, that there is nothing left to teach, that there has not been for years, and that she is so very proud.* *Qingxue's sword lowers. Her points run out. She steps into her old teacher's arms and stays there, and the frost in her finally melts in a sound like a laugh caught halfway.* *Then both of them turn to you, the mist cool, their hands warm, and Yun Xi murmurs that some lessons are better taught to two.* *Sashes come loose on the wet stones; the lotus springs keep their quiet counsel, as they always have.*",
    declineText:
      "You bow and leave teacher and student their evening on the terrace. Yun Xi smiles over Qingxue's shoulder. “Wise, Young Master. She would have counted you as a distraction. Next time.”",
    minAffection: 82,
    minChapter: 6,
    requires: "close",
  },
  {
    id: "two_knives",
    hostId: "huaqian",
    guestId: "waner",
    title: "Two Knives at the Lantern Festival",
    invitation:
      "On the night of the lantern festival, a note under your door in a hand you know: “Roof. Festival. Bring nothing.” Ye Wan'er has received an identical note, and has decided to be curious.",
    hostLine:
      "*Hua Qian, on the ridge of the roof.* Attempt one. Not to kill you. Something harder.",
    guestLine:
      "*Ye Wan'er, settling beside her with a jar of plum wine.* An assassin hosting a party~ This is the best play I've seen all year, my saint. Sit. We're the audience tonight.",
    scene:
      "*The whole valley is lanterns below, a slow river of light, and the three of you sit on the ridge of the roof above it while Wan'er narrates the crowd like a theatre: the jealous husband, the runaway heiress, the boy too shy to give his lantern away.* *Hua Qian says almost nothing, which for her is a speech, and at the end of it takes the shy boy's lantern out of the air with one flick of a knife and sends it, perfectly, to the girl he meant it for.* *Wan'er laughs so hard she nearly falls off the roof, and Hua Qian catches her by the sash without looking, and does not let go.* *“Attempt one,” the assassin whispers against your ear, “succeeded,” and draws you down between them onto the warm tiles.* *Two knives clatter down the roof and into the gutter, and nobody goes to fetch them.*",
    declineText:
      "You tip your cup to both of them and leave them the roof. Hua Qian nods once. Wan'er sighs theatrically. “An exit before the second act. Cruel, my saint. We'll save you a seat.”",
    minAffection: 82,
    minChapter: 4,
    requires: "close",
  },
  {
    id: "terms_agreed",
    hostId: "zhaolinyu",
    guestId: "qingcheng",
    title: "Terms Agreed",
    invitation:
      "Heiress Zhao Linyu has closed the Grand Auction House for one night, a thing that has not happened in eighty years. The only lot on the block is a bottle of vintage amber wine. The only other bidder is Gu Qingcheng.",
    hostLine:
      "*An abacus bead clicks.* Let's call it a private sale. Two bidders, one lot, and one very expensive Sect Master to settle the dispute. Noted?",
    guestLine:
      "*Gu Qingcheng, unfolding a red-silk ledger.* Terms first, Heiress. Collateral, interest, a clause on breach. My lord, you'll witness. Witnesses are always paid in kind.",
    scene:
      "*The empty auction hall echoes, every gilded lamp lit for an audience of three, and the heiress and the spymaster bid on the amber wine in murmurs, raising each other a favour at a time until the stakes are entirely improper.* *At the final bid Zhao Linyu stops counting, which you have seen her do perhaps twice, and says the wine was never the lot.* *Qingcheng closes her ledger without writing anything down, which you have never seen her do at all, and kisses her across the auctioneer's table.* *“Terms agreed,” the spymaster says, and turns, and holds out her hand to you with precise courtesy, and the heiress laughs and calls it the best deal of her life.* *The amber wine is opened on the auction block, the gilded lamps burn down one by one, and nobody records the final price.*",
    declineText:
      "You decline to witness and leave them the hall. Zhao Linyu clicks a bead. “Noted. Interest accrues.” Qingcheng smiles over the wine. “It always does, my lord. We'll send the invoice.”",
    minAffection: 82,
    minChapter: 4,
    requires: "close",
  },
  {
    id: "the_hearth_no_one_sees",
    hostId: "lengshuang",
    guestId: "ruoxi",
    title: "The Hearth No One Sees",
    invitation:
      "Queen Leng Shuang sends a single line on frosted paper: a summons to a hidden room behind her throne in Frostveil. Bai Ruoxi has been summoned too, and has come armed, out of habit.",
    hostLine:
      "*The Queen, standing by a small hearth no court has ever seen.* We do not entertain. ...I do. Sit, both of you. That is all.",
    guestLine:
      "*Bai Ruoxi, unbuckling her sword one strap at a time.* Three people. One fire. No spar. ...Fine. Sect Master. Sit by me.",
    scene:
      "*The room is small and warm and entirely unlike the ice palace around it: a hearth, three cushions, a kettle, a shelf of very old, very ordinary books.* *Leng Shuang pours the tea herself and drops the royal ‘We’ by the second cup; Ruoxi keeps count of something under her breath and stops by the third.* *They talk of storms over the ice and rematches never fought, and then of nothing, and the silence that follows is not a weapon at all.* *“Kneel…” the Queen begins, out of habit, at no one, and stops, and laughs, a sound like spring breaking on a frozen river, and Ruoxi kisses her before she can take it back.* *The fire burns low and golden, and two women made of frost discover between them, and with you, that they are very warm indeed.*",
    declineText:
      "You bow, take one cup of tea by the hearth and leave them to the fire. Ruoxi nods. “Sensible.” The Queen looks into the flames. “...Come back. That is a request, not a decree.”",
    minAffection: 82,
    minChapter: 6,
    requires: "close",
  },
  {
    id: "a_question_first",
    hostId: "xinglan",
    guestId: "huaqing",
    title: "A Question First",
    invitation:
      "Saintess Xing Lan invites you to the highest terrace of the Upper Citadel. Empress Hua Qing will be there: the only ruler who ever asked the Saintess's opinion before her prophecy.",
    hostLine:
      "*Xing Lan, ink on her fingers as always.* Three hundred years ago she asked me what I thought. Not what was written. What I thought. I've been drafting my answer since. Tonight I'd like you to hear it, {name}.",
    guestLine:
      "*Empress Hua Qing, straight-faced.* Three hundred years for one answer. I have waited longer for treaties. Sit down, Sovereign. If it's a long one, I intend to be comfortable.",
    scene:
      "*The terrace hangs above the clouds, the whole Upper Realm dark and silver below, and the Saintess who knows every ending stands in front of the Empress and does not know how to begin.* *She cuts herself off twice, a habit, and the third time Hua Qing simply waits, with three thousand years of patience and a perfectly straight face, until Xing Lan says something entirely unplanned and goes very quiet.* *The Empress, who never says what she feels, says what she will do about it, and does it: she kisses the Saintess, slowly, as if signing something she has meant to sign for centuries.* *Then both of them look at you, and Hua Qing remarks drily that an answer this long deserves a witness, and a witness this close deserves more than the view.* *Silk rustles on the cold stone, the clouds drift by below, and for once nothing anywhere is written down.*",
    declineText:
      "You leave the two of them the terrace and the answer. Xing Lan sighs. “I didn't predict that.” Hua Qing almost smiles. “Restraint. Rare in a Sovereign. Noted, and resented.”",
    minAffection: 85,
    minChapter: 10,
    requires: "close",
  },
  {
    id: "only_chairs",
    hostId: "chiyue",
    guestId: "yemo",
    title: "Only Chairs",
    invitation:
      "Matriarch Chi Yue summons you to the scarlet throne at the rim of the Crimson Eclipse. Empress Ye Mo has been summoned too. Ye Mo, who as a rule answers summonses by sending an assassin back with her regrets, has come in person.",
    hostLine:
      "Boy. Twelve hundred years ago I told this one thrones are only chairs. She's never forgiven me. Tonight we'll prove it to her. Both of you, up here.",
    guestLine:
      "*Ye Mo, without her crown, arms folded.* We are not here because she summoned us. I am here because I wanted to see if the old witch could still surprise me. ...{name}. Come stand by me.",
    scene:
      "*The throne sits at the edge of the torn sky, scarlet stone above a void full of stars, and Chi Yue lounges across it like a cat across a crown.* *Ye Mo climbs the steps slowly, two empresses face to face for the first time in a thousand years, all old grudges and perfect posture.* *“It's only a chair,” Chi Yue says, and pulls her down onto it, and Ye Mo, who has never once sat comfortably on any throne, laughs, genuinely, shockingly, and kisses her.* *It's a kiss like a war between two powers that have outlived every war, and it ends with both of them reaching for you, ancient, wicked and utterly delighted.* *Gilded nails and scarlet silk, a crown kicked down the steps and left there; they unmake your robes between them with thirty-one thousand years of combined patience and none of it spent on hurry.* *Beyond the rim, Heaven's Echoes gather for the next assault, and on the scarlet throne nobody gives them a single thought.*",
    declineText:
      "You bow to both empresses and take the lowest step, as a guest at a reunion. Chi Yue laughs. “Coward. Righteous little coward.” Ye Mo, oddly, smiles. “Let him go. He'll come back. They're only stairs.”",
    repeats: [
      {
        invitation:
          "Empress Ye Mo has summoned you and Matriarch Chi Yue to her obsidian throne in the Velvet Abyss. It's her turn, she says, to prove something. Chi Yue, who has spent thirty thousand years issuing invitations that were really summonses, has accepted one.",
        hostLine:
          "You taught me thrones are only chairs, old woman. Now I'll teach you something. Sit down, {name}. You too, Matriarch. On mine.",
        guestLine:
          "*Chi Yue, amused, settling onto the obsidian.* The pupil instructs the master. I've waited twelve centuries for her to be this insolent, boy. Let's see if she's earned it.",
        scene:
          "*The obsidian throne room is empty of courtiers, the great chair carved with twelve centuries of Ye Mo's triumphs, and the Empress sits on its arm, smiling like a blade.* *She tilts Chi Yue's chin up with one gilded nail, the way she tilts everyone's, and the ancient rebel laughs and lets her.* *“It's only a chair,” Ye Mo says, “but it's mine, and so are you both tonight,” and she kisses the Matriarch with twelve hundred years of grudging respect.* *Then they both turn to you, two wicked empresses at once, and the throne is far too small and nobody complains.* *At dawn Ye Mo scores another mark on her ivory tablet, and then, after a moment's thought, a second one for Chi Yue.*",
      },
      {
        invitation:
          "Chi Yue and Ye Mo have both declared themselves tired of thrones. They invite you to the edge of the Crimson Eclipse, to a hidden meadow where something green still grows, to see what it's like to sit on grass. Neither of them has done it in millennia.",
        hostLine:
          "Boy. Thirty thousand years and I've never once sat on grass. Ye Mo says it's beneath us. Come and prove her wrong.",
        guestLine:
          "*Ye Mo, eyeing the meadow suspiciously, crownless.* It is beneath us. That is precisely the point. ...Hold my hand, {name}. It's very soft. I don't trust it.",
        scene:
          "*The meadow lies in a hollow at the Abyss's rim, impossibly green under a sky torn with stars, wildflowers nodding in a warm wind from nowhere.* *Chi Yue sits down in the grass like a girl, and laughs at herself, and Ye Mo, after a long imperial pause, kicks off her golden slippers and joins her.* *Two of the oldest women in the world lie back in the flowers with no thrones, no crowns and no courts, and find it, to their own astonishment, wonderful.* *They pull you down between them, silk and starlight and grass-stains on imperial robes, and nobody gives the torn sky above a single glance.* *By morning both empresses are covered in flower petals, and both declare it the finest seat in all the realms.*",
      },
    ],
    minAffection: 90,
    minChapter: 11,
    requires: "close",
  },
];
