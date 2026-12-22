// The lore of gathering: each region's Gatherer's notes (three, unlocked as you master its spots, the way the
// Bestiary unlocks a creature's lore with kills) and one gathering moment per region (a short scene that
// happens once while you gather there, often with a companion whose story belongs to that land).
// Canon: docs/STORY_BIBLE.md (the Founder, the Correction, the Heavenly Script, the Sons of Destiny).
// Pure data.

/** Region mastery (the sum of every spot's mastery above 1 in the region, all crafts) that opens each note. */
export const NOTE_THRESHOLDS = [5, 20, 45];

export interface GathererNote {
  title: string;
  text: string;
}

/** Three notes per region, in the order of ZONES (martial/zones.ts). The third is always a revelation. */
export const GATHERER_NOTES: GathererNote[][] = [
  // 0 · The Bamboo Hollows
  [
    { title: "Planted, Not Grown", text: "Cloudpeak’s bamboo did not grow wild. The oldest stands follow the lines of an array: someone laid out these hollows as a shield for the mountain above, one stalk at a time." },
    { title: "Clay Hills", text: "The hills hold so little ore because the sect’s first disciples carried it all up the mountain, cartload by cartload, to forge the first gate. Old picks still turn up in the clay, their hafts gone to dust." },
    { title: "The Bamboo That Remembers", text: "Cut a Thousand-Year Bamboo Core and its rings are not rings. They are characters, one for each year, in a hand you somehow know. The last year reads only: “They came at night. Keep the hollows green.” It is your own handwriting, from ten thousand years ago." },
  ],
  // 1 · The Misty Thickets
  [
    { title: "Why the Fog Stays", text: "The fog never lifts, and foragers say the herbs grow thickest where it is warmest, as if something under the thicket were breathing it out." },
    { title: "Bellflower Paths", text: "The violet bellflowers grow in lines that wind deeper into the fog. Follow them far enough and they always lead back to Cloudpeak’s gate, as if the thicket wants its visitors to go home." },
    { title: "The Fog That Hid Them", text: "The thicket grew on the night of the Correction. Cloudpeak’s outer disciples fled down this slope with the fires behind them, and the fog rose to hide them and never settled again. The Script did not write that fog. Someone did, with the last of his strength." },
  ],
  // 2 · Ironback Ravine
  [
    { title: "A Cut, Not a Valley", text: "The ravine is too straight to be the work of water. Miners find sword marks in the deepest rock: someone split this mountain in a single stroke." },
    { title: "Homesick Stone", text: "Every lodestone in the ravine points the same way, and not north: toward Cloudpeak. Smiths call it the ravine’s homesickness." },
    { title: "The Stroke", text: "The stroke that split the ravine came from Cloudpeak’s summit on the night of the Correction, when the Founder turned his blade on the disciples Heaven had turned against him, and missed on purpose. The ravine is the mercy he showed them. They did not show him the same." },
  ],
  // 3 · The Blood-Lotus Marshes
  [
    { title: "Why the Lotus Is Red", text: "The marsh was a battlefield before it was a marsh. The lotus roots drank what was spilled, and every summer they remember it in their colour." },
    { title: "Pearls in the Mussels", text: "One mussel in a hundred holds a red pearl. Marsh folk say each is a soldier’s last breath, kept safe until someone comes to hear it." },
    { title: "Fortune Planted in Graves", text: "At the marsh’s heart one lotus has grown for a thousand years on the blood of the Gorge’s old wars. Chu Tianming’s famous peach-blossom luck was first watered here. The Script plants its heroes’ fortune in other people’s graves." },
  ],
  // 4 · The Cold-Iron Caverns
  [
    { title: "No Roots Below", text: "Nothing grows roots down here; the caverns are cold enough to stop a seed’s dream. The petrified trees were dreaming once, before the cold reached them." },
    { title: "Measured Stone", text: "The galena grows in perfect cubes, as if measured. Old miners say the caverns were a forge before they were caves." },
    { title: "Heaven’s Forge", text: "These galleries are where Heaven forged its treasure-falls: the swords, rings and cauldrons that drop into a Son of Destiny’s hands at the perfect moment. Mu Qingyang’s heaven-sent cauldron was cast here and carried out by a hand that left no footprints." },
  ],
  // 5 · The Frostveil Steppe
  [
    { title: "The Herds’ Paths", text: "Wild yaks have crossed the steppe on the same paths for ten thousand winters. Follow them and you will never freeze; leave the path and the steppe forgets you." },
    { title: "The Birch Circle", text: "There is one stand of birches in a hundred li, and it grows in a perfect circle. Inside it, the snow never falls." },
    { title: "A Vow, Not a Winter", text: "The Frostveil’s cold is not weather. It is a vow: the Snow Queens swore to keep the steppe frozen until a destined consort came to thaw it. The Script wrote that vow so Qin Haoran would be welcomed as a saviour. The herds have been waiting far longer than the vow." },
  ],
  // 6 · The Ashen Blade Wastes
  [
    { title: "Fields Under the Ash", text: "The wastes were farmland before the old wars. The ash is fields and villages; the obsidian is where the sword-fire burned hottest." },
    { title: "The Counting Vultures", text: "The ash vultures never eat the dead of the old wars. They only circle above them, as if counting." },
    { title: "The General’s Army", text: "A whole army lies under one dune with its last general: Duan Lie’s army, in his first life, before Heaven reincarnated him as a war-god to fight the same war again. The swords in the Buried Armoury are the ones he lost. He will want them back." },
  ],
  // 7 · Crimson Wyrm Trench
  [
    { title: "The Sleeper’s Breath", text: "The trench burns because a wyrm the size of a province still sleeps beneath it, breathing in its dreams." },
    { title: "Kept for the Sleeper", text: "Rubies and fire agate grow where the wyrm’s breath runs closest. Herbs wither there because the trench keeps every scrap of life for its sleeper." },
    { title: "The Door Below", text: "The wyrm was set here to guard a door, long before Cloudpeak was founded. Nobody remembers what the door opens. The wyrm does: it opens on the sky, and the sky beyond it is torn." },
  ],
  // 8 · The Abyss Underways
  [
    { title: "Rivers Without Sun", text: "The Underways’ rivers run from the Velvet Abyss to the sea without ever seeing daylight. The fish in them have forgotten what it is." },
    { title: "Ten Thousand Lamps", text: "Every lamp in the Velvet Abyss burns a night-pearl. Empress Ye Mo’s palace holds ten thousand, and the oysters that made them are still diving." },
    { title: "The Boy Who Fed the Oysters", text: "Cardinal Yin raised Ye Xuan on the fish of these rivers, to make a child of the Abyss the Script could send against its own Empress. The great oysters remember the boy who fed them. They open more easily for anyone who means the Cardinal harm." },
  ],
  // 9 · Thunder Roc Peaks
  [
    { title: "Wings and Weather", text: "The rocs do not fly through the storms; they bring them. A roc’s wingbeat over the peaks is a day of rain somewhere below." },
    { title: "Ten Thousand Ridges", text: "An ibex horn has one ridge for each winter its owner survived. The oldest anyone has found had ten thousand." },
    { title: "The Roc King’s Wait", text: "The roc king carried the Founder of Cloudpeak up to the Upper Realm’s gate once, and carried him back down alone. It sheds a crown plume each season for whoever climbs to its eyrie, and it looks each climber over from beak to boots, waiting to see if he has come back." },
  ],
  // 10 · The Sea of Clouds
  [
    { title: "Anchors in the Cloud", text: "The isles float because the Upper Realm sank its anchors in the cloud sea. When the Citadel above shifts, the isles drift." },
    { title: "No Hooks", text: "Cloud fishermen catch mantas with kites and never use hooks. A hook in the cloud sea, they say, snags on someone’s fate." },
    { title: "Falling Stones", text: "The isles are pieces of the Upper Realm that broke away when Patriarch Cang bargained with the Script for his long life. Every year he lives, another stone falls into the cloud sea. The fishermen count them." },
  ],
  // 11 · Ruins of the Starfall Court
  [
    { title: "Water in the Dust", text: "The court’s fountains ran on starlight. When the stars fell, the water stopped mid-splash; you can still see its shape in the dust." },
    { title: "Shattered Astrolabes", text: "Every astrolabe in the court was set with a star sapphire to read the Heavenly Script in the sky. Most were shattered on purpose, by the people who had read too much." },
    { title: "The Saintess’s Garden", text: "The moon garden was Saintess Xing Lan’s. She planted moonflowers because they bloom on one night a year, the only night the Script leaves unwritten. She would sit here and do nothing at all, and call it freedom." },
  ],
  // 12 · Nine-Heavens Relic Ruins
  [
    { title: "The Gardener’s Beds", text: "An immortal tended these gardens until the pagoda fell. The herbs have kept growing in the same beds ever since, waiting for the right hand to harvest them." },
    { title: "The Night the Beasts Left", text: "Every beast left the ruins on the same night. Hunters say a single bell rang from the pagoda, and everything with legs fled from it." },
    { title: "What the Beam Holds", text: "The Nine-Heavens pagoda was built to hold up the Heavenly Script’s first page. When the Founder of Cloudpeak read that page, the heart-beam cracked. It is still holding up what remains." },
  ],
  // 13 · The Unwritten Edge
  [
    { title: "Sketches", text: "Past the last of the known lands the world has not been decided. Stones, trees and rivers wait like sketches for their colour." },
    { title: "Exactly One", text: "Each craft finds exactly one place here: one seam, one reed bank, one pond. The Edge gives what it has been told to give, and no more." },
    { title: "The Jade Someone Finished", text: "One bed of jade at the Edge is finished in every detail, written by a hand that is not the Scribe’s: the same hand as the rings of the Bamboo Core in the Hollows. You wrote this once, before the Correction, to prove that someone else could hold the pen." },
  ],
];

