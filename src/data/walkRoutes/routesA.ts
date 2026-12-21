// The Walk's journeys, roads 0-6: from Cloudpeak to the Bamboo Hollows, the Misty Thickets, Ironback Ravine,
// the Blood-Lotus Marshes, the Cold-Iron Caverns, the Frostveil Steppe and the Ashen Blade Wastes.
// Canon: docs/STORY_BIBLE.md, the regions in src/data/martial/zonesA.ts and the gatherer's notes.
import type { RouteLore } from "./types";

export const ROUTES: RouteLore[] = [
  // ─────────────────────────────────────────────────────────────── 0 · The Bamboo Hollows
  {
    zoneId: "bamboo_hollows",
    road: "The Stair of Green Shadow",
    departure:
      "You leave by the old south stair, where Cloudpeak’s burned terraces step down into green. Below lies a sea of bamboo so wide that the wind crosses it in long silver waves, and fog sits in its hollows like milk in a bowl. Woodcutters from the border villages say the road is short going down and long coming back, because the bamboo likes company.",
    waypoints: [
      {
        name: "The Broken Archway",
        text: "A stone archway stands alone where the stair meets the first bamboo, its crossbeam split and its name-board long gone. Ruin-scavengers from the Qingyun Border Market tie red rags to its pillars for luck before they climb, and untie them, shamefaced, if they come back empty-handed. Village grandmothers say the arch once named every disciple who passed beneath it. Lay a palm on the cold stone and you can feel where the characters were chiselled out, one by one, very carefully.",
      },
      {
        name: "The Blank Shrine",
        text: "A bamboo-roofed shrine no bigger than a wardrobe, kept by the woodcutters of Lower Qing village. Its tablet is blank. Every season they leave a bowl of rice and a fresh-cut stalk before it, and nobody can say for whom; their great-grandparents did it, so they do. The mist foxes eat the rice. The bears ignore the stalk. “The blank tablet keeps the hollows honest,” the old saying goes, and no woodcutter has ever cut within sight of it.",
      },
    ],
    arrival: {
      name: "The Milk-Bowl Hollows",
      text: "The stair ends and the bamboo closes over your head like water. Down here the light turns green and slow, and fog pools in the hollows so thick you could wade it. Stalks older than any living sect creak against each other, and somewhere a wisp whistles through a hollow cane in a rhythm that sounds almost like breathing. Fox tracks cross the mud in threes. Silver pheasants burst from the undergrowth; an ink-pawed bear pauses in its feast of shoots to watch you pass, unimpressed. Between the roots, broken roof tiles glint from the terraces above. Then the fog thickens on three sides at once, and you count three grey foxes waiting in it. Two of them, the hunters say, are not really there.",
    },
    steles: [
      {
        title: "The Novice’s Stone",
        inscription: "“First the breath, then the blade. / Fall in the hollows, / rise on the mountain.”",
        note: "A practice marker from the days when Cloudpeak trained its young in these hollows, worn smooth by ten thousand years of rain. Hunters guess that novices recited it before their first hunt. The lettering is plain and patient, a teacher’s hand, and someone has lately scraped the moss from it.",
      },
      {
        title: "The Woodcutter’s Lament",
        inscription: "“Forty springs I cut the green, / and forty springs it grew. / My son walked into the fog one morning, / and the fog grew nothing back.”",
        note: "Carved some three hundred years ago by a woodcutter of Lower Qing, after his son followed a mist fox’s illusion and never came home. He set the stone where the boy’s axe was found. Villagers still lay a sprig of fox-ear clover on it, so the foxes will know whom to bring back.",
      },
    ],
    fitLine:
      "{mate} raps a stalk with a knuckle and listens to it ring. “Hollow, and a wisp inside. Leave that one. We cut on the way home, never on the way in, and always where the foxes can see us do it.”",
  },

  // ─────────────────────────────────────────────────────────────── 1 · The Misty Thickets
  {
    zoneId: "misty_thickets",
    road: "The Old Azure Mist Road",
    departure:
      "Past the bamboo sea the land tips down into a valley of thorn and cedar, drowned to the treetops in fog. This was once the high road to Azure Mist Spirit Valley, now a rumour of flagstones under moss. Pedlars at the valley mouth give you three pieces of advice: keep to the stones, pay the Green Scarves what they ask, and never answer a voice you cannot see.",
    waypoints: [
      {
        name: "The Toll Gate",
        text: "A timber gate across the road with no wall on either side, so any traveller could simply walk round it. Nobody does. The Brotherhood of the Green Scarf collects its ‘road tolls’ here on market days, and a carved board lists the prices: three coppers a mortal, one spirit stone a cultivator, double for anyone in Azure Peak white. Today the gatehouse is empty, a pot still warm on the coals. Somewhere in the fog, someone is deciding whether you are worth the trouble.",
      },
      {
        name: "The Last Waystation",
        text: "A roadside altar under a cedar, with two plinths where stone guardian lions once sat. One lion is still there, broken in half. The other is not, and the drag-marks in the moss say it did not leave by being carried. Travellers used to leave jade antler and spirit quartz on the altar for a safe road; the offerings now lie scattered in a wide ring, untouched. “Bow to the empty plinth, not the broken one,” valley folk say, and they will not tell you why.",
      },
    ],
    arrival: {
      name: "The Thousand Fogs",
      text: "On the valley floor the fog does not lift; it simply grows rooms. Cedars stand in it like the pillars of a hall without walls, their crowns lost in grey, and every bough drips. Violet bellflowers nod in the shade. Shed jade antlers lie in long lines on the moss, every one of them pointing the same way, and dew sprites giggle as they drag the smaller ones off. Somewhere ahead, something large moves between the trees with the slow grace of a crowned thing; antler knocks against cedar, and the whole thicket goes quiet to listen. A kite cries above the fog. Then a twig snaps close behind you, and when you turn there is only a green scarf caught on a thorn, still swaying.",
    },
    steles: [
      {
        title: "The Lost Children’s Stone",
        inscription: "“Little feet, the fog is kind. / Follow the giggling, / and it will lead you home.”",
        note: "Set up a century ago, when a saintess of Azure Mist bound the valley’s dew sprites to lead lost children out of the fog. The carving is a mother’s work, not a mason’s. Valley mothers still bring their little ones to touch it before their first walk to market.",
      },
      {
        title: "The Sword-Washer’s Stone",
        inscription: "“I washed my sword in every stream. / The stain was never on the steel. / Heaven chose, and I only lost.”",
        note: "Scratched with a sword-tip rather than a chisel by an Azure Peak outer disciple, expelled after losing a duel everyone expected him to win. He still haunts these thickets. Travellers who read the stone aloud within his hearing tend to find their purses lighter and their road a great deal longer.",
      },
    ],
    fitLine:
      "{mate} crouches by a stream bank and crushes a mint leaf under your nose. “Smell that? Clean fog. When it starts to smell of iron, we turn back. Bellflower grows where the fog is deepest, and so does everything else.”",
  },

  // ─────────────────────────────────────────────────────────────── 2 · Ironback Ravine
  {
    zoneId: "ironback_ravine",
    road: "The Iron Carters’ Track",
    departure:
      "The road to the ravine was cut for ore carts, and the stone still remembers them: two deep grooves run ahead of you over the hills, polished by wheels nobody has pushed in ten thousand years. The land grows bare and rust-coloured. Carters at the last inn call the ravine honest country, because everything in it will hurt you and none of it pretends otherwise.",
    waypoints: [
      {
        name: "The Last Ore Station",
        text: "A stone platform beside the cart grooves, roofed once, now open to the sky. A bronze ox stands beside it, green with age and perfectly still, as if waiting for a cart. Carters swear it stood a hundred paces further down the track last year. Children from the hill farms dare each other to touch its nose and run. A tally board still hangs from one post, and the last line carved on it stops in the middle of a word.",
      },
      {
        name: "The Swifts’ Crag",
        text: "Where the hills split open into the ravine’s mouth, a single crag stands apart, and at dusk the razorwing swifts circle it by the thousand, always the same way round, though not one of them nests there. The noise is like rain on iron. Hill folk read the flock as a clock and a warning: “When the swifts fall silent, the boar is coming.” A bronze plaque gleams at the summit, polished bright by wingtips, too high for anyone to have read it in a very long time.",
      },
    ],
    arrival: {
      name: "The Wound in the Hills",
      text: "The ravine opens beneath you like a sword-cut: walls too straight for water to have made, red with rust and black with cold-iron seams that glitter where the light strikes. Gravel crunches like broken pottery. Skinks bask in rows on the warm ledges and do not move as you pass; one of them is a stone, and one of the stones is a skink. Pale lichen sways in the updraught. On the ravine floor a rogue disciple is beating his own forearms with an iron rod, grunting with every blow, and he does not stop to look at you. Then the gravel at your feet begins to tremble, and the swifts overhead fall suddenly, completely silent.",
    },
    steles: [
      {
        title: "The Miners’ Roll",
        inscription: "“Forty went down with lamps. / The mountain closed its mouth. / Dig gently here; / they are still at work.”",
        note: "Cut into the wall above the oldest collapsed tunnel by hill farmers whose grandfathers found the entrance sealed. Nobody now knows the forty names, only the number. Ironback hunters leave a jar of rice wine beneath it on their way in and swear the jar is always empty by morning.",
      },
      {
        title: "The Iron-Body Stone",
        inscription: "“Iron in the skin, / iron in the bone; / beware the man / with iron in the heart.”",
        note: "A rogue of the Broken-Sabre band carved it in his last winter, his body-tempering half finished and his joints aching like rusted hinges. His brothers say he was the gentlest of them. They buried him beneath it, and it is the one stone in the ravine they never strike with their rods.",
      },
    ],
    fitLine:
      "{mate} lays a palm flat on the ravine wall and holds it there. “Cold iron sings if you let it. This seam is quiet, so it’s sound. The day the rock hums under your hand, run, and leave the pick.”",
  },

  // ─────────────────────────────────────────────────────────────── 3 · The Blood-Lotus Marshes
  {
    zoneId: "lotus_marshes",
    road: "The Red-Water Causeway",
    departure:
      "The way to the Gorge runs downhill and grows warmer with every li, until the air smells of honey and of something under the honey. By the second day steam rises from the ditches and the rice paddies give way to reed. Pearl-divers on the road share their salt and one piece of advice: walk by day, and if a lantern beckons at dusk, wave politely and keep walking.",
    waypoints: [
      {
        name: "The Ferryman’s Bell",
        text: "Where the road meets open water there is a ferry landing with no ferry: only a pole, a cracked bell on a post, and a rope that runs out into the red shallows and disappears. Locals never ring it. The marsh ferrymen once carried pilgrims to the Gorge’s hot springs, until the night every one of them vanished at once. Since then, they say, the bell rings itself at dusk, and something in a straw cape comes poling out of the steam to collect its fare.",
      },
      {
        name: "The Salt Shrine",
        text: "A raised island of packed earth, ringed with sacks of salt gone hard as stone, where marsh guides sleep when the water rises. In its middle stands a tiny shrine to the Lady of the Springs, who is a goddess, a ghost or a bathhouse keeper, depending on who tells it. Offerings here are always salt, never coin. “Leeches fear salt, ghosts fear lamps, and nobody fears the Lady until it is too late,” the guides say, and laugh, and glance toward the Gorge.",
      },
    ],
    arrival: {
      name: "The Blood-Lotus Shallows",
      text: "The marsh opens wide and red. Blood-lotus grows in carpets to the edge of sight, its petals thick as tongues, and the warm water between the stems runs the colour of weak tea and old wine. Steam drifts in low banks. Toads the size of dogs squat in the hot shallows and vent their throats with a hiss like kettles. Crimson herons stand on one leg, perfectly still; three-eyed crows quarrel in the dead trees, and every third eye among them turns to follow you. Somewhere a mussel shell clicks shut. The sun sinks behind the steam, and one by one, out over the deepest water, small paper lanterns begin to glow.",
    },
    steles: [
      {
        title: "The Diver’s Stone",
        inscription: "“One pearl in a hundred shells. / One breath in a hundred dives. / I counted wrong.”",
        note: "Carved some eighty years ago by a pearl-diver’s widow, on a slab of red marsh-stone she poled out from the Gorge herself. Her husband dived the mussel beds for thirty years. Divers still touch the stone before they go under, and never on their way back up.",
      },
      {
        title: "The Heron-Ring Stone",
        inscription: "“Keep the stones clean. / Keep the water warm. / What sleeps below / is hungrier than you.”",
        note: "Found half sunk on the herons’ island, among nine carved posts older than the Gorge itself. No one knows who cut it, or when; the script is so old that Gorge scholars argue over every stroke. The herons keep its face free of moss, which is more than anyone ever asked of them.",
      },
    ],
    fitLine:
      "{mate} watches the line drift between the lotus stems and speaks without looking up. “Snakeheads strike at anything that moves, so don’t move. And if the float goes down by itself at dusk, cut the line. Some things down there fish back.”",
  },

  // ─────────────────────────────────────────────────────────────── 4 · The Cold-Iron Caverns
  {
    zoneId: "coldiron_caverns",
    road: "The Quarrymen’s Descent",
    departure:
      "The road climbs before it falls: up through the passes on the trade road to the Jade Metropolis, then off the paving at a cairn of quartz and down a goat path into the mountain’s shadow. The air cools with every step. Mule-drivers call the caverns ‘the cellar’ and spit when they say it; what comes up out of the cellar is never quite legal and never quite warm.",
    waypoints: [
      {
        name: "The Smugglers’ Teahouse",
        text: "A crooked teahouse wedged into the cliff where the goat path leaves the trade road, selling bitter tea, rope and lamp oil, and no questions. Its walls are papered with harbour notices offering rewards for Black-Lamp smugglers, each one neatly annotated with the week’s price of heartstones. The owner is a one-eyed woman with a shuttered lamp on the counter. Ask her the way down and she charges you twice for the tea, then says: “Walk slowly, carry a light, take nothing that is kept.”",
      },
      {
        name: "The Sentry Door",
        text: "The first gallery opens behind a doorway three men high, its frame cut from a single block of frozen stone. Beside it stands a golem of cold iron and quartz, rimed with frost, its fists resting on the ground. Black-Lamp crews skirt it by a side tunnel they have widened with fire talismans, and the soot says the tunnel is well used. Script runs across the golem’s shoulders in a hand no Alliance scholar can read. Pass too close and its heartstone begins, very softly, to hum.",
      },
    ],
    arrival: {
      name: "The Frozen Quarries",
      text: "The galleries go down in great square steps, cut by tools that left no chisel marks, and the cold rises to meet you like a held breath. Cold-iron veins glitter in the walls. Blue glowcaps light a long gallery as faintly as moonlight in a closed room; far below, water drips into a black lake, each drop answered by an echo a little too late. Lantern-eyed bats hang from the frost in their thousands. A dead miner in a leather apron swings his pick against the stone, steady as a water clock, and does not turn his head. Deep in the dark, something long and pale shifts in the water, and the whole lake sighs.",
    },
    steles: [
      {
        title: "The Bronze-Pick Stone",
        inscription: "“Feed the long ones, / and they will keep the rats away. / Forget them, / and they will remember you.”",
        note: "A quarry guild rule-stone, carved in a plain old hand beside the miners’ shrine at the first gallery. Old Metropolis miners still pin a little bronze pick to their collars before going down, though few remember why. The spear centipedes on the ceiling seem to remember well enough.",
      },
      {
        title: "The Lamp-Bearer’s Stone",
        inscription: "“Twenty years I carried light / into the mountain. / Let the dark keep it now; / I am tired.”",
        note: "Scratched with a pick-point by an old Black-Lamp smuggler, the last of a crew lost in the deep halls. He walked out alone, carved this, set his shuttered lamp at its foot and walked back in. The lamp is still there, and no smuggler will touch it.",
      },
    ],
    fitLine:
      "{mate} taps the gallery wall with a pick and listens. “Galena. Hear how it rings flat? Good stone. Keep your lamp low and your voice lower. Down here the walls listen, and some of them were built to answer.”",
  },

  // ─────────────────────────────────────────────────────────────── 5 · The Frostveil Steppe
  {
    zoneId: "frostveil_steppe",
    road: "The Broken-Star Road",
    departure:
      "North of the passes the road climbs out of the pines and simply stops being a road: past the last watchtower it is only a line of cairns leaning into the wind across a white plain. The sky up here is cracked, faint seams of starlight showing even at noon. Fur-traders say the steppe kills the hasty and the slow alike, and spares those who walk like yaks.",
    waypoints: [
      {
        name: "The Deserters’ Watchtower",
        text: "A Frostveil watchtower at the mouth of the pass, its signal-fire long dead and its gate standing open. The Snow Queen’s rangers abandoned it during her purge of the uncles, and deserters have used it since, by turns, never staying long. Their marks cover the inner walls: names, tallies of days, a wolf drawn over and over by a hand that grew steadier. Someone has left tallow and a coil of rope by the door for the next one. On the steppe, that counts as law.",
      },
      {
        name: "The Black-Stone Line",
        text: "A line of black standing stones runs across the steppe, knee-high, sunk to their shoulders in snow, wandering for li in no direction a surveyor would choose. Frost wolves will not cross it. Herders camp on its southern side in bad winters and sleep soundly while the packs howl on the other. Nobody remembers who raised it. The stones are cut, not natural, and one still bears a scrap of border-script so old that the frost has nearly finished reading it.",
      },
    ],
    arrival: {
      name: "The White Steppe",
      text: "The plain opens to every horizon at once: white grass bowing under the wind, snow drifting in long smoking ribbons, and here and there a fallen star-fragment half buried in a drift, faintly glowing, warm enough to melt a ring around itself. Yak herds cross the distance in slow black lines. Ptarmigan burst from the snow at your feet and spiral up and away. Under the cracked sky the cold is a presence, patient and attentive, pressing at your meridians to learn what you are made of. Then, far off, a single long howl rises, and from every direction at once, the snow answers it.",
    },
    steles: [
      {
        title: "The Ranger’s Stone",
        inscription: "“I served the Queen. / My brother served her uncles. / The snow took us both / on the same night.”",
        note: "Carved by a Frostveil ranger in the winter after the purge, on the boulder where she found her brother frozen among the uncles’ column. She sat beside him for three days before she could lift a chisel. Wraiths, the herders say, never drift close to this stone.",
      },
      {
        title: "The Star-Watcher’s Stone",
        inscription: "“The stars did not fall. / They were laid down / to hold something shut. / Walk on.”",
        note: "Left by a wandering astrologer who spent forty winters charting the star-fragments of the steppe and went back south a silent man. He burned every chart he had drawn. He carved only this, beside the largest fragment of all, where the oldest aurochs herd still walks its circle.",
      },
    ],
    fitLine:
      "{mate} kneels by a line of tracks and spreads a hand beside them. “Greatfang. It’s been walking behind us since noon and letting us see it. That’s manners, up here. Walk with the yaks and it will stay polite.”",
  },

  // ─────────────────────────────────────────────────────────────── 6 · The Ashen Blade Wastes
  {
    zoneId: "ashen_wastes",
    road: "The Road of Grey Banners",
    departure:
      "The road to the Wastes was built by armies and has never been mended by anyone else. Fields give way to scrub, scrub to grey dust, and then the first ash begins to fall, soft as snow and warm on the tongue. Carters bound for the War-Queen’s camps say the Wastes have only two seasons, ‘before the battle’ and ‘after it’, and it is always one or the other.",
    waypoints: [
      {
        name: "The Cairn of Banners",
        text: "A great cairn of helmets stands where the road crosses the first burial mound, twelve broken standards thrust into its crown, one for each mercenary banner the War-Queen conquered. The victors raised it as a boast. The vanquished come at night and tie scraps of their old colours to the poles, so the cairn is never quite grey. Broken-banner mercenaries spit as they pass it. Then, more often than not, they stop, straighten their backs, and salute.",
      },
      {
        name: "The Rusted Spear-Field",
        text: "A field where a whole spear-line went down together, the shafts long rotted and the heads left standing in rows, rust-red, like a crop waiting for harvest. Ember thistles grow between them, their heads glowing faintly even at noon. Herbalists from the camps pick them with tongs and say the thistle grows only from a sword-wound in the earth. Blade spirits sometimes rise here to test each other with thin bright rings of steel, and fall silent as soon as anyone with a sword comes near.",
      },
    ],
    arrival: {
      name: "The Grey Plain",
      text: "Under one grey sky the plain runs to the end of sight, every hill a burial mound and every mound bristling with half-buried blades. Ash falls without wind. Long black scars of obsidian mark where the sword-fire burned hottest, and the dust between them whispers as you walk: steel under the surface, turning in its sleep. Vultures wheel in slow rings, as if counting, and never land. Along the far horizon the War-Queen’s banners move like a red line drawn across the world. At dusk the mounds begin, very gently, to stir, and every grey figure that climbs out of them turns its face toward the north.",
    },
    steles: [
      {
        title: "The Farmers’ Stone",
        inscription: "“Here was the village of Shanggu. / Here the wheat. / Here the well. / Here the war.”",
        note: "The oldest stone on the road, raised by the survivors of the first war to cross these plains, when the Wastes were still farmland. They marked where everything had been so their grandchildren could find it. The ash has long since buried the village, the wheat and the well. The stone still stands.",
      },
      {
        title: "The Quartermaster’s Stone",
        inscription: "“Count the spears at dawn. / Count them again at dusk. / The difference / is the price of the hill.”",
        note: "Cut by the quartermaster of one of the twelve mercenary banners, on the hill his banner held for nine days before the War-Queen broke it. He was the only man in his company who could write. Her soldiers found the stone afterwards and, for reasons none of them would explain, left it standing.",
      },
    ],
    fitLine:
      "{mate} plucks an ember thistle with a twist of cloth and blows on it until it glows. “Grows only from a wound in the ground. Pick the bright ones; they’ve had longest to heal. And step where I step. The dead here are proud.”",
  },
];
