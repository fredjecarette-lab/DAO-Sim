import type { UnwrittenNightDef } from "./types";

export const UNWRITTEN_NIGHTS_A: UnwrittenNightDef[] = [
  // ===================================================================================
  // LIN YUE: written to die young; tonight she wears eleven hooks, and asks for the diagnosis
  // ===================================================================================
  {
    companionId: "linyue",
    title: "The Diagnosis at Last",
    pages: [
      `*The willow outside Lin Yue’s window hangs so low tonight that its leaves brush the lattice, and the full moon comes through it in pieces.* *Sachets of mint and moonwort hang from the bed’s carved frame, and in a celadon basin by the pillows three pink lotuses float, grown from Azure Mist cuttings she has coaxed on the terrace since spring.* *She lies back inside the round arch of the bed on cream silk, a pale green robe slipping from her shoulders. Beneath it she wears white lace stitched with green lotuses, cupped high and fine as frost, silver chains looped low across her stomach, and white stockings with deep lace tops, clasped to slender straps.* *A mint ribbon is tied at her throat in a bow. She holds one end of it between two fingers.* “You remember the last ribbon,” *she says.* “I put it in your hand. This one stays where it is a while.”`,
      `*She is pink to the collarbone, and she does not look away, which is new.* “Su Tang chose the lace. I chose the hooks.” *She turns a little so you can see them: a whole row down her side.* “Eleven. I counted. It takes an age to get out of.” *Her chin comes up, short and firm.* “I used to dress so I could run to a sickbed in one breath. Sleeves tied back, hair in one knot, shoes by the door. Every page of my herbal was written fast, because a girl with a black knot in her thread doesn’t buy things that take time.” *She lets the ribbon go and touches the first hook, not undoing it.* “I bought eleven hooks, {name}. That’s a woman who expects to be here in the morning. And the morning after that.”`,
      `*Later she climbs onto the daybed under the window, rises to her knees and turns her back to you, toward the moon.* *The robe slides down to her elbows and pools round her bare feet. She has pinned her hair up while you weren’t watching: a braid falls loose at her nape, lotuses are tucked above one ear, and beads swing from the pins.* *Moonlight runs down her spine to the small of her back, where a silver chain hangs in two loops with a tiny lotus charm resting just above the lace. The straps of her stockings pull taut over the curve of her thighs.* *On the sill a lotus in a green jar has opened in the dark, and the candles beside it lean in the draught from the willow.* “Don’t come round,” *she says to the window.* “I’m going to ask you something, and I want to be brave first.”`,
      `*She turns her wrist on the sill, palm up, the way she offers it when she wants a pulse taken.* “I told you not to tell me where my thread ends. Then I told you not until after the night I was meant to die.” *A small breath.* “That night came, and I spent it with you, and I still didn’t ask. I said it was manners. It wasn’t. A diagnosis was always the end of something, for me. Somebody else’s ending, read out at a bedside.” *She looks back at you over her bare shoulder at last, amber eyes steady, a bead swinging against her cheek.* “It isn’t an ending any more. It’s only a colour. And a healer should know her own case.” *She swallows.* “I’m not shaking. Look. I’m really not.”`,
    ],
    ask: "“So, Senior Brother. {name}. The diagnosis, please: what colour am I?”",
    answers: [
      {
        label: "Tell her plainly: violet, tied to yours",
        reply: `*You tell her: violet, from her wrist to yours, with no knot anywhere.* *She says it back to herself, testing it like the name of a new herb.* “Violet.” *Then she laughs, and has to put a hand on the sill.* “I guessed every flower in the garden. Peony. Moonwort. Dew grass, twice. Not once a violet.” *She turns round on her knees, eyes bright and wet.* “There’s a bed at the end of the terrace, the empty one. The one I haven’t found yet. I’m going to plant violets in it and write the tag myself: ‘Found. Not medicinal. Grows only beside him.’”`,
      },
      {
        label: "Lay her fingers on your own wrist",
        reply: `*You come round to her and give her your wrist, and she takes the pulse without thinking: two fingers, the healer’s grip.* *Slow as a winter river. It always is.* “That’s cheating, Senior Brother.” *Her voice wobbles.* “You’re telling me to look at yours.” *You tell her that is the whole point: hers is violet, the same colour as yours, and it runs straight to the place under her fingers.* *She keeps them there a long time.* “Then I’ve been taking my own diagnosis every night for a year,” *she whispers,* “and I never once wrote it down.” *She kisses your wrist, where her thread is tied.* “Violet. I’m writing it down tonight.”`,
      },
      {
        label: "Make her guess, one last time",
        reply: `“Oh, you’re awful.” *But she is grinning at the moon.* “Green. Like the silk.” *You say no.* “Lotus pink.” *No.* “White, like the frost on the well the morning it turned sweet.” *No.* *She swings round on the daybed, the robe falling away entirely, and points at you, flushed and fierce.* “Then it’s yours. Whatever colour you are, that’s what I am. I knew that much on the gate stair.” *You tell her she is right, and that it is violet.* *She closes her eyes as if someone had handed her something warm.* “Violet. I’d never have guessed. Good. I don’t want to be a thing anyone could guess.”`,
      },
    ],
    close: `*She lets you have the ribbon in the end, and then the eleven hooks, slowly, one at a time; she counts them aloud and loses count at seven, and laughs, and doesn’t start again.* *The candles burn down behind the willow. The lotuses close in their basin.* *At dawn she is asleep with her cheek on your wrist and two fingers still on your pulse, and on the table lies her herbal, open to a fresh page headed in her neatest hand: ‘Violet.’*`,
  },

  // ===================================================================================
  // SU TANG: the grey maid nobody asks; tonight she sits in her own window, in silk she bought for herself
  // ===================================================================================
  {
    companionId: "sutang",
    title: "One Question, Free",
    pages: [
      `*Su Tang has had a round window cut in her little room behind the tea station, paid for it out of her own wages, and told the whole outer court so.* *Tonight she sits in it.* *A full moon fills the circle behind her; peach blossom leans in at the top, paper lanterns glow on either side, and she perches on the carved sill with one bare foot tucked under her.* *Peach silk slips off her shoulders. Underneath is lace the colour of the inside of a peach, embroidered with pink blossom and tied at the front with a little bow; lace at her hips hung with fine gold chains; stockings with deep lace tops; a pink satin ribbon knotted round one thigh, its long end trailing to the floor.* *Blossom in her twin buns, jade beads swinging from the pins.* *She hides her mouth behind a round silk fan, and you can still see her laughing.*`,
      `“Don’t you dare say anything yet. Let me look at your face first.” *She peeks over the fan and nearly falls off the sill.* “Oh, that’s worth it. That’s worth the whole year.” *She lowers the fan to her chin.* “Between you and me, it cost eleven months of tips. Silk from the Qingyun dyers, lace from a woman in the border market who makes it for concubines. I priced it in cups of tea and stopped counting at two thousand.” *Then, short and flat:* “I’ve never bought anything for me. Not once. Four years selling rumours, and before that I was the furniture.” *The grin comes back.* “It isn’t for sale. It isn’t a bribe. It isn’t in anyone’s colours.” *She twirls the ribbon on her thigh.* “Not even Cloudpeak blue. All pink. Mine.”`,
      `*Later she sprawls on her front across the daybed, knees on the pink silk, kicking her bare feet in the air like a girl reading somebody else’s letters.* *The robe has slid off her completely and lies in a peach heap by the bolster, and you can see the whole long line of her back: the thin straps, the lace cut high over the curve of her bottom, the gold chain swinging from her garter as she kicks.* *Petals blow in through the window and settle in her hair. A candle gutters on the side table and stands up again.* *She looks back at you over her bare shoulder, wicked, and rings an imaginary bell.* “Gossip hour. Item one: the maid.” *A beat.* “Here are the rules. Nobody has ever paid me to talk about myself, because nobody ever asked. So tonight you get one question. Free. And I answer true.”`,
      `*She props her chin on her hands.* “Do you know what it’s like, being grey? The Script doesn’t hate you. It doesn’t anything you. You pour, and people talk across you as if you were a teapot. I once heard a man plan his wife’s poisoning over my tray, and he never even lowered his voice.” *She shrugs one bare shoulder.* “That’s why I was good. Nobody hides from furniture.” *Then, quieter and flat, the way she speaks when it’s real:* “But furniture doesn’t get asked things. Not ‘how are you, Tang’. Not ‘what do you want’. Twenty years.” *She laughs at herself and kicks a foot.* “So tonight I’m being asked. By the Sovereign. In my own silk, in my own window.” *She tilts her head.* “Go on, then. Spend it well.”`,
    ],
    ask: "“One question, Sect Master, free and true, and then the shop shuts for good. What do you want to know about the maid?”",
    answers: [
      {
        label: "Ask what she wanted most as a girl",
        reply: `*She opens her mouth with a joke ready, and it doesn’t come.* “For someone to gossip about me.” *Flat. Small.* “Isn’t that silly? Not nice things. Anything. I used to lie awake in the kitchen loft making up rumours about myself. ‘They say the little maid is a lost princess.’ ‘They say she poisoned a magistrate.’ I’d have taken either.” *She rolls onto her back on the silk and looks at you upside down.* “And now half the mountain talks about me every day. The Sovereign’s tea-girl, the one with the ribbons.” *A slow, enormous smile.* “I listen to every word. I never correct a thing.”`,
      },
      {
        label: "Ask why she always laughs behind something",
        reply: `*She goes still with the fan halfway to her face, and looks at it.* “Oh.” *A short laugh.* “The owner of the Willow fined me a day’s wages when I was twelve, for laughing at a guest. He’d fallen in the fishpond. It was the funniest thing I’d ever seen.” *She turns the fan over in her hand.* “Maids laugh behind trays. Behind sleeves. Behind doors. I’ve done it so long I didn’t know I still did.” *She looks at you, then flings the fan across the room. It lands in the teapot.* *She laughs, loud and unlovely and helpless, with her whole face, until she has to bury it in the pillow.* “There. Fine me.”`,
      },
      {
        label: "Ask nothing; tell her something of yours",
        reply: `*She props herself up, suspicious.* “That’s not how it works. That’s the opposite of how it works.” *You tell her anyway: something nobody on the mountain knows. That you do not sleep easily. That some nights you lie awake saying over names no one else alive has heard, so that someone still says them.* *She is quiet for a long time.* “That’s worth more than my whole ledger,” *she says at last.* “Nobody gives the maid anything for nothing.” *She crawls across the silk and lays her head on your chest, her ear to your heart.* “I’m not selling it. Ever. I’m just going to keep it here, and stay up with you.”`,
      },
    ],
    close: `*The lanterns burn low one after another, and the peach petals keep blowing in at the round window until the pink silk is covered in them.* *Some time after midnight she murmurs, very sleepily, “Item two,” and never gets to item two.* *In the morning she opens the tea station late for the first time in four years, and the outer court gossips about it until noon. She pours for every one of them, humming, and doesn’t correct a word.*`,
  },

  // ===================================================================================
  // YE WAN'ER: written as the lesson, every line rehearsed; tonight she burns the script and doesn't watch the house
  // ===================================================================================
  {
    companionId: "waner",
    title: "An Unrehearsed Act",
    pages: [
      `*Wan'er’s chamber is dressed like a stage, as it always is: crimson curtains drawn back from a tall window, lanterns of pierced brass glowing gold, incense curling up from a dish on the ledge. Beyond the glass hangs a crescent moon, red as a fresh cut.* *She sits on a chaise of wine-dark velvet with her red silk robe fallen to her elbows. Under it, a bustier of black gauze embroidered all over with red roses, held up by crimson satin straps that cross her shoulders like ribbons on a gift; a crimson belt at her waist hung with gold chains and garnet drops that sway against her bare hip; sheer black stockings with deep lace tops.* *Gold pins in her hair, a red rose, rubies trembling on fine chains.* *She is fastening the last garter clip, slowly, with her eyes closed, and she doesn’t open them when you come in.*`,
      `“I always watch the house, darling.” *Click: the clip closes on the lace.* “Every room I’ve ever walked into, I’ve watched the faces to see how I was landing. My father’s hall. Every sect banquet. You, on the wall with the peach.” *She smooths the stocking with one red fingernail, lashes still down.* “I wrote a scene for tonight. Three acts, a costume change, and a line in the second act that would have made you blush to the ears. It was magnificent.” *A careless little gesture at the incense.* “I burned it at dusk. That’s it, smoking.” *Her voice drops.* “The lesson in the Script had all her lines written. She seduced on cue and died on cue, and a boy learned virtue. I don’t know what happens next tonight, {name}. I’ve never once not known.”`,
      `*She rises to cross the room, then changes her mind halfway, which you have never seen her do, and sinks onto the gilded end of the chaise with her back to you, facing the window and the red moon.* *The robe slips lower down her arms. Her back is bare to the waist but for black lace, and down it run roses: crimson blooms stitched on the straps between her shoulder blades, gold chains looped beneath them, a garnet hanging from each.* *The lace is cut high over the curve of her hips; a crimson garter strap pulls taut across the back of her thigh; red heels, glossy as lacquer, finish her black stockings.* *Rose petals lie scattered over the velvet and the floor. She did that at dusk too, then thought it too much, then left them.* “Stay there,” *she says over her shoulder, red-mouthed.* “If I see your face, I’ll start acting.”`,
      `*She rests one hand on the gilt arm of the chaise and looks at the moon instead of you.* “Do you know what I was for, in the Script? I was for being struck down. Pretty, wicked, a cup in my hand. The boy’s sword, a speech, and the audience goes home thinking, good, she had it coming.” *Her voice is light. Her hand is not.* “So I made sure I was the best thing on any stage. If I was always interesting, nobody would ever want the last act.” *The incense threads past her shoulder.* “That’s the part I can’t play yet. Stopping. Being nothing much, for one night, and finding you still there in the morning.” *She turns her head a little, not quite far enough to see you.* “I’ve rehearsed every line of my life. I haven’t got one for this.”`,
    ],
    ask: "“So you tell me, {name}, because I truly don’t know: what happens next?”",
    answers: [
      {
        label: "“Nothing. I just sit here with you.”",
        reply: `*You sit on the chaise behind her and do nothing at all.* *She waits for the move. It doesn’t come. A full minute. Two.* “This is excruciating,” *she whispers.* “Nobody’s doing anything. There’s no plot.” *Another minute. Slowly her shoulders come down, and she leans back against your chest, a little at a time, like a woman lowering herself into a hot bath.* “Oh,” *she says, in a voice you have never heard from her, small and surprised.* “Oh, it’s nice. Being boring is nice.” *She closes her eyes again.* “Don’t tell anyone, darling. I have a reputation~”`,
      },
      {
        label: "Come round and make her look at you",
        reply: `*You come round the end of the chaise and kneel in the petals in front of her, so there is nowhere else to look.* *Her face does three things at once: the slow smile, the arched brow, the knowing look from under her lashes, every one a mask she has worn since she was nine.* *You wait. They slide off one at a time, and what is left is only Wan'er, flushed and uncertain and twenty-four years old.* “That’s not fair,” *she says unsteadily.* “That’s my face. Nobody’s seen that one since my father’s hall.” *She takes your face in both hands.* “Well. Now you have. Don’t you dare review it.”`,
      },
      {
        label: "“You improvise. I’ll follow your lead.”",
        reply: `*Her eyes fly open.* “Me? Improvise?” *She looks genuinely frightened, which is delicious, and then the actress in her squares her shoulders.* *She tries. She kisses you, misses slightly, and laughs into your mouth. She tosses her hair and catches a pin in the curtain. A red heel goes skidding across the floor.* *Soon she is laughing too hard to stand, sprawled across the velvet in a drift of petals with gold chains everywhere.* “That was the worst scene ever staged,” *she gasps.* “Nobody wrote it. I did.” *She pulls you down by the collar.* “Again. Badly. I want to be terrible at something with you.”`,
      },
    ],
    close: `*The lanterns gutter one by one; the red moon slides out of the window frame and leaves the curtains dark.* *Nobody draws them. Nobody calls a cue.* *In the morning there are petals in the bed, petals in her hair, and a red heel on the windowsill that neither of you can explain.* *Wan'er wakes with no idea what the day will bring, and lies there a long while smiling at the ceiling, not planning a thing.*`,
  },

  // ===================================================================================
  // SU QINGXUE: written to fall in the snow for a reason that wasn't hers; tonight she wants with no reason at all
  // ===================================================================================
  {
    companionId: "qingxue",
    title: "Without a List",
    pages: [
      `*Snow lies on every peak beyond Su Qingxue’s window, and she has opened it.* *Clear cold air comes in over the sill and stirs the candles; the full moon rides above the ridges, and the whole room is blue and silver.* *She lies back in the deep alcove of her bed on navy velvet and darker silk, one arm crooked behind her head, silver hair loose to her waist and pinned on one side with a jade lotus.* *Her lace is frost made into thread: pale blue and white, worked in lotus petals over her breasts and edged with crystal drops. Fine silver chains loop across her bare stomach; white lace sits at her hips; tiny jewelled clasps hold up white stockings with deep lace tops.* *A sheer robe the colour of ice lies open around her.* *On the sheet beside her, unsheathed, lies her frost sword.*`,
      `“The cat has the rack,” *she says, before you can ask.* “It will not move. I have asked it formally.” *Her ears are pink. Her eyes are steady.* “The first night, I laid my sword on the far side of the room, because I thought I had to choose. The blade or the wanting. The Alliance taught me that one ruins the other.” *Her hand rests on her thigh beside a garter clasp, very still.* “I have stopped believing my elders about that too. The sword is mine. So is this.” *She glances at the open window.* “And I opened that myself. Sixteen winters I dreamed of the cold under the lid. Tonight I wanted to lie in it and be warm, and know that I was not waiting for anyone to lift anything.” *A breath.* “I am not cold, {name}.”`,
      `*She sits up and turns from you toward the round window, one hand braced on the velvet, the ice-blue robe sliding off both shoulders and gathering at her hips.* *Her back is bare but for the thinnest crossing straps of white lace. Her hair falls down it like snow off a roof. Silver chains hang in loops over the lace at her hip, and the garter straps run taut down the backs of her thighs to the white stockings.* *Candles stand along the stone at the foot of the bed, burned down into soft pale towers.* *Somewhere past those ridges lies Azure Peak.* *She looks at the mountains for a long time, and then back at you over her bare shoulder, pale eyes very clear.* “I have been trying,” *she says,* “to make a list.”`,
      `“Point one.” *She stops.* “There is no point one. I have sat here an hour with my notebook and I cannot number it.” *A faint crease between her brows, as if a form had gone wrong.* “I numbered everything. The writ. Lin Feng. The well. Point one, point two, point three, so that no one could say I had felt my way to a conclusion like a foolish girl in the snow.” *Her voice goes quieter rather than warmer, which is how you know.* “The Script wrote that I would fall for a man in the snow, for no reason, because a hook pulled. I cut the hook. And now I want you, for no reason I can write down, and it frightens me more than the hook ever did.” *She looks at you.* “Is that permitted?”`,
    ],
    ask: "“Point one is missing, {name}. Tell me whether a woman may want something with no reason she can write down, and still be precise.”",
    answers: [
      {
        label: "“Wanting it is the reason. That’s precise.”",
        reply: `*She considers it the way she considers a correction to her stance: in silence, testing the angle.* “Wanting it is the reason.” *Her ears go scarlet.* “That is circular.” *A pause.* “It is also accurate.” *She takes her notebook from the sill, writes one line, and shows you: ‘Point one: I want him. No further evidence required.’* *Then she closes it, sets it on the floor among the candles, and holds out her hand to you without another word.* “Classified,” *she says, when you reach her.* “The rest of it. All of it. Come here.”`,
      },
      {
        label: "Make the list for her, aloud",
        reply: `*You sit beside her at the window and begin. Point one: she opened the window. Point two: the sword is on the bed. Point three: she is looking at you like a sword form she means to learn.* *She listens very straight-backed, very pink.* “Point four,” *she says quietly, taking over.* “He let me speak first. Point five: he has never once rescued me without asking.” *She stops.* “Point six.” *And then she simply kisses you, hard and precise, before she can number it.* “There,” *she breathes against your mouth.* “That one does not go in the notebook.”`,
      },
      {
        label: "Correct her stance by touch, without a word",
        reply: `*You set your hand at the small of her back, the way you correct her seventh form at dawn, and turn her a finger’s width toward you.* *Her breath catches. Her ears turn scarlet, as they always do.* “That is not an answer,” *she says, very coldly.* *You don’t move your hand.* *After a moment she leans into it, all the way, and lets her head rest on your shoulder.* “Do it again,” *she says.* “So I can memorise the angle.” *Her voice cracks on the last word into something very nearly a laugh.* “No. Do it again because I want you to. There. I said it without a reason.”`,
      },
    ],
    close: `*She leaves the window open all night.* *Once a handful of snow blows in and melts on the warm stone before it can settle; the candles gutter and stand up again.* *At dawn the frost sword is still lying on the bed, and the cat has come down from the rack to sleep across its hilt.* *Su Qingxue does not move it. She does her forms at the window in your inner shirt, and counts nothing at all.*`,
  },

  // ===================================================================================
  // SHEN LIAN: the disgraced teacher in a boy's legend; tonight she has made something for nobody but herself
  // ===================================================================================
  {
    companionId: "shenlian",
    title: "A Scent for Nobody",
    pages: [
      `*Shen Lian’s private wing of the Alchemy Hall, long past midnight. Every shelf is crowded with bottles, cinnabar red, bile green, violet and amber, a hundred colours stoppered in glass.* *Two braziers burn on carved stands, and their smoke threads lazily up into the dark green curtains.* *She sits on a long settee of red velvet with her legs crossed, one gold-heeled foot on a footstool, her emerald robe with its gold-stitched borders fallen off both shoulders.* *Beneath it: a corset of red and gold lace worked in lotuses, gold chains slung low over her hips, red lace beneath them, sheer black stockings with lace tops and little gold clasps.* *A gold lotus crown set with emeralds sits in her black hair beside her jade pin and its green tassel.* *She holds a small vial to her cheek. It glows amber, warm as a coal.* “Sit, child. No. There, where I can see your hands.”`,
      `*She tips the vial so the light moves inside it.* “Do you know what this does?” *A slow smile.* “Nothing.” *She lets that sit.* “A hundred and twenty years at the furnace, little Sovereign. Every drop I ever made was for something. A fever. A buyer. My master’s formulas. Some boy’s legend that wanted a clever old woman in it, so that he’d have someone to inherit from.” *She turns the vial the way she turns a wrist to find the pulse.* “This heals no one. It sells to no one. It goes in nobody’s story. It’s a scent. It smells like the inside of my furnace at midnight with the lid off, and I made it for me.” *Her red mouth curves, and her voice drops.* “Ling Su told me to stop letting old men make me small. It took me twenty years and you.”`,
      `*She rises, the green robe sliding to her elbows, and crosses to her dressing table under the red lanterns.* *Her back is all smooth skin and fine red straps, doubled over her shoulders; red-and-gold lace sits low on her hips with gold chains swinging from it at every step, and red garter straps pull down the backs of her thighs to the black lace of her stockings.* *She leans one hand on the carved table, beside a little jade pot and a second vial, and looks at herself in the oval glass.* *The woman in the mirror smiles back at you, red-lipped, crowned in gold, entirely unashamed.* *She unstoppers the amber vial. The scent comes across the room slowly: smoke, warm resin, something bittersweet underneath, like burnt honey.* “You wanted to know,” *she tells the mirror,* “what the third line said.”`,
      `*She touches the stopper to her wrist, then to the hollow of her throat, watching herself do it.* “On the cauldron’s rim. ‘Ling Su taught. Shen Lian made.’ And then the small one, that I wouldn’t let you read.” *A short laugh.* “It says ‘Not small.’ Written very small. I was moved, child, not clever.” *She sets the stopper down.* “Twenty years they called me indecent. I’d stand in a village square telling a headman to boil his water, and I could feel him thinking it. The Script needed me disgraced, you see. A legend wants a fallen teacher.” *Her eyes find yours in the glass.* “I stopped being ashamed long ago. Tonight is the first night I’ve stopped noticing that I’m not.” *She lifts the vial to the lantern.* “Which leaves one problem.”`,
    ],
    ask: "“Everything I make gets a name before it goes on the shelf, little Sovereign, and I have never once named a thing after myself. What do I call it?”",
    answers: [
      {
        label: "Call it Lian, and nothing else",
        reply: `*She is quiet for a breath too long.* “Lian.” *She says it to the woman in the glass.* “Not Shen Lian, elder, expelled, late of the Bamboo Sanctuary. Not Grand Apothecary. Only what she called me through the furnace door.” *She writes it on a slip of paper in her atrocious calligraphy and ties it round the neck of the vial with a thread pulled from her robe.* “You realise, child, that if Yao Ling sees this she’ll name a weed after herself by morning.” *Her voice is rough.* *She comes back across the room and tucks her scented wrist under your nose.* “Clinically. Does it suit me?”`,
      },
      {
        label: "Call it Midnight Furnace, and laugh",
        reply: `*Her laugh is low and wicked and delighted.* “Midnight Furnace. Child, that’s the name of a pill the Sanctuary would burn me for twice.” *She turns from the mirror with the vial in her fingers, considering you.* “You’re right, of course. It smells exactly like that night. Two of us, one fire, three sticks of incense.” *She dabs a drop at the base of your throat, slowly, two fingers lingering against your pulse.* “There. Now it’s on both of us, and it’s rising.” *A warm, unhurried look.* “Medically interesting, little Sovereign. I’ll want to take readings all night.”`,
      },
      {
        label: "Tell her it never goes on the shelf",
        reply: `*She stops with the stopper halfway home.* “Never?” *You tell her no. It isn’t stock. It isn’t a formula for her lineage, or for Yao Ling to copy. It is hers, and some things a woman makes don’t need a label.* *She looks at the vial for a long moment, then at the mirror, then at you.* “Do you know, I have never owned a thing I wasn’t ready to sell or to teach.” *She sets it on the dressing table, unlabelled, beside the jade pot.* “Fine. No name. No shelf. No disciples.” *She crosses back to you, scented and slow.* “Then you’ll have to smell it on me to remember it, child. Often.”`,
      },
    ],
    close: `*She doesn’t bank the braziers. She lets them burn down on their own, and goes to bed, as she was once told to.* *The red lanterns go out one by one. The scent stays in the room all night: smoke and resin and burnt honey, warm as a furnace with the lid off.* *At dawn she is asleep across you with her crown on the floor and her hair everywhere, and for the first time in twenty years she does not wake before the fire is cold.*`,
  },
];
