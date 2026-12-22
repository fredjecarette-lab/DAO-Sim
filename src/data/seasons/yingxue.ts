import type { SeasonWriting } from "./types";

/** Ying Xue’s seasons. */
export const SEASONS_YINGXUE: SeasonWriting = {
  id: "yingxue",
  turn: {
    winter: `*She sniffs the air at the door of her lodge.* “Snow by dark. Proper snow.” *She looks satisfied, which on her looks like a wolf at a full larder.* “Brazier’s lit. Wine’s on. Rule six still stands: nobody else allowed in.” *An amber glance.* “Except you, Big Cat. Second-warmest thing on the mountain. The brazier’s still winning.”`,
    spring: `“Thaw.” *She scowls at the mud on her boots.* “Worst season. Tracks wash out, ice goes rotten, every river lies.” *She sniffs.* “Wind’s turned, though. Smells green. Smells like things being born that I’ll have to leave alone.” *She drops a brace of snow hares at your feet.* “Last good ones of the winter. Eat.”`,
    summer: `*She is lying in the deepest shade on the mountain, which happens to be your shadow.* “Too hot.” *One amber eye opens.* “Up north the sun barely sets this time of year. No stars. Can’t hunt by them.” *She shifts closer.* “Your shadow’s cooler than other people’s. Don’t move. I tracked it all afternoon.”`,
    autumn: `*She comes up the path with frost on her boots and a stag across her shoulders.* “Rut’s on. Stags go stupid. Like people at weddings.” *She drops it by the kitchen door and sniffs the air.* “Cold’s coming early. Good. I’ve been laying in stores.” *A sidelong look.* “Some for you. Don’t ask where I keep them.”`,
  },
  outfits: {
    winter2:
      "Fitted white winter silks embroidered with silver frost, a black leather hunting harness and bow across her back, crouched on a snowy ridge reading tracks, amber eyes narrowed.",
    spring:
      "A short moss-grey hunting coat cuffed with white fox, leggings and soft boots, white hair braided back, kneeling beside a melting stream under early plum blossom.",
    spring2:
      "A hooded oiled-leather rain mantle the colour of wet bark over her silks, a knife at each hip, watching from beneath a dripping pine in spring rain.",
    summer2:
      "A sleeveless white linen ranger’s tunic belted in black leather, bare arms, short trousers and wrapped calves, bow in hand, on a sunlit tundra ridge thick with wildflowers.",
    autumn:
      "A rust-and-amber quilted hunting jacket over white silks, a brace of game at her belt, white hair loose in the wind, walking among golden larches.",
    autumn2:
      "Sleek black ranger’s leathers with silver buckles and a necklace of white wolf teeth, bow drawn, beneath a harvest moon on a frosted hillside.",
  },
  festival: {
    title: "The Rangers’ Cairn",
    painting:
      "Night on a snowy ridge above the Frostveil tundra: Ying Xue in white wolf-fur stands beside the Sovereign at a great stone cairn hung with horn lanterns, releasing a paper lantern that drifts north over dark star-tombs.",
    pages: [
      `*The cairn stands on the last ridge before the star-tombs: a heap of grey stones taller than two men, older than anyone’s grandmother, and tonight it is hung all over with lanterns of scraped horn.* *Rangers come up the slope in ones and twos, fur-hooded, silent, each with a lantern in hand.* *Ying Xue walks beside you with hers unlit.* “Rangers’ lantern night,” *she says.* “One for everyone the tombs kept. You hang it on the cairn. Then you send a paper one north on the wind, over the tomb fields.” *She sniffs.* “So the ones still down there can see which way is out.” *A dry glance.* “Rangers don’t believe in much. We believe in that.”`,
      `*Heads turn as she passes. Some of the rangers look away. One spits in the snow.* *Ying Xue doesn’t slow down.* “My old band,” *she says, very evenly.* “I sealed a door on a star-beast to save them. With my brother on the wrong side. They lived. They never forgave me.” *Her mouth twitches.* “Ranger logic.” *An old woman with a face like a walnut stops in front of you, looks Ying Xue up and down, and nods, once.* *Ying Xue nods back. Nothing else is said. When the woman has gone she breathes out.* “Mother Gao. Taught me to skin a hare. That’s the first nod in seven years.” *She sniffs, hard.* “Wind’s cold. Eyes water.”`,
      `*She finds a gap high on the north face of the cairn, the side that looks towards the tombs, and climbs to it with your hand at her back.* *She lights her horn lantern and hangs it there, beside an older one gone green with weather.* “That one’s mine too. Seven years. Every one I’ve hung for him is still up here. Nobody takes them down.” *She lays her palm flat on the cold stone a moment.* “Lu.” *That is all.* *Then she drops back down beside you, unrolls a paper lantern from her pack, and lights it from yours, without asking, as if your flame has always been hers to borrow.* *The paper fills with heat and strains north, towards the dark, and she holds it between your hands and hers.*`,
    ],
    ask: "“Rangers say a wish on the wind and never twice. Wind’s north. Say yours, Big Cat. Once.”",
    wishes: [
      {
        label: "That Cloudpeak’s stores stay full through every winter",
        reply: `*She nods slowly, approving, the way she nods at good snowshoes.* “Good wish. Full stores, full bellies. Nobody lies down in the snow because they’re too hungry to walk.” *She watches the lantern climb.* “Most people wish for gold. Gold doesn’t keep you warm. What gold buys does.” *A sniff.* “I’ll bring the meat. You bring the stones. Between us nobody on that mountain starves.” *A pause.* “Except the heiress. She can starve a bit.”`,
      },
      {
        label: "To read the sign that Heaven leaves",
        reply: `*Her amber eyes narrow, interested.* “Everything leaves sign. Wolves. Men. Weather.” *She nods north, at the lantern going over the tombs.* “Heaven too. It drags its feet. Same tracks, same places, every time. Pushes a luck-boy at the same salt lick till the snow’s worn through.” *A slow, dangerous smile.* “You already smell it, Big Cat. You just don’t crouch down and look. I’ll teach you to crouch.” *She sniffs.* “It’ll be the first thing anyone ever taught you.”`,
      },
      {
        label: "That she never walks into the dark alone again",
        reply: `*She huddles deeper in her fur and watches.* *For a moment you think she hasn’t heard. Then she sniffs the air, once, and doesn’t look at you.* “Wind took that,” *she says, rough.* “Good. Don’t say it twice. Rangers don’t.” *She watches the lantern until it is a spark over the tombs, and then nothing.* *Then, without a word, she leans her whole weight sideways against your shoulder, the way she leans against a tree she trusts, and stays there.*`,
      },
    ],
    close: `*The rangers go down the ridge in ones and twos. Mother Gao nods again on the way past.* *At the bottom of the slope Ying Xue unhooks a small horn lantern from her belt and hangs it on yours.* “Rangers carry one so they can be found in a whiteout.” *She doesn’t say thank you. She never does.* “Now you can find me.”`,
    keepsake: {
      name: "Ying Xue’s Horn Lantern",
      desc: "A small ranger’s lantern of scraped horn panes in a frame of antler, the kind hung on the cairn for the lost. Its light carries a long way through snow, and it smells faintly of smoke.",
      icon: "A small lantern of honey-coloured horn panes set in a pale antler frame, a leather loop at the top, warm flame inside.",
    },
  },
  boudoir: {
    winter: [
      "A black lace bralette and high-cut briefs under her heavy white wolf-fur cloak, held loosely at the throat and falling open down the front, crouched before the deep brazier in her lodge, amber eyes glinting, snow at the shutters.",
      "A sleeveless silver-white lace shift threaded with frost-pale embroidery and grey wool stockings to the thigh, sprawled across black bear pelts with a cup of mulled wine, snow piling against the shutters, firelight.",
    ],
    spring: [
      "An amber lace bralette and high-cut briefs under an amber silk wrap tied loosely at one hip and falling open, long bare legs, perched on a mossy rock above a moonlit snowmelt stream, plum blossom above.",
      "A white lace breastband and low lace drawers under an open hunter’s leather vest, lounging in the hay of a stable loft while spring rain drums on the roof, wet plum petals on the sill.",
    ],
    summer: [
      "A silver lace bandeau and high-cut briefs clinging wet to her skin, rising from a glacier-fed pool at night, a cord of wolf teeth at her throat, white hair streaming, cold mist on the water.",
      "A black lace halter tied at the nape, her back entirely bare, and short black lace drawers, bare legs, lying on the warm stone roof of her lodge at night beneath a sky thick with stars.",
    ],
    autumn: [
      "An amber suede jerkin unlaced to the waist over a russet lace balconette, a short fur-trimmed wrap skirt slit to the hip, sitting on her lodge doorstep at dusk among red larch needles and hanging game.",
      "A sheer black gauze robe slipping off both shoulders over a smoke-grey lace corset and briefs, a fine silver chain at her waist, kneeling by the brazier, the harvest moon filling the open door.",
    ],
  },
  nights: {
    winter: {
      title: "The Fire Kept",
      pages: [
        `*A blizzard has shut the whole mountain in, and her lodge by the Mountain Gate is the only warm thing left in the world.* *Ying Xue crouches before the deep brazier with her white wolf-fur cloak held closed at her throat by one hand, and only a black lace bralette and high-cut briefs beneath it; it falls open down the front whenever she reaches for the wood, and she does not trouble to close it.* *She feeds the fire one stick at a time, watching each catch before the next.* “Boots off,” *she says, without turning.* “Rule two.” *You take them off. She sniffs.* “Better. Wet leather stinks.” *Snow hisses against the shutters. She sets one more stick in and sits back on her heels, satisfied.* “Good fire. Good wind. Nobody coming up the mountain tonight. Just us.”`,
        `*She doesn’t look away from the coals.* “Three winters in the tomb. On my own.” *Flat, the way she reports tracks.* “You learn the fire. Too much, you burn your air. Too little, it dies at the hour of the ox and so do you.” *She turns a stick with two fingers.* “So you sleep in pieces. Two hours. Wake. Feed it. Sleep. Wake.” *A dry glance at you.* “Still do. Every winter night for seven years. Never slept one through.” *She sniffs.* “Not even with you. You didn’t notice. Good. Means I’m quiet.” *A pause.* “You sleep like a dead man, by the way. Biggest predator in the Nine Provinces, and you sleep like a kitten in a basket.”`,
        `*The cold comes in under the door and she lets the cloak go at last, and it slides off her shoulders onto the floor.* *She pulls on a sleeveless shift of silver-white lace, threaded with frost-pale stitching, and grey wool stockings to the thigh, then sprawls across the heap of black bear pelts by the wall and reaches for the jug warming at the brazier’s edge.* *She pours two cups of mulled wine, very correctly, the way a ranger settles a debt, and hands you one.* “Drink. Ginger and pine. Lu’s recipe.” *She drinks hers in one long swallow and refills it.* *Her white hair is loose over the black fur. The firelight makes her eyes the colour of the wine.* “He kept the fire,” *she says.* “When I was small. I slept. He kept it.”`,
        `*She turns the cup in her hands.* “Last one who did.” *The blizzard throws itself at the lodge and the shutters shudder and hold.* “Since then nobody. Not the band. Not the Queen; she’d keep it, but she’s a queen, she’s got a kingdom to keep, I don’t ask.” *She sniffs.* “I keep it. I’m good at it. I’ve never let one go out.” *She sets the cup down on the pelts, very precisely.* “But I’m tired, Big Cat. Seven winters of two hours.” *She doesn’t look at you. That is how you know it costs her.* “Tonight I want to sleep. All the way down. Like I was six. And I don’t know how, unless somebody else has the fire.”`,
      ],
      ask: "“If I sleep tonight. Really sleep. Will you keep the fire?”",
      answers: [
        {
          label: "Keep it, and tell her to sleep",
          reply: `*She lets the silence stretch, cold and clear, the assessing look, the one she gives tracks.* *Then she nods, once, as if a deal has been struck at a ranger’s brazier.* “Two hours. Feed it two sticks. Not three.” *She lies down on the bear pelts, turns on her side towards you, and pulls your knee against her back like a windbreak.* “And if it goes out, I’ll know. I’ll know in my sleep.” *She closes her eyes.* *It takes a while. You feel her wake twice, reach for wood that isn’t there, find your hand on the stick instead, and go down again. The third time she doesn’t wake at all.*`,
        },
        {
          label: "Keep her too warm to need it",
          reply: `*One white eyebrow goes up.* “Bold.” *She sniffs the air, slowly, as if testing your claim.* “You know what happens to rangers who trust a body over a fire? They freeze. Usually around the third hour.” *She drains her cup, sets it aside, and crawls across the bear pelts towards you with a low, amused sound in her throat.* “Prove it, then. If I wake up cold, you’re sleeping in the snow.” *She pulls the fur up over both your heads.* “Rule seven,” *she murmurs against your neck.* “Warmest body doesn’t get to sleep first.”`,
        },
        {
          label: "Ask her to teach you how she banks it",
          reply: `*Something in her face changes, sharpens, warms.* “Teach you.” *She sets the cup down and moves to the brazier, and you kneel beside her.* “Ash here. Not there. Bank it from the windward side.” *She takes your hand and shows you, the knuckles, the angle, the exact weight of a log that will last till the ox hour.* “Lu taught me like this. Hands on hands.” *She watches you lay the last stick.* “There. Now it’s not my fire, or yours. It’s ours.” *She sits back.* “Now I can sleep. Ours doesn’t go out.”`,
        },
      ],
      close: `*The blizzard blows itself out somewhere before dawn, and the lodge goes so quiet you can hear the coals settle.* *She doesn’t wake. Not at the second hour, not at the fourth.* *When grey light comes through the shutters she is still asleep in the bear pelts, curled on her side, one hand open, and the brazier is still burning, low and steady, the way she taught it.*`,
    },
    spring: {
      title: "The Den",
      pages: [
        `*Spring at night smells of mud and meltwater and things growing in the dark.* *Ying Xue leads you up the stream above the Herb Terrace without a torch, by the moon alone, and stops on a mossy rock above the water.* *She is wearing an amber lace bralette and high-cut briefs under an amber silk wrap tied loosely at one hip, and her shoulders and long legs are bare, and she looks profoundly uncomfortable about it.* “The Queen sent it. Said ‘spring’.” *She glares.* “Don’t.” *Plum blossom hangs on the branch above her. She crouches on the rock and puts a finger to her lips, and points down.* *In the bank below, half hidden under the roots of an old pine, there is a hole. In the hole there are four small grey shapes, tumbling over each other.*`,
        `“Wolf den,” *she breathes.* “Mother’s off hunting. Back by dawn.” *She watches the cubs with an expression you have never seen on her, and can’t name.* “Rangers kill them. Every spring. Find the den, kill the litter. They grow up, they take your herds, they take you.” *She sniffs.* “I did it for years. Good at it. Quick.” *A cub falls over its own paws. Her mouth twitches.* “Found this one a week ago. Didn’t.” *She is silent a while.* “Mother leaves them. Just goes. Trusts the den’ll be there when she gets back.” *Her voice drops.* “Never trusted a den. Never had one. Lu and me slept wherever the fire was. If the fire moved, we moved.”`,
        `*The rain comes without warning, a cold spring downpour, and in a breath the amber silk is soaked and clinging and she swears with real feeling.* “Stable loft. Go.” *You run. The loft above the sect stables is dry and dark and smells of hay, and the rain drums on the roof like a war-drum.* *She strips off the wet wrap and the soaked amber lace with a hiss and digs in her pack, and comes up with a white lace breastband and low lace drawers, which she puts on, and then her hunter’s leather vest over them, unbuttoned, which she clearly considers a compromise.* “Hua Qian’s idea. The lace.” *She drops into the hay beside you.* “Two killers share a brazier, she gives you advice. I should have stabbed her.”`,
        `*She lies back in the hay and listens to the rain.* “My lodge,” *she says, after a while.* “You’ve seen it. One bag by the door. Knives. Flint. Furs rolled. Always.” *She lifts a hand and lets it fall.* “I could be gone in an hour. Always could. Every place I’ve slept, I could leave by dawn and not look back.” *Rain drums.* “Only lately I don’t check the bag. Lately I come back up the mountain and smell your smoke from the river and something in me goes down. Like a hackle.” *She turns her head in the hay and looks at you, amber eyes very steady in the dark.* “Dens are where trappers find you, Big Cat. That’s what dens are. Everybody knows that.”`,
      ],
      ask: "“That mother wolf. Leaves the den, comes back, trusts it’s there. Is that what this is? You and me. A den?”",
      answers: [
        {
          label: "Yes: a den, and I’ll be there",
          reply: `*She lets the quiet settle like snow over tracks, listening to the rain.* *Then she sniffs, once, and nods, the way she nods at a track she has decided to follow all the way.* “Den.” *She tries the word again.* “Den. With a Big Cat in it.” *She rolls onto her side in the hay to face you.* “I’ll still go out. Every night if I want. Hunting.” *You tell her that is what dens are for: somewhere to come back to.* *Her mouth twitches.* “Then I’ll come back with something dead every time. That’s the rule. You stay. I hunt.” *A pause.* “Mostly I hunt. Sometimes I stay too.”`,
        },
        {
          label: "No: we’re the pack that hunts the trappers",
          reply: `*Her eyes flare amber in the dark, and she grins, slow and sharp.* “Better.” *She sits up in the hay, vest falling open, lace pale on her skin.* “Not a den. Dens get dug out. A pack doesn’t sit still to be found.” *She leans close, her breath warm on your jaw.* “Trapper comes up this mountain, sniffing for us, we let him get right to the den mouth.” *Her teeth graze your ear.* “And then there’s nothing there but us, behind him.” *She laughs low in her throat and pulls you down into the hay.* “Pack, Big Cat. I like pack.”`,
        },
        {
          label: "A den is only somewhere you choose to return",
          reply: `*She frowns, thinking about it properly, the way she reads a difficult trail.* “Choose.” *You tell her that she can keep the bag packed by the door all her life, and you will never once unpack it; a den she can leave at any hour and still comes back to is the only kind worth having.* *She is silent so long you think she has gone to sleep.* *Then:* “Keep the bag.” *Her voice is rough.* “And come back anyway. Every time. Because I want to.” *She lets out a long breath.* “Nobody ever said I could do both.”`,
        },
      ],
      close: `*The rain goes on half the night, and she listens to every drop of it from the crook of your arm.* *Before dawn she slips down from the loft without waking you, and when you find her she is crouched on the mossy rock above the stream, wet to the knees, watching the mother wolf trot home along the bank with a hare in her jaws.* “Came back,” *says Ying Xue.* “Course she did.”`,
    },
    summer: {
      title: "A Star for Lu",
      pages: [
        `*It is the hottest night of the summer and Ying Xue has found the coldest water on the mountain.* *It lies in a hollow under the north crag, fed straight from the last snowfield, and mist sits on it even now, at midnight, in the heat.* *She rises from it as you come down the path: a bandeau and high-cut briefs of silver lace clinging wet to her, a cord of wolf teeth at her throat, white hair streaming water down her back.* *She does not shiver. She looks happier than you have seen her in weeks.* “Cold,” *she says, with deep satisfaction.* “Proper cold. First time since spring.” *She sniffs the night air and grimaces.* “Too much green. Too many flowers. Summer smells like a perfume shop. Get in. You’ll stop sweating.”`,
        `*You get in. It is like being struck. She laughs at your face, the low rough laugh she uses about twice a season.* *Afterwards she sits on the bank wringing out her hair.* “North summer’s worse. Sun barely goes down. Weeks of it, the sky never dark.” *She squints upward, at the stars beginning over the crag.* “Rangers hate it. Can’t see the stars, can’t steer by them. You get lost in daylight. Stupid way to die.” *She coils her wet hair and lets it drop.* “End of summer, the dark comes back. First night it does, all the rangers climb the nearest hill and look up and count.” *A sniff.* “Lu taught me the stars like that. Every one he knew. Him on his back on a rock, pointing.”`,
        `*Later the roof of her lodge is still warm from the day, the stones holding the sun like a hearth.* *She lies on her back on it in a black lace halter tied at the nape, her back bare against the warm stone, and short black lace drawers, one knee raised, hands behind her head.* *Here, further south than the tundra, the sky is thick with stars.* “There.” *She points without lifting her head.* “Ranger’s Eye. First one back after the white nights. That one, the red one, is the Old Bear.” *Her finger moves.* “Rangers name stars for the ones the snow takes. That cluster’s a whole band, lost in an avalanche before my grandmother.” *Her hand stops.* “That one. Small. Steady. Blue.” *She doesn’t say whose. You know.*`,
        `*She lets her hand fall onto the warm stone between you.* “Rangers die, Big Cat. That’s what we do. Ice, beast, a bad crossing. Heaven.” *She says it the way she says snow.* “Don’t mind. Never minded. It’s a good way to go, out there, doing the work.” *She rolls her head to look at you.* “But I want someone to look up. That’s all. Lu’s got me. Every summer, end of the white nights, I find him. He’s not lost while somebody finds him.” *The amber eyes are very steady.* “I’ve been thinking which one would be mine. Haven’t picked. Seemed like something somebody else should pick.” *She looks back up at the stars.*`,
      ],
      ask: "“If I go first. Which star do I get?”",
      answers: [
        {
          label: "None. You’re not going first",
          reply: `*She snorts.* “Not your call.” *But she doesn’t argue it. You tell her plainly that you will not be picking a star, not this summer and not any summer, because she is not going anywhere you cannot follow, and you have walked out of worse places than tombs.* *She is silent. Then she rolls onto her side on the warm stone and presses her forehead against your shoulder, hard, the way a wolf presses into a packmate.* “Arrogant,” *she mutters into your arm.* “Big Cat thinks he can argue with the snow.” *A pause.* “Keep thinking it.”`,
        },
        {
          label: "The brightest hunter’s star, and I’d avenge you",
          reply: `*Her eyes glint.* “The brightest.” *You point it out: the hard white star low over the east ridge that every ranger knows as the Wolf’s Tooth. Hers. And you tell her that if anything ever puts her up there, ice or beast or Heaven itself, you will track it to its den and bring her its heart.* *Her grin is small and fierce and delighted.* “That’s my line.” *She props herself on one elbow, the halter strings sliding, and kisses you hard on the mouth.* “Good. Then I’ll go up easy. Knowing.” *She lies back.* “But I’m not going up. Just so you know. I like it down here.”`,
        },
        {
          label: "Name one for her now, alive",
          reply: `*She frowns.* “Rangers don’t name stars for living ones. Bad luck.” *You tell her that the two of you have never been on good terms with luck anyway, and point to a small fierce amber star almost at the zenith that you have been watching all night because it is the colour of her eyes.* *She looks at it a long time.* “Amber.” *Her voice is odd.* “Every summer, end of the white nights, I find Lu. And then I find that one. And you find it too. Wherever you are.” *She nods, once, sealing it.* “Then nobody gets lost. Not him. Not me.”`,
        },
      ],
      close: `*The roof stays warm until the small hours, and she stays on it, counting stars aloud for you the way Lu once counted them for her: every one she knows, and the stories, and some she makes up when she runs out.* *She falls asleep mid-name.* *At dawn the stars go out one by one, and the last one left in the paling sky, low and amber, is hers.*`,
    },
    autumn: {
      title: "Under the Floor",
      pages: [
        `*Dusk, and the larches on the slope below her lodge have gone red-gold overnight.* *Ying Xue sits on her doorstep with a deer hung from the beam above and two more brace of hares along the wall, and she is working the hide with a short knife.* *She wears an amber suede jerkin, unlaced to the waist over a russet lace balconette, and a short wrap skirt trimmed with fur, and there is blood to her wrists.* “Rut’s on,” *she says, without looking up.* “Stags walk straight at you. Easy pickings.” *She sniffs the wind coming down off the peaks.* “Cold’s early. Deep winter, I’d say. Two months.” *She tests the knife with her thumb.* “I’ve been laying in. Fat, meat, hides. More than I need.” *A pause.* “Always more than I need.”`,
        `*She sets the knife down and looks at the red larches.* “Queen found me end of autumn. Tomb mouth. Third winter coming on.” *Flat, like a tally.* “I weighed about what that buck’s haunch weighs. Hadn’t caught anything in nine days. Ate my belt in the end.” *She almost smiles.* “Bad belt. Too much dye.” *The wind lifts her white hair off her shoulders.* “She carried me down herself. Fed me broth off a spoon for a week. Queen of Frostveil, holding a spoon.” *She wipes her hands on the grass.* “Since then, every autumn, I hunt like the snow’s coming tomorrow and never going away. Can’t stop. Tried. My hands do it.”`,
        `*Later, washed, she kneels by the brazier inside.* *She has changed into a robe of sheer black gauze that slips off both her shoulders and that she does not bother to put back, and under it a corset and briefs of smoke-grey lace and a fine silver chain round her waist that catches the coal light.* *The door is open. The harvest moon fills it.* “Hua Qian says chains are for wearing, not strangling. I disagree.” *She shrugs a bare shoulder.* “Wearing it anyway.” *Then she gets up, goes to the corner by her bed, kneels again, and works her knife under a floorboard.* *It lifts. Beneath it, packed in oiled hide: dried meat, a crock of rendered fat, flint, a rolled fur, three knives.* *She sits back on her heels and looks at it, and then at you.*`,
        `“Nobody knows about this.” *Her voice is very quiet.* “Not the Queen. Not Qin Shuang. Not Lu, when he was alive, because I didn’t need it then.” *She touches the edge of the hide wrapping.* “I could go out that door with this and live a winter. Anywhere. On my own.” *The moon is on her shoulders.* “Every autumn I fill it. Every spring I eat it so it doesn’t rot. Then I fill it again.” *She sniffs.* “It’s not about you. It’s not that I’m planning to go. It’s my hands. They remember the belt.” *She looks up, and her amber eyes are not dry and not wet, just very clear.* “But you’re my pack now. And a ranger’s supposed to tell her pack where the cache is.”`,
      ],
      ask: "“So. Tell me I can stop. Or tell me to keep it. I’ll listen. This once.”",
      answers: [
        {
          label: "Keep it, and add my share to it",
          reply: `*She stares at you.* *You kneel beside her and unknot the purse at your own belt, and lay a few spirit stones and a ring of yours in the hide beside her knives.* *She looks at the stones. At the ring. At you.* “…That’s not how a cache works.” *Her voice has gone rough.* “You don’t put anything in a cache you can’t eat or kill with.” *But she doesn’t take them out. She lays the floorboard back, slowly, and presses it down with both hands.* “Two people’s cache now,” *she says.* “If I go out that door with it, I have to take you. Rules.”`,
        },
        {
          label: "Open it tonight and feast with me",
          reply: `*Her head comes up sharply.* “Eat it?” *You tell her that if her hands remember the belt, they should remember this too: one autumn night with the moon in the door, when she opened the cache with nothing chasing her and shared it because she wanted to.* *She stares into the hole a long moment.* *Then she laughs, low and wild, and hauls out the crock of fat and the dried meat.* “Heaven’s teeth. Fine.” *She tosses a strip to you and bites into another.* “Tomorrow I fill it again. Tonight I’m rich.” *She grins with her mouth full.* “Best meal in seven years.”`,
        },
        {
          label: "Keep it: I’ll never ask you to be unready",
          reply: `*She watches you with the steady amber stare of something at the edge of the firelight.* *You tell her that a ranger who stops being ready is a dead ranger, and that you did not fall for a woman who eats her belt; you fell for one who walked out of a tomb on her own feet. Keep the cache. Fill it every autumn. Show it to no one but you.* *Something in her shoulders drops, a weight set down.* “You’re not going to fix me.” *It is not a complaint.* *She lays the board back, presses it down, and sits on it, as if to keep it company.* “Good. I don’t want fixing. I want… that. What you said.” *A sniff.* “Wind’s turned.”`,
        },
      ],
      close: `*The moon goes over, and the brazier settles, and she does not put the gauze back on her shoulders and you do not ask her to.* *Before dawn you wake to the soft scrape of the floorboard.* *She is crouched by the cache in the grey light, not packing, only checking it, the way she checks a sleeping packmate.* *Then she comes back to bed and sleeps till the sun is up, which she never does.*`,
    },
  },
};
