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
    hostId: "mingyue",
    guestId: "liuqing",
    title: "The Unsent Songs",
    invitation:
      "Ming Yue asks you to the music room of the Inner Pavilion tonight. Liu Qing will be there. Ming Yue says she needs a witness, or she'll lose her nerve again.",
    hostLine:
      "Twelve years of songs I never sent, darling. Tonight I'm playing all of them, and I'd like you beside me so I can't run away halfway through.",
    guestLine:
      "*Liu Qing turns her wine cup slowly.* All of them? Shall we say... I've waited long enough to hear what my money bought?",
    scene:
      "*Rain needles the shutters while Ming Yue plays, and the songs are all one song: a boat on the Crimson river, a girl teaching a younger girl where to put her fingers on the strings.* *Halfway through, Liu Qing stops asking questions, for the first time in her life.* *When the last note fades, Ming Yue sets the pipa down with shaking hands and says the word she never dared to say when they quarrelled; Liu Qing answers by drawing her in by the sash and kissing her as if she's been owed it for twelve years.* *Then both of them look at you, flushed and laughing, and Liu Qing murmurs that a witness who only watches is a very poor investment.* *Ming Yue tugs you down onto the cushions between them, her fingers at your collar plucking it like a string; Liu Qing's sleeve slides from one bare shoulder and she doesn't fix it.* *The lamp gutters, and the last thing you hear clearly is Ming Yue humming, low and perfectly in tune, against your throat.*",
    declineText:
      "You kiss Ming Yue's brow and tell her this song belongs to the two of them first. Liu Qing hums, amused and touched. “Patron, you're terrible at business. Next time, then.”",
    minAffection: 70,
    minChapter: 5,
    requires: "lovers",
  },
  {
    id: "the_contract_she_bought",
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
      "*Liu Qing's salon smells of plum wine and sandalwood, its silk screens painted with cranes that seem to look away on purpose.* *She lays an old, creased paper on Ming Yue's knee: the freedom contract of a young pipa player, bought out at twenty-three by an anonymous patron.* *Ming Yue reads it twice, goes very quiet, then hauls Liu Qing down by the collar and kisses her hard enough to scatter hairpins across the floor.* *“You, too,” she breathes at you over Liu Qing's shoulder, “don't you dare stand there and look composed.”* *Liu Qing undoes your sash with the unhurried grace of someone who has rehearsed it, naming each knot aloud as it falls; Ming Yue's laughter turns into something lower and much more musical.* *Silk, then skin, then the lamp knocked over by somebody's careless heel, and darkness, and three people who have all stopped keeping count.*",
    declineText:
      "You return the note with a fourth line of your own: tonight belongs to the confession. Liu Qing reads it and laughs softly. “Then I'll owe you one, my dear. I always collect.”",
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
      "*Mei Ying stares at the door, ears flat.* You kept them. All of them. You absolute — no. I'm not crying. Foxes don't. Open it.",
    scene:
      "*Inside, the lanterns hang from every beam in the room, four hundred years of fox-fire, each one dated in Shu Yao's small careful brush.* *In the middle stands the ghost in the crimson wedding veil she died in, her hands folded and perfectly still.* *“Not a vow,” she says. “This one doesn't want to be tied. Only seen.” She looks at you both. “Lift it.”* *Mei Ying lifts one side with trembling claws and you lift the other, and the face beneath is not a corpse-bride's at all but a young woman who is smiling, astonished at herself.* *The veil drifts to the floor; the wedding robe follows it, layer by crimson layer, and Mei Ying lets every illusion drop until only one true tail and one true heart are left in the lantern-light.* *Shu Yao's cool hands find you both, and she whispers that she has waited long enough for one lifetime, and that tonight she would very much like not to stop.*",
    declineText:
      "You kiss the key and leave it in Mei Ying's palm instead; some doors should be opened by two. Shu Yao inclines her head, the barest smile under the veil. “Another night, then. This one is very good at waiting. This one would rather not be.”",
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
      "Mm-hm! Very heavy books, Sunlight! Enormous! And Xiu Yin's up there all alone, and she forgets to eat, and I brought peaches, and — I just want you to come, okay?",
    guestLine:
      "*From the top of a ladder, Xiu Yin drops an entire array folio.* I am… mm. Not alone. Evidently. That is… lovely — inconvenient. Inconvenient, I mean.",
    scene:
      "*The Scripture Tower at night is all lamplight, dust and the scent of old paper, and Yao Ling chatters for a full quarter-hour about bark density before she runs out of words.* *Xiu Yin, who has been silent the whole time, quietly turns her folio around: every margin is filled with one name, Yao Ling's, written over and over in her precise, beautiful hand.* *Yao Ling stares at it, and then at Xiu Yin, and her ears go pink to the tips. “Oh,” she says. “Oh! It wasn't about the bamboo!”* *She kisses the scholar clumsily and joyfully, knocking a stack of scrolls off the table, and Xiu Yin makes a small astonished sound and reaches blindly for your sleeve to steady herself.* *You end up on the reading-room cushions with a fairy in your lap and a scholar against your shoulder, both of them laughing, shy and bold by turns, and taking it in turns to kiss you whenever the other needs to catch her breath.* *Then Xiu Yin snaps her fingers, the lamps sink low, and a ward hums shut around the alcove: an array built, she admits, for exactly this.*",
    declineText:
      "You carry exactly one book upstairs and leave the two of them with the peaches. On the stairs you hear Yao Ling say “Oh!” and then nothing at all for a very long time.",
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
      "I have calculated the storm. It will last until dawn. The ward is soundproof. Yao Ling is… mm. Already there. I would like you there too. That is all. That is— that is all.",
    guestLine:
      "*Yao Ling, barefoot on the pavilion steps, is catching rain in both hands.* Sunlight! She drew us a storm! Nobody's ever drawn me weather before! Hurry up, I'm getting soaked. On purpose.",
    scene:
      "*Summer rain drums on the bamboo and runs in silver ropes off the pavilion eaves, and inside the ward the air is warm and still and smells of green things.* *This time it's Xiu Yin who leads, which surprises all three of you, most of all her: she unpins Yao Ling's damp hair with exact, careful fingers and tells her, without stammering once, precisely what she has wanted to do for a year.* *Yao Ling's leaves, the little sprigs she forgets to hide, burst into flower all along her collarbones, and she laughs and hides her face in your chest.* *Xiu Yin turns to you next and loosens your collar as methodically as she'd unpick a seal, murmuring a correction every time Yao Ling helps, until the corrections become a melody and the melody becomes breath.* *Wet silk peels away, and the scholar lays her flute carefully aside, the first instrument she has ever put down without finishing the piece.* *The rain keeps its schedule perfectly. Nobody inside the ward hears it.*",
    declineText:
      "You fold the diagram and send it back with one line altered: two figures instead of three, this storm. Xiu Yin returns it within the hour, corrected again: “Next storm, three. …Mm. Calculated.”",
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
      "Mo Xuanye. Ye Wan'er. I have been the Alliance's shining example since I was six. I would like, tonight, to be shown something else. By the two of you. That is my request.",
    guestLine:
      "*Wan'er actually goes pale under her rouge.* Saintess... are you asking me to corrupt you? Me? With him watching? I — give me a moment. I didn't write this scene. I'm not prepared~",
    scene:
      "*Qingxue's chamber is austere — a sword rack, a plain bed, snow ghosting against the paper windows — and she stands in the middle of it with her hair already down.* *“One,” she says, unlacing her outer robe with steady fingers, “I am choosing this. Two, I know exactly what she is. Three —” and she hands Ye Wan'er the sash, “— teach me.”* *Wan'er, who has seduced princes for sport, takes the sash as if it were made of glass, and her kiss when it comes is gentle and almost reverent, and it is Qingxue who deepens it.* *The saintess learns quickly, with a duelist's focus; within minutes it's the enchantress who is gasping and laughing and begging you, of all people, to help her keep up.* *Frost blooms across the window lattice and melts at once from the heat of the room; the white robe slips to the floor beside the crimson one, and Qingxue pulls you down onto the plain little bed with both of them.* *“Do not be gentle,” she tells you both, perfectly composed, perfectly certain, and then she isn't composed at all.*",
    declineText:
      "You tell her the request honours you, and that some lessons should be savoured, not rushed. Qingxue nods, entirely unoffended. “Then I will ask again. I am patient. I am also,” she adds, glancing at Wan'er, “very determined.”",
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
      "*Lin Yue clutches her teacup with both hands.* I... I asked Su Tang if it would be strange. She said it would be the least strange thing on this mountain. ...I'm sorry. I mean — I'm not sorry. Senior Brother. Xuanye. Please come.",
    scene:
      "*Su Tang's room is tiny and warm, crowded with kettles and ledgers and a quilt she stitched from old tea-house aprons.* *For once she doesn't chatter; she pours three cups and sits on the bed with her knees drawn up, and it is Lin Yue, of all people, who sets her cup down first.* *“I've been written to die,” the little healer says, very firmly. “So I'm not going to waste anything,” and she kisses Su Tang on the mouth, quick and brave, and then turns, scarlet to the ears, and kisses you.* *Su Tang makes a sound halfway between a laugh and a sob, says “Little Mushroom, you absolute thief,” and pulls both of you down into the quilt.* *There is a great deal of giggling, a knocked-over kettle, Lin Yue's fingers solemnly checking your pulse and then Su Tang's and losing count of both, and two best friends discovering, with delight, how much they had never said.* *When the lamp finally goes out, Su Tang's voice in the dark is short and steady and certain: “Stay. Both of you.”*",
    declineText:
      "You drink one cup with them and kiss them each goodnight. Su Tang sighs dramatically; Lin Yue looks relieved and determined at once. “Next time,” she says, “I'll be braver.” Su Tang mutters that she's already terrifyingly brave.",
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
      "Two cultivators and one very warm furnace, little Sovereign — that was the old formula. I've improved it. It now needs three. Purely for the yield, you understand.",
    guestLine:
      "*Yao Ling, sitting on the workbench swinging her bare feet.* Mm-hm! Teacher says it's very educational! I've been alive three hundred years and I've never been this educated! Come on, Sunlight, the furnace is getting cold!",
    scene:
      "*The furnace glows red-gold and the Alchemy Hall is warm as a summer noon; Shen Lian has already rolled her sleeves to the shoulder and loosened her collar 'for circulation'.* *She sits you cross-legged between them, palm to palm with Yao Ling, and lays two warm fingers under your collar to guide the qi, narrating every meridian in her driest, most scandalous clinical voice.* *Yao Ling is a dreadful student: she giggles, she fidgets, she asks forty questions, and somewhere around the Heart meridian she forgets the lesson entirely and kisses you, then twists around and kisses her teacher, bright as a sunrise.* *Shen Lian goes still for one heartbeat — the expelled elder who was told this was shameful — and then laughs, low and delighted, and kisses her disciple back, and pulls you into it too.* *The qi circles faster, hotter, three breaths and one furnace, and robes start sliding to the floor in an order that would make the Sanctuary elders faint.* *“The orthodox elders,” Shen Lian murmurs against your throat, “never got this result. Write that down, Yao Ling.” Yao Ling does not write it down.*",
    declineText:
      "You admire the formula and suggest they refine the first stage alone. Shen Lian snorts. “Coward. Charming coward.” Yao Ling waves cheerfully. “We'll save you the yield, Sunlight!”",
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
      "*The spring is hot as a kiss and the steam is so thick the moon looks drowned, and Chi Lian lounges with one bare leg over the rim, beckoning you with a single crooked finger.* *Ming Yue plays a slow, lazy song in a low key, and every few bars she leans down to tell you exactly which note your pulse just skipped to.* *Chi Lian, in the water, is playing a different game: who looks away first, who reaches first, who asks; she circles you like a cat round a bowl of cream and refuses to touch you until you ask.* *When you ask, she laughs, triumphant, and pulls Ming Yue down into the water with you, pipa and all, and the songstress shrieks and then kisses the demoness, laughing, soaked to the skin.* *Wet silk floats away on the current; Chi Lian's hands are possessive on both of you, her voice a low purr that it's been three hundred years since anything was this much fun.* *Ming Yue hums one last chord against your shoulder, and then the steam closes over all three of you like a curtain.*",
    declineText:
      "You decline the water and stay for the song. Chi Lian narrows her eyes. “You'll pay for that, boy. Slowly.” Ming Yue just smiles and keeps playing, and the music follows you all the way home.",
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
      "*The Hall is lit by one lamp, ledgers stacked like ramparts and the smell of amber wine over ink.* *Qingcheng reads the contract aloud in her precise courtly voice, every clause an innuendo dressed as accounting — collateral, interest, terms of possession — while Wan'er narrates the subtext in a stage whisper from the desk.* *By clause five Qingcheng has poured wine over her own fingertips and held them out to you; by clause six Wan'er has stolen the drop off your tongue with a kiss and then turned and stolen another from Qingcheng's mouth.* *“That was not in the draft,” Qingcheng says, very calmly, and then pulls the younger woman down by the collar and settles the matter properly, sisterhood and all.* *Clause seven, it turns out, does have illustrations; nobody reads past them.* *The contract ends up on the floor, wine-stained and countersigned by three very untidy hands, and the lamp goes out on Qingcheng's last dry remark that she always collects in full.*",
    declineText:
      "You take the contract home to 'review'. Qingcheng inclines her head: “Interest will accrue, my lord.” Wan'er blows you a kiss. “Clause seven stays open~”",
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
      "We — I — have kept this toast for years with one friend. It is decreed that this year it has three. Come up the spire, Xuanye. Dismiss your guards. I've dismissed mine.",
    guestLine:
      "*Qingcheng raises her cup, eyes glinting.* To walking out with our heads high, my lord. And, tonight, to being carried back in.",
    scene:
      "*Fireworks burst over the Jade Metropolis harbour, gold and crimson, painting the star maps on the observatory walls.* *The princess and the spymaster drink to every palace they ever walked out of, and then, one cup later, to the man who made both of them want to walk into something again.* *Feng Zhi's golden hairpin slides loose beside the star charts; she doesn't touch it, only looks at you, and it is Qingcheng who reaches over and draws it out slowly so the princess's hair falls loose.* *“You always did have the better hands,” Feng Zhi murmurs, and kisses her old friend for the first time in eleven New Years, regal and unhurried, as if decreeing it.* *They undress you between them like a negotiation: a clasp for a kiss, a sash for a secret, every term met with interest, the fireworks booming through the open roof.* *The last thing you see clearly is the princess's jade seal tapping thoughtfully against Qingcheng's lips, before it's set aside for better things.*",
    declineText:
      "You drink the toast and leave the two of them the spire. Feng Zhi taps her seal against her lips. “We are disappointed. I am — patient.” Qingcheng laughs. “She means next year, my lord. She's already planning it.”",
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
      "*Qin Shuang, very red, gripping her sabre.* I'm not ARGUING. I'm — it's COLD, that's all. That doesn't count. Stop looking at me like that, both of you!",
    scene:
      "*The lodge is one room of pine logs and furs, the fire snapping, the blizzard howling at the shutters like something that wants in.* *Ying Xue settles calmly against your side 'for the warmth' and starts teasing Qin Shuang in her flat, deadpan voice: how loudly she talks in her sleep, whose name she says, how often.* *Qin Shuang throws a boot at her, then a glove, then herself, and the two of them go rolling across the furs like wrestling cubs until Qin Shuang ends up pinned, breathless, under the ranger, with you laughing beside them.* *“Forty-two,” Ying Xue says, and kisses her, and the loud girl goes completely silent and red — then grabs the ranger by the collar and kisses her back, hard.* *“That doesn't count,” Qin Shuang gasps, and reaches for you too, “I want a rematch,” and Ying Xue says that's the most romantic thing she's ever heard.* *The fire burns down to embers; three cloaks, two sabres and one stubborn pair of boots end up in a heap by the door, and nobody in the lodge is cold anymore.*",
    declineText:
      "You take the chair by the door and keep watch on the storm. Ying Xue shrugs. “Practical.” Qin Shuang throws a glove at you, then wraps herself in your cloak and falls asleep holding it.",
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
      "Qin Shuang has booked the Celestial Martial Arena for the whole night and posted a challenge on the gate: 'REMATCH. Two against one. Sovereign must attend.' Ying Xue has signed underneath.",
    hostLine:
      "You said the lodge didn't count. I SAID the lodge didn't count. So we're doing it again. Properly. With rules. And I'm keeping score!",
    guestLine:
      "*Ying Xue, leaning on the arena rail.* There are no rules. She just wants an excuse. So do I. Big Cat, come down here.",
    scene:
      "*The arena is empty and moonlit, sand raked smooth, and Qin Shuang stands in the middle in a light training robe with her sabre stuck point-down in the ground beside her.* *“Unarmed,” she announces. “First to make the other blush loses. I've never blushed in my life.” She is already scarlet.* *The bout lasts eleven seconds; Ying Xue sweeps her legs, you catch her before she lands, and she ends up in both your arms, furious and laughing and kissing whichever mouth is closest.* *This time there's no hesitation in her at all: she's bold as thunder, keeping score aloud — “That's one, that's TWO —” — tugging at sashes with a duelist's impatience while the ranger laughs low against her neck.* *Ying Xue's fur cloak goes down on the sand, then the training robes on top of it, and the scorekeeping dissolves into breathless, uncountable noise.* *At the very end Qin Shuang whispers your name, quietly for once, and says this one she's counting as a win.*",
    declineText:
      "You declare yourself the referee and refuse to take part. Qin Shuang yells “COWARD!” across the whole arena, then sits on the sand with Ying Xue, laughing, and you hear them sparring until dawn.",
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
      "Bai Ruoxi leaves three words on your door: 'Stream. First snow.' Below them, in a different hand, Su Qingxue has added: 'She means tonight. I will be there. You will be there.'",
    hostLine:
      "Two swords. Two hours. She never flatters me. You never flatter me. Tonight nobody talks. Come.",
    guestLine:
      "*Qingxue, already on the frozen bank, sword drawn.* One: she is right. Two: I will not flatter her. Three: I do not intend to lose, to either of you.",
    scene:
      "*The first snow of the year is falling on the frozen stream below the Mountain Gate, and the two finest swords on the mountain spar across the ice in perfect silence.* *Frost against Shattered Glacier, blade against blade; you watch them circle for an hour, then step in, and for one more hour it's three swords and no words at all.* *It ends the way their spars always end, both of them panting, neither yielding — except tonight Ruoxi doesn't step back; she catches Qingxue's wrist, blade and all, and holds it.* *“Forty-eight,” Ruoxi says roughly. “Times I wanted to do this.” And she kisses the saintess, hard and clumsy as a first bout, and Qingxue's sword falls into the snow.* *Then they both look at you, and Ruoxi, sweat steaming on her throat, says “Wipe it,” and Qingxue says “Then the other side,” and neither of them is talking about sweat by the end of it.* *Your cloak goes down on the bank, snowflakes melting the instant they touch bare skin, and three rivals discover that the only fight none of them minds losing is this one.*",
    declineText:
      "You spar with them until midnight and then bow out. Ruoxi grunts. Qingxue nods. Neither of them sheathes her sword, and they're still out on the ice at dawn.",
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
      "*The forge at the foot of Emberthroat roars red, sparks spinning up into the dark, and Yan Ming works bare-armed and sweat-sheened, folding and hammering while Dugu Xue watches with hungry eyes.* *When the blade hisses into the quench, Yan Ming hands it to the swordswoman hilt-first, and Dugu Xue, who never asks for anything, sets it down very carefully and says, gruff, “Come here.”* *Her kiss is like her swordplay — a straight line, no feints — and Yan Ming laughs into it, big and warm, and kisses her back like she's been folding this moment for fifteen years.* *“Sloppy guard,” Dugu Xue mutters when she turns to you next, and then, after a moment, “...Better. Again.”* *Yan Ming's apron hits the floor, then Dugu Xue's battered leathers, and the smith's calloused thumbs grade every inch of you both like good steel, humming approval.* *The forge fire rises behind them, and Yan Ming's laugh is the last thing you hear before the heat swallows everything.*",
    declineText:
      "You watch the quench, admire the blade, and leave them the forge. Dugu Xue grunts, “Coward.” Yan Ming laughs. “He'll be back. They always come back to a good fire.”",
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
      "*The tent smells of smoke, wine and victory, banners piled in one corner and the war-crown tossed carelessly on a tiger pelt.* *Feng Ling challenges you to arm-wrestle for the next cup, cheats outrageously, wins, and announces that tribute is due — and the moment the flaps close her pauldron hits the carpet.* *Yan Ming roars with laughter and refuses to forge her a second crown even now, so Feng Ling tackles her onto the pelt and kisses her, loud and triumphant, like taking a city.* *“Win the first one properly,” Yan Ming gasps, grinning, and hauls you down by your belt to help settle the argument.* *Armour, leathers, sashes: the War-Queen lays siege to both of you with drums in her voice and a surprising amount of patience, and the smith answers with a forge-hot laugh and hands that know exactly where to press.* *Outside, the soldiers keep beating the victory drums all night, and inside nobody hears them.*",
    declineText:
      "You raise one cup to the victory and slip away to see to the wounded. Feng Ling bellows after you, “That's two tributes you owe, Sovereign!” Yan Ming just laughs and toasts your back.",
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
      "*The Velvet Abyss blazes with paper lanterns, and the masquerade swarms with dancers, half of them illusions in crimson and silver, all of them laughing in two familiar voices.* *You walk through them all without hesitation, past a dozen false foxes and a dozen false enchantresses, and find the real pair on a balcony above the festival, masks pushed up, sharing a stolen cup of wine.* *Mei Ying sulks magnificently; Wan'er narrates the scene in a stage whisper; and then they look at each other — two women who've never been seen through by anyone — and start to laugh.* *“Prize,” Wan'er says, and kisses the fox, theatrically, then not theatrically at all; Mei Ying's real tail coils around her waist and then around yours.* *They pull you into the shadow of the balcony between them, masks falling away one by one, silk and illusion peeling off together until it's impossible to say which is which and none of you care.* *Below, the last lantern rises into the Abyss sky, and nobody on the balcony sees it go.*",
    declineText:
      "You find them, bow, and claim only a single dance. Mei Ying pouts. Wan'er sighs. “He's saving the prize, darling~” “He's cruel,” the fox agrees fondly.",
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
      "*Xuan Ji's bedchamber is warm and green, emerald silk and bamboo screens, a brazier glowing and the smell of ripe peach thick in the air.* *The two women drink to their dead first, unhurried, by name — a husband, a grandmaster, a century of friends — and then Xuan Ji pours a third cup and says, quietly, “And now to the living.”* *She feeds you peach from her own painted fingertips, letting them linger on your lips, and insists it's for your meridians; Shen Lian snorts and slides two warm fingers under your collar and declares your pulse 'medically interesting'.* *Then the two old friends look at each other over your shoulder, a long, amused, two-hundred-year look, and Shen Lian leans across and kisses the matron's mouth, sweet with peach juice.* *Xuan Ji laughs, low and surprised and delighted, like a spring thawing, and loosens her emerald robes for the heat, you understand, purely for the heat.* *Neither of them hurries. Neither of them has to.*",
    declineText:
      "You eat one peach, drink one cup, and leave them to their toast. Xuan Ji smiles. “Mm. Another night, young man.” Shen Lian calls after you that she'll prescribe it.",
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
      "*The pavilion hangs at the edge of the Citadel over a sea of moonlit cloud, and the two saintesses kneel facing each other in formal white, as if for a duel.* *Shen Yi begins a formal apology for what she is about to do, and Qingxue — for once — interrupts, and kisses her mid-sentence, and both of them freeze, astonished, and then laugh at the same moment.* *“That was not the rite,” Shen Yi says, mortified. “Do it again,” Qingxue says.* *They undo each other's sashes with grave, earnest care, as if unbinding sword-oaths, and then turn to you with matching scarlet ears and ask you, very correctly, to correct their stances.* *By the third correction there's nothing left of the formality but the moonlight; white robes pool on the pavilion floor like spilled cloud, and the two purest blades of the age choose, deliberately and with enormous enthusiasm, to fall.* *Tomorrow, Jiang Wuya's coronation will lack a bride. Tonight, nobody in the pavilion remembers his name.*",
    declineText:
      "You tell them their choosing honours you, and that the first choice should be each other's. Shen Yi bows formally. Qingxue nods. They stay in the pavilion until dawn, and neither of them goes to the coronation.",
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
      "Matriarch Chi Yue summons you to the scarlet throne at the rim of the Crimson Eclipse. Empress Ye Mo has been summoned too. Ye Mo has, for the first time in twelve centuries, obeyed.",
    hostLine:
      "Boy. Twelve hundred years ago I told this one thrones are only chairs. She's never forgiven me. Tonight we'll prove it to her. Both of you, up here.",
    guestLine:
      "*Ye Mo, without her crown, arms folded.* We are not here because she summoned us. I am here because I wanted to see if the old witch could still surprise me. ...Xuanye. Come stand by me.",
    scene:
      "*The throne sits at the edge of the torn sky, scarlet stone above a void full of stars, and Chi Yue lounges across it like a cat across a crown.* *Ye Mo climbs the steps slowly, two empresses face to face for the first time in a thousand years, all old grudges and perfect posture.* *“It's only a chair,” Chi Yue says, and pulls her down onto it, and Ye Mo — who has never once sat comfortably on any throne — laughs, genuinely, shockingly, and kisses her.* *It's a kiss like a war between two powers that have outlived every war, and it ends with both of them reaching for you, ancient, wicked and utterly delighted.* *Gilded nails and scarlet silk, a crown kicked down the steps and left there; they unmake your robes between them with thirty-one thousand years of combined patience and none of it spent on hurry.* *Beyond the rim, Heaven's Echoes gather for the next assault, and on the scarlet throne nobody gives them a single thought.*",
    declineText:
      "You bow to both empresses and take the lowest step, as a guest at a reunion. Chi Yue laughs. “Coward. Righteous little coward.” Ye Mo, oddly, smiles. “Let him go. He'll come back. They're only stairs.”",
    minAffection: 90,
    minChapter: 11,
    requires: "close",
  },
];