export interface GatheringMoment {
  title: string;
  /** The companion whose story belongs to this land; she speaks if she has joined you. */
  companionId?: string;
  /** What happens (narration). */
  text: string;
  /** Her words, if she has joined you. */
  withCompanion?: string;
  /** What happens instead if she hasn't. */
  alone?: string;
}

/**
 * One moment per region (ZONES order). It happens once, while you gather there, after you have some mastery in
 * the region. Rewards: a handful of what you were gathering, a short gathering-XP blessing and, if she has
 * joined you, a little affection with her.
 */
export const GATHERING_MOMENTS: GatheringMoment[] = [
  {
    title: "Marks on a Stalk",
    companionId: "linyue",
    text: "Clearing an old stalk, you find notches cut into it at a child’s height, one above the other, each with a year beside it. The last mark stops abruptly, as if the child stopped coming.",
    withCompanion: "Lin Yue touches the highest notch and laughs, then doesn’t. “That’s mine. My brother measured me here every spring, before everything went wrong for us. He said I’d be taller than him one day.” She is quiet for a long breath. “I never was. Thank you for not cutting it.”",
    alone: "Someone loved the child they measured here. You leave the stalk standing.",
  },
  {
    title: "The Fog Parts",
    companionId: "yunxi",
    text: "The fog thins, just long enough, and you see the thicket as it must have been: a path, lanterns in the trees, disciples running down it in the dark with fire on the ridge behind them.",
    withCompanion: "Fairy Yun Xi stands very still beside you. “Azure Mist keeps a record of a night like that. Disciples who came down from the north with nothing, and a fog that followed them to our gate and then lay down like a dog.” She looks at you sidelong. “The record does not say who sent it.”",
    alone: "Then the fog closes again, warm as breath, and the path is only a path.",
  },
  {
    title: "A Familiar Stroke",
    companionId: "qingxue",
    text: "Deep in the ravine your pick breaks into a smooth face of rock, scored by a single sword stroke a hand’s breadth wide that runs on into the mountain further than your lamp can reach.",
    withCompanion: "Su Qingxue lays her palm flat on the cut and frowns. “Azure Peak teaches this stroke. The first form, the one we are told came down from a founder whose name we are not allowed to say.” She turns to you. “You hold your pick the way it begins.”",
    alone: "You find yourself setting your feet the way the stroke must have begun, and stop.",
  },
  {
    title: "An Assassin’s Flower",
    companionId: "huaqian",
    text: "At the edge of the lotus field you find a blood-lotus pressed flat between two stones, the way the Blood-Lotus clerks once pressed one into the ledger when a contract closed.",
    withCompanion: "Hua Qian picks it up between two fingers. “Old. Very old.” She tucks it behind her ear, unbothered. “Clerks pressed one. Every closed contract. Never us; we weren’t allowed to sign.” She looks at you sidelong. “Yours never got pressed. Only open one in the book.” A pause, and a smile with teeth in it. “Leaving it open.”",
    alone: "You leave the stones as you found them. Whoever it was for has been dead since before the road had a name.",
  },
  {
    title: "A Mould in the Rock",
    companionId: "yanming",
    text: "Breaking open a gallery wall, you find a hollow in the stone shaped like a cauldron, perfect to the last ridge of its three legs, as if one had been cast here and lifted out.",
    withCompanion: "Yan Ming whistles low and runs a thumb along the mould. “Sand-cast in living rock, no seam, no pour channel. No smith alive works like that.” She grins at you. “Show me who did, and I’ll forge you anything you want. Show me how, and I’ll forge it for free.”",
    alone: "Something was made here that was never meant to be found where it was made.",
  },
  {
    title: "The Herd Stops",
    companionId: "yingxue",
    text: "A herd of wild yaks crossing the steppe stops dead around you and stands there in the wind, steaming, as if waiting for you to choose a direction.",
    withCompanion: "Ying Xue keeps her voice low. “They only do this for the queens, and in the old songs for one man who walked the steppe before there was a vow.” She watches you the way she watches tracks in snow. “Walk, Sect Master. Wherever you walk, they’ll follow, and the steppe will remember the path.”",
    alone: "You walk on, and after a dozen paces the herd follows you, as if you had always led it.",
  },
  {
    title: "A Sword That Wants to Be Held",
    companionId: "duguxue",
    text: "Your pick rings on steel. A sword hilt rises out of the obsidian, the blade still sheathed in black glass, and when your hand comes near it the glass cracks by itself.",
    withCompanion: "Dugu Xue is beside you before you hear her move, eyes bright. “It wants you. Not me, you.” She sounds almost offended, then laughs. “Fine. I’ll steal one of its brothers. There are ten thousand more down there, Sect Master. Take me digging again.”",
    alone: "You leave it where it is. It will still be there, and so will its ten thousand brothers.",
  },
  {
    title: "The Sleeper Turns",
    companionId: "chilian",
    text: "The ground shifts under you, a long slow movement like something enormous turning over in its sleep, and every gem in the trench wall flares at once.",
    withCompanion: "Chi Lian has gone pale under her paint. “I know that warmth. My grandmother’s Qi feels like that.” She looks down into the glowing rock. “She tore the sky thirty thousand years ago, and they say a wyrm was set to guard the hole. I didn’t know it was still awake.”",
    alone: "Then the trench settles, the light fades, and the heat rolls back down into the dark.",
  },
  {
    title: "A Lantern for the Drowned",
    companionId: "shuyao",
    text: "A ghost lantern flower drifts loose from the meadow and floats out over the black river, and the pale shrimp rise around it in a ring of light, like mourners.",
    withCompanion: "Shu Yao watches it go with her hands folded. “They light them for the ones the dark took. I was one, once.” Her voice is soft as dust. “Nobody lit one for me. Will you, Sect Master? When I go back into the dark for good?”",
    alone: "The flower drifts on out of sight, and the river carries its light a long way.",
  },
  {
    title: "The Roc King Looks Down",
    companionId: "qingmo",
    text: "A shadow covers the whole peak. The roc king circles once, very low, and its eye, as large as a door, looks straight at you, unblinking, through three slow wingbeats before it climbs back into the storm.",
    withCompanion: "Qing Mo’s brush has stopped above her page. “The Upper Court’s oldest chronicle has a line about that bird. It carried a man to the gate and carried him home.” She writes something small, then covers it with her sleeve. “It did not look at me like that.”",
    alone: "A crown plume, storm-blue, drifts down and settles at your feet.",
  },
  {
    title: "A Stone Falls",
    companionId: "qingcheng",
    text: "Far above, a piece of the Upper Realm breaks loose and falls past the isles in silence, then sinks into the cloud sea without a splash. The fishermen on the next isle stop, and one of them cuts a notch in his kite string.",
    withCompanion: "Gu Qingcheng counts under her breath, then smiles without warmth. “Three thousand and eleven. One for every year Patriarch Cang has bought.” She tilts her head at you. “His ledgers say the price is paid in other people’s years. I have copies, if you’d like to see whose.”",
    alone: "You count the notches on the old man’s string. There are a great many.",
  },
  {
    title: "The Unwritten Night",
    companionId: "xinglan",
    text: "Tonight the moonflowers open, all at once, and for the length of the night the stars over the ruined court are only stars: no threads, no script, nothing written between them at all.",
    withCompanion: "Saintess Xing Lan sits down in the middle of the garden as if she had never left it. “One night a year it can’t see us.” She pats the moss beside her without looking at you. “Sit. Do nothing. It is the hardest thing in the world, and the only thing it can’t write.”",
    alone: "You sit among the flowers until dawn and do nothing at all. It is harder than any breakthrough.",
  },
  {
    title: "A Gardener’s Hand",
    companionId: "yaoling",
    text: "Among the wild beds you find a row still planted straight, the soil soft as if turned yesterday, and the herbs in it lean toward you as you pass.",
    withCompanion: "Yao Ling drops to her knees with a delighted sound. “This is how I was planted! Lingzhi in the third bed, the north end, just like this.” She looks up at you, earnest and three hundred years old. “Someone here grew me before I woke. Was it you? You hold a herb like you know its name.”",
    alone: "You take only what the row offers and leave the soil as soft as you found it.",
  },
  {
    title: "Your Own Hand",
    text: "At the edge of the world you find a stone half-written: a single character carved into it, unfinished, the last stroke trailing off as if the carver had been called away. You know the stroke. You know which way it should end.",
    alone: "You finish it. The stone becomes a stone, solid and grey and real, the only thing at the Edge besides the jade that anyone has ever completed. Somewhere very far above, something notices.",
  },
];
