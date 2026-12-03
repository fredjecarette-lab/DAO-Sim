// Treasure trails: the riddles and the treasures (game/trails.ts).
// Riddles speak in the voice of the old wandering immortal who hid the caskets: playful, oblique, solvable.
// {n} in a skill riddle is the mastery asked; in an item riddle, how many to bring.
import type { TrailRiddles, TrailTreasure } from "./types";

export const TRAIL_RIDDLES: TrailRiddles = {
  hunt: {
    bamboo_hollows:
      "Where fog pools like milk in a green bowl and a vixen sheds fangs the way trees shed leaves, take your first blood again. The foxes keep my next word in their fur.",
    misty_thickets:
      "Down the old road where the fog never lifts, a king wears a forest of green crystal on his brow. Hunt among his thorns until his herd gives up my secret.",
    ironback_ravine:
      "In one wound of the hills the mountain grows armour. Go where boars plough the gravel with iron on their backs, and bruise yourself on them for my sake.",
    lotus_marshes:
      "Where the water runs warm and red and three-eyed crows keep watch from the reeds, beware the lanterns at dusk. Hunt there; the drowned are holding my next word.",
    coldiron_caverns:
      "Deep in quarries nobody closed, a frost-rimed sentry still keeps orders nobody remembers. Hunt the halls it guards, and listen for my note inside a heartstone.",
    frostveil_steppe:
      "Under a broken sky the stars lie half-buried in snow, and a white mother howls every pack to her side. Run with them, hunter, until her winter yields.",
    ashen_wastes:
      "Where ash falls instead of snow and every hill is a grave, the dead still keep their ranks. Cross blades with the marshal’s army; my word lies somewhere in the dust.",
    wyrm_trench:
      "South of the grey plain the earth splits like a furnace door, and something at the bottom breathes slow as a bellows. Climb down and hunt the burning things.",
    abyss_underways:
      "Beneath a velvet throne a second city hangs upside down, strung with black silk. Every thread ends in one old spinner’s fingers; pluck a few and see who comes.",
    roc_peaks:
      "On a crown of black crags every summit is a lightning rod and great birds nest in the thunder. Climb, hunt, and try not to be struck on purpose.",
    cloud_sea:
      "Below the floating hall an ocean without water rolls to every horizon, and a whale carries a mountain range on its back. Hunt the hounds that bay along its shore.",
    starfall_ruins:
      "On broken rings of pale crystal a brass machine a mile wide still turns its captive stars. Hunt the servants it left without orders; one of them is still reading my note.",
    relic_ruins:
      "Nine floors drift apart on floating rubble, the bells still toll for the long dead, and three crowns share one body. Hunt the echoes that walk its stairs.",
    unwritten_edge:
      "Go to the last page, where the ink is still wet and the mountains are only half finished. Hunt the wardens in red lacquer before their brushes strike you through.",
  },

  gather: {
    bamboo_hollows:
      "Below the burned terraces the purple-striped stalks sing when the wind is right. Fill a basket there, from the shallow cliff seam to the cold brook, and the mist will answer.",
    misty_thickets:
      "Camphor cuts through a fog that never lifts, and an old pond wears lotus leaves like a green coat. Pick, cut and cast along that valley road until your hands smell of mint.",
    ironback_ravine:
      "Pines weep amber down a rust-red wound in the hills, and roots hide on narrow ledges from greedy hands. Gather where the black wall tugs at your pick.",
    lotus_marshes:
      "Peach trees scarred by tribulation stand in water warm as blood. Gather among the red mangroves and the rattling seedpods; one flower there drank a whole river, and rewards the patient.",
    coldiron_caverns:
      "Underground, mushrooms light the walls blue, earth-fire runs close to red stone, and a black lake lies still as glass. Bring back whatever grows and swims in that dark.",
    frostveil_steppe:
      "Opals sleep inside frozen waterfalls, koi hurl themselves at a cascade, and a sacred flower blooms where few dare climb. Gather on that white grass, and keep all ten fingers.",
    ashen_wastes:
      "Red vines grow fat on old blood, and a sea reflects a sky nobody has seen. Gather on that grey field, and dig slowly near the buried armoury; the dead are proud.",
    wyrm_trench:
      "On the rim of a glowing fissure, umbrella trees weep red resin and a hidden grove bears the Dao itself as fruit. Gather there, if your sleeves can bear the heat.",
    abyss_underways:
      "Cypresses grow downward toward a sky that is not there, and silver creeps like frost across the dark. Gather beneath the silk, where small lights rise to meet your line.",
    roc_peaks:
      "Pines lean into the gale with lightning in their rings, and moss grows only where the sky has struck twice. Gather on those black crags between one storm and the next.",
    cloud_sea:
      "Timber that weighs less than its shadow, reefs adrift on nothing, ferns that drink the dew of heaven. Gather on the white billows, and mind the drop.",
    starfall_ruins:
      "Osmanthus planted to scent the moon, grass that wears seven stars, a ford where carp swim in constellations. Gather among the broken astrolabes, and do not breathe wrong.",
    relic_ruins:
      "A sun-tree warm at midnight, an immortal’s garden kept by nothing but time, a dark pool where little fish dream of covering the sky. Gather among the fallen bells.",
    unwritten_edge:
      "Flowers with no colour yet, stone waiting for a word, koi swimming out of half-written pages. Gather where the world stops, and decide something there for me.",
  },

  skill: {
    blade:
      "Only a hand that has drawn steel through {n} hard winters may cut this knot. Show me your edge, and do not flinch when it sings.",
    flyingsword:
      "A sword that flies for you must first trust you. Prove {n} seasons of that trust, and let your blade fetch my next word down from the clouds.",
    spellcraft:
      "Fire from an empty palm, frost from a quiet breath. Show me {n} years of such small wonders and this seal will melt open on its own.",
    might:
      "Lift what I never could: the weight of {n} years at the training post. Strong arms may read the next line; weak ones only crease the slip.",
    ironbody:
      "Let the world strike you and stay standing. Only a body hardened {n} times over, iron under the skin, may carry this slip any further.",
    vitality:
      "Blood that will not spill, breath that will not fail. Prove the deep spring of your life runs {n} fathoms down, and I shall tell you more.",
    meditation:
      "Sit. No, longer. When your stillness has sunk {n} breaths deeper than a mountain’s, my next riddle will drift into your quiet like a falling leaf.",
    tempering:
      "Bones washed in cold iron baths, marrow scrubbed with fire. A body tempered through {n} such ordeals may read on; a soft one should soak a while longer.",
    rites:
      "Light incense at the ancestral shrine and bow until the old ones know your face. When you have kept {n} seasons of offerings, they will whisper my next word.",
    mining:
      "The mountain keeps its secrets in seams. Swing a pick through {n} years of stone and grit, and you will hear where it hid my next word.",
    logging:
      "Every tree I ever loved fell to someone patient. Show me an axe that has rung through {n} winters of timber, and the forest will step aside for you.",
    foraging:
      "The bitter leaf heals and the sweet one kills; an old forager knows which. Prove {n} seasons of knowing, and pick my next riddle out of the dew.",
    fishing:
      "A patient line catches spirits; a hasty one catches weed. Sit by the water through {n} seasons of small tugs, and my next word will bite.",
    hunting:
      "Not the sword but the snare: a loop of cord, a bent sapling, a quiet heart. Prove {n} seasons along the trapline and this slip will let you through.",
    farming:
      "Seeds forgive a late planting but never neglect. Show me fields tended through {n} harvests, and I will sow my next riddle in your furrow.",
    alchemy:
      "Only hands that have stirred the cauldron through {n} seasons may read on, and only if they still have their eyebrows. Light the fire; I will wait.",
    forging:
      "Hammer, quench, hammer again. When your forge has sung through {n} years of red iron, strike this slip once, gently, and it will open.",
    scribing:
      "Brush, ink and a breath held steady: a talisman is a word that obeys. Prove {n} years of steady strokes, and my seal will read itself to you.",
    cooking:
      "Even immortals come home hungry. Show me a stove kept warm through {n} seasons of good suppers, and I will trade my secret for a bowl.",
  },

  item: {
    copper_ore:
      "The first metal a young smith burns his fingers on, warm and soft from shallow seams. Bring me {n} lumps of it, and remember being clumsy.",
    dew_grass:
      "At dawn a wild grass wears pearls it cannot keep. Gather {n} blades before the sun drinks them, and lay them wet across this slip.",
    silver_minnow:
      "Little darting flashes in a cold brook, quicksilver with Qi. Catch {n} of them, and do not let them slip through your fingers the way they slipped through mine.",
    cold_iron:
      "An ore that stays cold in the furnace, beloved of every flying sword. Carry {n} pieces of it here, and wear gloves; it bites.",
    cloud_mushroom:
      "Where mist settles on bamboo, soft white caps push up like little clouds come down to rest. Bring me {n} of them, unbruised.",
    jade_carp:
      "Green-scaled and dignified, they have circled an old sect pond longer than most elders have lived. Net {n} of them and carry them gently.",
    spirit_crystal:
      "Clear as a held breath, pressed from the mountain’s own spirit by ten thousand years of weight. Bring me {n} of them, and do not spend them on the way.",
    spirit_ginseng:
      "A hundred-year root clinging to sheer cliffs, shaped a little like a man who refuses to fall. Climb for {n} of them, and do not fall either.",
    mist_eel:
      "It breathes mist instead of water and lives in a lake found only at dawn. Bring me {n} of these slippery things, if you can keep hold of them.",
    starsteel:
      "A star fell into a marsh and never stopped humming. Dig {n} pieces of that singing metal from its crater, and listen to it on the walk back.",
    frost_lotus:
      "A pale blue flower that blooms only under ice, in a marsh beneath a cold moon. Bring me {n} of them before they warm in your hands.",
    thunder_sturgeon:
      "A huge old fish that swims up lightning-struck rapids for the pleasure of it. Haul {n} of them out of the water, and mind your hair.",
    cinnabar_ore:
      "Blood-red stone from tunnels where the earth-fire runs close. Alchemists dream of it, and so do I. Bring me {n} pieces, still warm.",
    flame_lily:
      "On a sleeping volcano’s rim a lily opens petals of living fire. Pick {n} of them without singeing your sleeves, and blow on your fingers after.",
    frostfin:
      "From a bottomless lake under ice that never thaws comes a fish so cold it numbs the line. Catch {n} of them and bring them here, shivering.",
    heaven_jade:
      "Jade that slept for ages inside a dragon’s vein, under a weight that crushes the unready. Bring me {n} pieces, and stand up straight while you dig.",
    snow_lotus:
      "A sacred white flower grows above the cloud sea, where few dare climb. Bring {n} of them down from the peak, and tell me about the view.",
    dragon_koi:
      "One leap away from becoming dragons, they throw themselves at the falls all day long. Catch {n} of them before they finally make it.",
    void_essence:
      "Glittering dust swept from a crack that opens onto nothing. Bring me {n} pinches of it, and do not lean too far over the edge.",
    bloodvine:
      "A red vine fat on the blood of old wars, creeping over a field of rusted spears. Cut {n} lengths of it, and apologise to the dead as you go.",
    star_ray:
      "Its back mirrors a sky no one has charted, in a sea that mirrors it back. Catch {n} of them, and read me the stars written on their backs.",
    chaos_ore:
      "Grey-violet stone from before heaven and earth parted, far heavier than it looks. Bring me {n} lumps of it, and bend your knees when you lift.",
    dao_fruit:
      "Golden and hidden, it holds a sliver of the Great Way; most cultivators never taste one. Bring me {n}, and do not eat any on the road.",
    void_angler:
      "It hunts in the gaps between realms, where waves of nothing lap a shore of glass. Catch {n} of them before they decide to catch you.",
    nether_silver:
      "It grows like frost in the dark and never tarnishes, only deepens. Bring me {n} pieces up from beneath the silk, still gleaming.",
    dreamshade:
      "A violet leaf that shows each forager a different garden. Pick {n} of them in the dark, and tell me afterwards what yours showed you.",
    lanternfish:
      "Small and black with a light on its brow, it swims up to meet the hook out of sheer politeness. Bring me {n} of these little lamps.",
    storm_iron:
      "Iron from a crag the great birds strike every night; hammer it and it answers with a spark. Bring {n} pieces, and stay off the summit at dusk.",
    thunder_moss:
      "It grows only where lightning has struck twice, and it tingles on the tongue. Scrape {n} handfuls from below the nests, and do not taste them. Much.",
    storm_salmon:
      "It leaps the falls through lightning and comes down shining. Catch {n} of them in mid-flight, if your hands are quicker than the storm.",
    skystone:
      "Pale stone that floats on cloud, lighter than wood and harder than jade. Bring me {n} pieces, and tie them down before they drift away.",
    cloud_fern:
      "Rooted in nothing at all, it drinks the dew of heaven and tastes faintly sweet. Pick {n} fronds, and leave the clouds as tidy as you found them.",
    cloud_jelly:
      "They drift through the white like lanterns no one lit; sliced thin, they are heaven’s favourite cold dish. Bring me {n} of them, wobbling.",
    astral_gold:
      "Cold gold from the craters of fallen stars, glowing faintly whenever no one is looking. Bring me {n} pieces, and try not to look at them too hard.",
    star_grass:
      "Each blade holds seven pale stars at its tip, and they fall if you breathe wrong. Gather {n} bunches of it with your breath held.",
    star_carp:
      "A carp from the river of stars whose scales map a constellation, no two alike. Catch {n} of them and bring me their little skies.",
    profound_iron:
      "Black iron that once anchored a pagoda to the earth; a thumb-sized lump weighs as much as a man. Bring me {n} pieces. Good luck.",
    nine_leaf_grass:
      "An immortal’s herb gone wild in a forgotten garden, one leaf for each heaven. Pick {n} of them, and thank the gardener’s ghost.",
    kun_fry:
      "Small now, but given ten thousand years they would rise as a Peng and darken the sky. Net {n} of them while they are still little.",
    origin_stone:
      "Raw stone from where the Script stops, about which nothing has been decided yet. Bring me {n} pieces, and decide something kind about them.",
    blank_blossom:
      "A flower with no colour yet, waiting for someone to choose for it. Pick {n} of them, and do not tell them what they are.",
    ink_koi:
      "A koi of living ink that swam out of a half-written page and leaves words wherever it passes. Catch {n} of them, and read their wake.",
  },
};

export const TRAIL_TREASURES: TrailTreasure[] = [
  // Bamboo: humble and charming.
  {
    id: "tt_clay_night_horse",
    tier: "bamboo",
    name: "Clay Horse That Trots",
    line: "A thumb-sized clay horse; set it on the sill at night and by morning it has trotted to the other end.",
    glyph: "馬",
  },
  {
    id: "tt_patched_straw_hat",
    tier: "bamboo",
    name: "Patched Wanderer’s Hat",
    line: "A straw hat mended forty times with forty different threads; the rain goes politely round it.",
    glyph: "笠",
  },
  {
    id: "tt_flute_of_one_note",
    tier: "bamboo",
    name: "Flute of One Note",
    line: "A bamboo flute that plays a single note, but that note always finds whoever you are missing.",
    glyph: "笛",
  },
  {
    id: "tt_chipped_teacup",
    tier: "bamboo",
    name: "Chipped Teacup",
    line: "A plain cup with a chip on the rim; tea poured into it stays warm until the conversation ends.",
    glyph: "杯",
  },
  {
    id: "tt_boxwood_comb",
    tier: "bamboo",
    name: "Knotless Boxwood Comb",
    line: "A boxwood comb worn smooth by an old hand; no tangle survives it, and no bad dream either.",
    glyph: "梳",
  },
  {
    id: "tt_errand_crane",
    tier: "bamboo",
    name: "Paper Crane of Errands",
    line: "A folded crane gone yellow with age; whisper a short message to it and it flutters a little way toward its reader.",
    glyph: "鶴",
  },
  {
    id: "tt_warm_go_stone",
    tier: "bamboo",
    name: "Warm Black Go Stone",
    line: "A single black go stone, warm as a palm, that always turns up in the pocket of whoever is losing.",
    glyph: "棋",
  },
  {
    id: "tt_nearly_empty_gourd",
    tier: "bamboo",
    name: "Gourd That Is Nearly Empty",
    line: "A battered wine gourd that is always nearly empty and never quite; its last swallow lasts a whole evening.",
    glyph: "壺",
  },

  // Jade: fine things.
  {
    id: "tt_jade_cicada",
    tier: "jade",
    name: "White Jade Cicada",
    line: "A white jade cicada that sings faintly on the first warm night of every summer, wherever it is kept.",
    glyph: "蟬",
  },
  {
    id: "tt_wind_memory_fan",
    tier: "jade",
    name: "Fan That Remembers the Wind",
    line: "Open it and it breathes back any wind it has known: salt sea air, mountain gusts, one particular spring morning.",
    glyph: "扇",
  },
  {
    id: "tt_moon_mirror",
    tier: "jade",
    name: "Bronze Moon Mirror",
    line: "A palm-sized mirror that shows the moon as it looked from wherever its owner was happiest.",
    glyph: "鏡",
  },
  {
    id: "tt_rain_inkstone",
    tier: "jade",
    name: "Inkstone of Rain",
    line: "An inkstone that fills itself with ink overnight; whatever is written from it smells faintly of wet bamboo.",
    glyph: "硯",
  },
  {
    id: "tt_phoenix_tail_hairpin",
    tier: "jade",
    name: "Phoenix-Tail Hairpin",
    line: "A jade hairpin with a tiny phoenix tail; it holds hair in place through any storm, and any dance.",
    glyph: "簪",
  },
  {
    id: "tt_homeward_lantern",
    tier: "jade",
    name: "Lantern of Homeward Roads",
    line: "A silk lantern whose flame leans, very slightly and very stubbornly, toward the road home.",
    glyph: "燈",
  },
  {
    id: "tt_silk_map_of_nowhere",
    tier: "jade",
    name: "Silk Map of Nowhere",
    line: "A silk map that redraws itself each dawn to show only the paths its holder has never walked.",
    glyph: "圖",
  },
  {
    id: "tt_quiet_hours_bell",
    tier: "jade",
    name: "Bell of Quiet Hours",
    line: "A small bronze bell that rings only when nobody is listening, and somehow everyone nearby sleeps better.",
    glyph: "鈴",
  },

  // Gold: legendary. Two are small living spirits.
  {
    id: "tt_thunder_sparrow",
    tier: "gold",
    name: "Little Thunder Sparrow",
    line: "A living sparrow no bigger than a thumb that crackles with harmless lightning and nests in your sleeve.",
    glyph: "雀",
  },
  {
    id: "tt_ink_qilin_pup",
    tier: "gold",
    name: "Ink Qilin Pup",
    line: "A living qilin pup of black ink that wandered off a painting; it sleeps on scrolls and eats bad poems.",
    glyph: "麟",
  },
  {
    id: "tt_ten_thousand_li_sandals",
    tier: "gold",
    name: "Sandals of Ten Thousand Li",
    line: "The old immortal’s own straw sandals; whoever wears them never tires on the road, and always arrives a little early.",
    glyph: "履",
  },
  {
    id: "tt_unnamed_star_chart",
    tier: "gold",
    name: "Chart of Unnamed Stars",
    line: "A chart of stars the Starfall Court never saw, inked in one sleepless night; the stars on it move after dark.",
    glyph: "星",
  },
  {
    id: "tt_pearl_of_first_rain",
    tier: "gold",
    name: "Pearl of First Rain",
    line: "A pearl holding the first rain that ever fell; break it and any drought ends, so nobody ever has.",
    glyph: "珠",
  },
  {
    id: "tt_brush_that_wrote_back",
    tier: "gold",
    name: "Brush That Wrote Back",
    line: "The wanderer’s own brush, which once argued with the Heavenly Script in its margins and was never corrected.",
    glyph: "筆",
  },
  {
    id: "tt_immortal_peach_stone",
    tier: "gold",
    name: "Stone of the Immortal Peach",
    line: "A peach stone from an orchard of heaven; plant it, and in three thousand years someone will thank you.",
    glyph: "桃",
  },
  {
    id: "tt_wanderers_grey_cloak",
    tier: "gold",
    name: "Cloak of the Wandering Immortal",
    line: "Faded grey and smelling of every road under heaven; inside the collar, a name has been carefully scratched out.",
    glyph: "袍",
  },
];
