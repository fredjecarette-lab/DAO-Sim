// Petitions (RuneScape-style skill-gated requests, Dec 2026): people of each region ask the Sovereign for what only a
// skilled hand can make or fetch. Two per region, shown once that hunting ground is open. game/petitions.ts runs them.
import type { PetitionDef } from "../types/petitions";

export const PETITIONS: PetitionDef[] = [
  // ── 0 · The Bamboo Hollows ──
  {
    id: "p0_ferryman_qiu",
    region: 0,
    from: "Old Qiu, a ferryman of the Hollows",
    title: "Minnows for the Night Ferry",
    ask: "The fog comes in thick at dusk and my passengers shiver the whole way over. A grilled minnow in each hand keeps them quiet and keeps them paying. My own cooking? The foxes won’t even steal it.",
    needs: [{ skill: "cooking", level: 3 }, { skill: "fishing", level: 2 }],
    deliver: [{ kind: "dish", key: "grilled_minnow", qty: 12 }],
    thanks: "Warm hands, full bellies, nobody asking how deep the water is. You have a ferryman’s gratitude, Sovereign, and a free crossing for life.",
    reward: { lanterns: 1, stones: 150 },
  },
  {
    id: "p0_hunter_wen",
    region: 0,
    from: "Hunter Wen, long retired from the bamboo trails",
    title: "A Bow for First Blood",
    ask: "My grandson takes his first hunt in the hollows this spring, and my hands shake too much to make his bow. Purple-vein bamboo for the limbs, mist-fox fangs for the nocks. Every Cloudpeak hunter began so.",
    needs: [{ skill: "logging", level: 7 }, { skill: "might", level: 7 }],
    deliver: [
      { kind: "resource", key: "purple_bamboo", qty: 10 },
      { kind: "resource", key: "mistfox_fang", qty: 8 },
    ],
    thanks: "He drew it once and grinned like a fox. When the old hunters ask who strung it, he’ll say the Sect Master did. They won’t believe him.",
    reward: { lanterns: 2, stones: 350 },
  },

  // ── 1 · The Misty Thickets ──
  {
    id: "p1_physician_gou",
    region: 1,
    from: "Physician Gou of the valley road",
    title: "Fog-Chill in the Hamlet",
    ask: "Half the woodcutters’ hamlet is down with fog-chill, coughing like old bellows. I need ginseng vigour pills to warm their blood and fresh thicket mint to open their chests. I would brew them myself, but I am also coughing.",
    needs: [{ skill: "alchemy", level: 10 }, { skill: "foraging", level: 10 }, { skill: "farming", level: 9 }],
    deliver: [
      { kind: "pill", key: "ginsengVigorPill", qty: 8 },
      { kind: "resource", key: "mist_mint", qty: 15 },
    ],
    thanks: "The coughing has stopped, and two of them are already complaining about the price of firewood. That is how I know they will live.",
    reward: { lanterns: 1, stones: 450 },
  },
  {
    id: "p1_bandit_ma",
    region: 1,
    from: "Ma Six-Fingers, a bandit chief gone honest (he says)",
    title: "The Bandit’s Tea House",
    ask: "I’m opening a tea house on the old road, Sovereign. Honest trade! I need jade carp soup nobody is afraid to drink, and stag antlers over the door, so travellers know I could still rob them if I liked.",
    needs: [{ skill: "cooking", level: 15 }, { skill: "might", level: 14 }],
    deliver: [
      { kind: "dish", key: "jade_carp_soup", qty: 15 },
      { kind: "resource", key: "jade_stag_antler", qty: 8 },
    ],
    thanks: "First customer paid in full and only checked his purse twice. For the Sect Master the soup is free; the antlers are not for sale.",
    reward: { lanterns: 2, stones: 700 },
  },

  // ── 2 · Ironback Ravine ──
  {
    id: "p2_smith_tie",
    region: 2,
    from: "Smith Tie of the ravine camp",
    title: "The Forge That Went Cold",
    ask: "My spirit forge went cold in the night, and a forge that has tasted spirit fire won’t take charcoal. Bring crystals to wake it and resin-pine amber to feed it, and lend a smith’s hand at the bellows when I light it.",
    needs: [{ skill: "mining", level: 16 }, { skill: "logging", level: 16 }, { skill: "forging", level: 15 }],
    deliver: [
      { kind: "resource", key: "spirit_crystal", qty: 15 },
      { kind: "resource", key: "pine_resin", qty: 15 },
    ],
    thanks: "Listen to her roar! The first blade off the anvil goes to Cloudpeak, Sect Master, and I’ll not hear a word about payment.",
    reward: { lanterns: 1, stones: 800 },
  },
  {
    id: "p2_master_kang",
    region: 2,
    from: "Master Kang of the Ironback Brawlers’ Hall",
    title: "Bruises to the Bone",
    ask: "My boys temper themselves on whatever the ravine throws at them, and lately it throws boars. Iron-bell wards for the novices, boar plates for the walls. And I take nothing from soft men, Fated Villain or no.",
    needs: [{ skill: "scribing", level: 20 }, { skill: "tempering", level: 21 }, { skill: "ironbody", level: 20 }],
    deliver: [
      { kind: "scroll", key: "ironBellWard", qty: 8 },
      { kind: "resource", key: "ironback_plate", qty: 12 },
    ],
    thanks: "You took my test punch without blinking. The hall bows to Cloudpeak; the boys have started calling you Uncle Iron. I did try to stop them.",
    reward: { lanterns: 2, stones: 1100 },
  },

  // ── 3 · The Blood-Lotus Marshes ──
  {
    id: "p3_granny_hong",
    region: 3,
    from: "Granny Hong, lantern-keeper of the causeway",
    title: "Lamps for the Drowned",
    ask: "Each dusk I float a lotus lamp for every soul the marsh has kept, and while the lamps burn, the drowned stay down. My pond has rotted. Bring me frost lotus and blood-lotus seedpods, and say the old words with me.",
    needs: [{ skill: "foraging", level: 25 }, { skill: "rites", level: 23 }],
    deliver: [
      { kind: "resource", key: "frost_lotus", qty: 12 },
      { kind: "resource", key: "lotus_seedpod", qty: 12 },
    ],
    thanks: "Forty lamps on the water and not one hand reaching up after them. Mind your feet on the causeway, Sovereign; they remember who helped.",
    reward: { lanterns: 1, stones: 1200 },
  },
  {
    id: "p3_fisherwoman_lu",
    region: 3,
    from: "Fisherwoman Lu, mother of the bride",
    title: "A Dowry of Pearls",
    ask: "My girl is marrying into a Gorge hot-spring family who sniff at fisherfolk. They want a dowry of marsh pearls and a wedding table of sturgeon rolls. Let them choke on it. Nicely. In front of everyone.",
    needs: [{ skill: "fishing", level: 28 }, { skill: "cooking", level: 27 }, { skill: "foraging", level: 25 }],
    deliver: [
      { kind: "resource", key: "pearl_mussel", qty: 12 },
      { kind: "dish", key: "sturgeon_lotus_rolls", qty: 15 },
    ],
    thanks: "The groom’s mother counted every pearl and found nothing to sniff at. My girl cried; I didn’t. Well. Only a little.",
    reward: { lanterns: 2, stones: 1500 },
  },

  // ── 4 · The Cold-Iron Caverns ──
  {
    id: "p4_foreman_pan",
    region: 4,
    from: "Foreman Pan of the Metropolis quarry gangs",
    title: "Congee Under the Mountain",
    ask: "A gallery fell in on the lower shift. We’re digging them out by lamplight, day and night, and cold-iron cold gets into a man’s bones. Hot millet congee keeps the picks swinging. Twenty bowls, Sovereign, and fast.",
    needs: [{ skill: "cooking", level: 31 }, { skill: "farming", level: 29 }],
    deliver: [{ kind: "dish", key: "millet_congee", qty: 20 }],
    thanks: "We broke through at the third bell, and every one of them was alive and asking what smelled so good. The gangs won’t forget whose congee it was.",
    reward: { lanterns: 1, stones: 2000 },
  },
  {
    id: "p4_young_master_qian",
    region: 4,
    from: "Third Young Master Qian of the Jade Metropolis",
    title: "A Heart for the Golem",
    ask: "I bought a dead golem at auction for Father’s birthday. It does not walk. Father says I waste money. Fit it with a fresh heartstone and silver-lead joints and prove him wrong. I’ll pay generously. Father’s money, naturally.",
    needs: [{ skill: "forging", level: 35 }, { skill: "mining", level: 34 }, { skill: "might", level: 35 }],
    deliver: [
      { kind: "resource", key: "golem_heartstone", qty: 8 },
      { kind: "resource", key: "galena", qty: 15 },
    ],
    thanks: "It walked into the banquet and bowed to Father. Father bowed back. Nobody has mentioned my allowance since. You are a miracle, Sect Master.",
    reward: { lanterns: 2, stones: 3000 },
  },

  // ── 5 · The Frostveil Steppe ──
  {
    id: "p5_grandmother_ulan",
    region: 5,
    from: "Grandmother Ulan of a yak-herders’ camp",
    title: "Frost in the Children’s Bones",
    ask: "The steppe cold has gone into my grandchildren’s marrow; they sleep and sleep, and their lips are blue. The old remedy is frost-lotus marrow pills and snow-lotus broth. My hands are too old to brew and too stiff to climb.",
    needs: [{ skill: "alchemy", level: 37 }, { skill: "foraging", level: 36 }],
    deliver: [
      { kind: "pill", key: "frostMarrowPill", qty: 8 },
      { kind: "resource", key: "snow_lotus", qty: 12 },
    ],
    thanks: "They woke this morning and threw snow at the yaks. I shall tell the camp the Fated Villain is a tale southerners tell.",
    reward: { lanterns: 1, stones: 3500 },
  },
  {
    id: "p5_hermit_bai",
    region: 5,
    from: "Hermit Bai Wuyan, who sits in the blizzard",
    title: "A Mandala in the Snow",
    ask: "For sixty years I have sat in this blizzard. Last week the wind took my mandala, and now I keep thinking about soup. Bring me still-water mandalas and frost opal for my seat, and sit with me a while, if you can bear it.",
    needs: [{ skill: "meditation", level: 42 }, { skill: "scribing", level: 41 }, { skill: "mining", level: 41 }],
    deliver: [
      { kind: "scroll", key: "meditationScroll", qty: 6 },
      { kind: "resource", key: "frost_opal", qty: 10 },
    ],
    thanks: "You sat three days without fidgeting. Few can. The soup thoughts have gone; please do not mention soup on your way out.",
    reward: { lanterns: 2, stones: 5000 },
  },

  // ── 6 · The Ashen Blade Wastes ──
  {
    id: "p6_gravedigger_shen",
    region: 6,
    from: "Old Shen, gravedigger of the burial mounds",
    title: "Banners for the Unburied",
    ask: "The blades out there whisper all night, Sovereign, and they whisper names. A war-banner talisman over each mound gives the dead an army to march with, and vulture quills to write the names on them. Someone ought to.",
    needs: [{ skill: "scribing", level: 45 }, { skill: "hunting", level: 46 }, { skill: "rites", level: 44 }],
    deliver: [
      { kind: "scroll", key: "ashenBanner", qty: 10 },
      { kind: "resource", key: "vulture_quill", qty: 15 },
    ],
    thanks: "The mounds went quiet at moonrise, every one of them. I slept last night. I had forgotten how.",
    reward: { lanterns: 1, stones: 5000 },
  },
  {
    id: "p6_quartermaster_su",
    region: 6,
    from: "Quartermaster Su of the legions on the Wastes’ edge",
    title: "Rations for a Long March",
    ask: "My legion marches in a month and our cook deserted. They call you the villain of the age; I say a villain who can cure meat beats a hero who can’t. Forty strips of jerky, and ashsteel for my smiths.",
    needs: [{ skill: "cooking", level: 48 }, { skill: "farming", level: 47 }, { skill: "ironbody", level: 49 }],
    deliver: [
      { kind: "dish", key: "ashpepper_jerky", qty: 40 },
      { kind: "resource", key: "ashsteel_shard", qty: 15 },
    ],
    thanks: "The men chewed and stopped grumbling, which no general has managed in ten years. If my legion ever marches on Cloudpeak, I’ll see we arrive late.",
    reward: { lanterns: 2, stones: 7000 },
  },

  // ── 7 · Crimson Wyrm Trench ──
  {
    id: "p7_abbot_huo",
    region: 7,
    from: "Abbot Huo of the Furnace Ledge monastery",
    title: "The Flame That Died",
    ask: "For nine hundred years our eternal flame burned on the upper ledge. Last month a novice sneezed. Bring wyrmfire rubies to rekindle it and dragonblood resin to feed it, and walk the hot ledge with me. Few bodies can.",
    needs: [{ skill: "mining", level: 52 }, { skill: "logging", level: 53 }, { skill: "tempering", level: 51 }],
    deliver: [
      { kind: "resource", key: "wyrm_ruby", qty: 15 },
      { kind: "resource", key: "dragonblood_resin", qty: 12 },
    ],
    thanks: "It burns again, steady as a heartbeat. The novice is forgiven and will sweep the ledge for the next nine hundred years.",
    reward: { lanterns: 1, stones: 7500 },
  },
  {
    id: "p7_lieutenant_gao",
    region: 7,
    from: "Lieutenant Gao Peng of the trench legions",
    title: "Fourth Time Lucky",
    ask: "I have failed my breakthrough three times, and the third time I set my tent on fire. The legion calls me Lieutenant Kindling. Foundation pills for the fourth attempt, Sovereign, and salamander skin for a cloak, just in case.",
    needs: [{ skill: "alchemy", level: 56 }, { skill: "hunting", level: 55 }],
    deliver: [
      { kind: "pill", key: "foundationPill", qty: 6 },
      { kind: "resource", key: "salamander_skin", qty: 12 },
    ],
    thanks: "Breakthrough, and not one scorch mark! They still call me Kindling, but now they say it respectfully.",
    reward: { lanterns: 1, greatLanterns: 1, stones: 9500 },
  },

  // ── 8 · The Abyss Underways ──
  {
    id: "p8_executioner_lan",
    region: 8,
    from: "Executioner Lan of the Velvet Abyss",
    title: "The Executioner Cannot Sleep",
    ask: "Three hundred heads, Sovereign, and I never lost a night’s sleep until the last one smiled at me. Dreamshade pills, and the raw herb for my pillow. You are the one man in the Provinces I needn’t explain myself to.",
    needs: [{ skill: "alchemy", level: 59 }, { skill: "foraging", level: 60 }, { skill: "farming", level: 57 }],
    deliver: [
      { kind: "pill", key: "dreamPill", qty: 10 },
      { kind: "resource", key: "dreamshade", qty: 20 },
    ],
    thanks: "Eleven hours, and no smiling. If anyone ever troubles Cloudpeak, I owe you a favour. Professionally speaking.",
    reward: { lanterns: 1, stones: 9000 },
  },
  {
    id: "p8_ghost_chef_bao",
    region: 8,
    from: "The ghost of Chef Bao, drowned in the drain",
    title: "A Ghost’s Last Supper",
    ask: "I cooked in the north before the Abyss swallowed me, and for forty years I have wanted one plate of frostfin sashimi. Bring it, with night-pearls to pay my old debts, and speak the rites. A ghost should leave owing nothing.",
    needs: [{ skill: "cooking", level: 62 }, { skill: "fishing", level: 63 }, { skill: "rites", level: 62 }],
    deliver: [
      { kind: "dish", key: "frostfin_sashimi", qty: 12 },
      { kind: "resource", key: "night_pearl", qty: 6 },
    ],
    thanks: "Ah. Just as cold as I remember. My debts are paid, my plate is clean, and I can go. Never let anyone overcook the fish, {name}.",
    reward: { lanterns: 1, greatLanterns: 1, stones: 12000 },
  },

  // ── 9 · Thunder Roc Peaks ──
  {
    id: "p9_abbess_lei",
    region: 9,
    from: "Abbess Lei of the storm pilgrims",
    title: "Drums to Call the Storm",
    ask: "My pilgrims climb to be struck by Heaven’s lightning, and Heaven has grown shy. Thunder-kui drum talismans will call it down, and fresh kui hide will mend our temple drum. Yes, we want this. No, we are not mad.",
    needs: [{ skill: "scribing", level: 65 }, { skill: "hunting", level: 65 }, { skill: "logging", level: 64 }],
    deliver: [
      { kind: "scroll", key: "thunderDrumTalisman", qty: 8 },
      { kind: "resource", key: "kui_hide", qty: 10 },
    ],
    thanks: "Struck seven times before breakfast! Every pilgrim is singed and delighted. Climb with us one day, Sovereign; Heaven owes you a bolt or two.",
    reward: { lanterns: 1, stones: 11000 },
  },
  {
    id: "p9_captain_ruo",
    region: 9,
    from: "Captain Ruo of the Tribunal’s sky-riders",
    title: "A Test on the Last Ascent",
    ask: "The Tribunal says the Fated Villain is all bluster. Prove it. Crown plumes for my riders’ helms, storm talons from the rocs that guard them, and you climb the last ascent on foot. My riders will be watching.",
    needs: [{ skill: "hunting", level: 70 }, { skill: "might", level: 70 }, { skill: "tempering", level: 69 }],
    deliver: [
      { kind: "resource", key: "roc_crown_plume", qty: 6 },
      { kind: "resource", key: "storm_talon", qty: 15 },
    ],
    thanks: "My riders watched you walk through the lightning and said nothing for an hour. I shall report that you are all bluster. Nobody will believe me either.",
    reward: { lanterns: 1, greatLanterns: 1, stones: 15000 },
  },

  // ── 10 · The Sea of Clouds ──
  {
    id: "p10_elder_yun",
    region: 10,
    from: "Elder Yun of the cloud-island fisherfolk",
    title: "A Wedding Above the Clouds",
    ask: "My granddaughter weds a whale-singer’s son at the next high billow. Island custom says the banquet rice is grown by the cook’s own hand, and the manta caught by it too. Nobody on our island has hands that good. Yours, perhaps.",
    needs: [{ skill: "cooking", level: 74 }, { skill: "farming", level: 72 }, { skill: "fishing", level: 72 }],
    deliver: [
      { kind: "dish", key: "cloudrice_banquet", qty: 12 },
      { kind: "resource", key: "cloud_manta", qty: 10 },
    ],
    thanks: "The cloud whales sang through the whole banquet and nobody fell off the island. Best wedding in three hundred years. Come back for the first child’s naming.",
    reward: { lanterns: 2, stones: 20000 },
  },
  {
    id: "p10_jade_sentinel",
    region: 10,
    from: "A celestial sentinel on an island of white jade",
    title: "A Pillow for the Sentinel",
    ask: "I have stood on this island for three thousand years, Sovereign. The Tribunal never said I could not lie down. Focus incense so the sleep comes clean, crane down for a pillow, and a still mind to keep my watch meanwhile.",
    needs: [{ skill: "scribing", level: 77 }, { skill: "hunting", level: 76 }, { skill: "meditation", level: 76 }],
    deliver: [
      { kind: "scroll", key: "cloudIncense", qty: 10 },
      { kind: "resource", key: "crane_down", qty: 20 },
    ],
    thanks: "One hour lying down, and the sky did not fall. I believe I shall try it again in another thousand years.",
    reward: { lanterns: 2, greatLanterns: 1, stones: 28000 },
  },

  // ── 11 · Ruins of the Starfall Court ──
  {
    id: "p11_astrologer_xu",
    region: 11,
    from: "Junior Astrologer Xu, left behind at the Starfall Court",
    title: "Charts for an Empty Court",
    ask: "When the Court withdrew they forgot me, and I have read the stars for nobody these eleven years. My compasses have failed. Star compasses and seven-star grass, Sovereign, and sit the night watch with me: the sky reads only to the still.",
    needs: [{ skill: "scribing", level: 79 }, { skill: "foraging", level: 79 }, { skill: "meditation", level: 78 }],
    deliver: [
      { kind: "scroll", key: "starCompass", qty: 6 },
      { kind: "resource", key: "star_grass", qty: 20 },
    ],
    thanks: "The charts are bright again. I have entered you in the register as Patron of the Outer Observatory. Nobody will read it, but it is official.",
    reward: { lanterns: 2, stones: 30000 },
  },
  {
    id: "p11_the_reader",
    region: 11,
    from: "The Reader, a Script-servant without eyes",
    title: "Eyes for the Reader",
    ask: "This one read the sky for ten thousand years, until someone took this one’s eyes. Star-sapphire lenses, meteoric iron for the sockets, and a forger’s hand to set them, and this one will read again. For you, if you wish.",
    needs: [{ skill: "mining", level: 84 }, { skill: "forging", level: 84 }],
    deliver: [
      { kind: "resource", key: "star_sapphire", qty: 8 },
      { kind: "resource", key: "meteor_iron", qty: 25 },
    ],
    thanks: "This one sees. The sky has grown untidy without a reader. This one will read your stars first, Sovereign. They are very loud.",
    reward: { lanterns: 2, greatLanterns: 1, stones: 38000 },
  },

  // ── 12 · Nine-Heavens Relic Ruins ──
  {
    id: "p12_brother_ming",
    region: 12,
    from: "Brother Ming, last bell-ringer of the Nine-Heavens Pagoda",
    title: "The Bells Still Toll",
    ask: "Every bell on the third floor still tolls for an immortal dead ten thousand years, and the frame is rotting under them. Fusang sunwood for the beams, ancient sandalwood for the clappers, and the funeral rites said properly as we rehang them.",
    needs: [{ skill: "logging", level: 88 }, { skill: "rites", level: 86 }],
    deliver: [
      { kind: "resource", key: "relic_sandalwood", qty: 15 },
      { kind: "resource", key: "fusang_wood", qty: 15 },
    ],
    thanks: "Every bell in tune, every name rung. If I outlive you, Sovereign, your bell will be the loudest. I make no promises about outliving you.",
    reward: { lanterns: 2, stones: 40000 },
  },
  {
    id: "p12_echo_letter",
    region: 12,
    from: "An Echo of a forgotten Son of Destiny",
    title: "An Echo’s Unfinished Letter",
    ask: "Heaven rewrote me from ink and ash, and I am fading back into both. Before I go I would finish a letter to a mother who may never have existed. Peach pills to keep me whole, and pine mushrooms; I remember liking them.",
    needs: [{ skill: "alchemy", level: 91 }, { skill: "foraging", level: 90 }, { skill: "farming", level: 90 }],
    deliver: [
      { kind: "pill", key: "pantaoPill", qty: 6 },
      { kind: "resource", key: "immortal_matsutake", qty: 12 },
    ],
    thanks: "Finished, sealed, and I am still here to see it. Strange, to be kept whole by the Fated Villain. Stranger that I am grateful.",
    reward: { lanterns: 2, greatLanterns: 1, stones: 48000 },
  },

  // ── 13 · The Unwritten Edge ──
  {
    id: "p13_warden_deserter",
    region: 13,
    from: "A Correction warden, red lacquer cracking",
    title: "Writing Oneself Out",
    ask: "For an age I patrolled the margins and erased what the Script disliked. Now I would like to be erased myself, from the warden rolls. Edicts of the Unwritten Page, and unwritten blossoms to press into them. They say you know the trick.",
    needs: [{ skill: "scribing", level: 94 }, { skill: "foraging", level: 93 }],
    deliver: [
      { kind: "scroll", key: "unwrittenEdict", qty: 5 },
      { kind: "resource", key: "blank_blossom", qty: 15 },
    ],
    thanks: "My name is gone from the rolls. I am no one now, and out here no one is a good thing to be. If they ask, you never saw me.",
    reward: { lanterns: 2, stones: 50000 },
  },
  {
    id: "p13_last_innkeeper",
    region: 13,
    from: "The keeper of the last inn before the Desk",
    title: "The Last Inn’s Banquet",
    ask: "Everyone marching to the Desk stops at my inn: Echoes, wardens, heroes, the odd villain. Whatever happens at the end, they should go on a full stomach. A banquet only you could cook, and script ash for the hearth.",
    needs: [{ skill: "cooking", level: 98 }, { skill: "farming", level: 97 }, { skill: "might", level: 97 }],
    deliver: [
      { kind: "dish", key: "unwritten_banquet", qty: 8 },
      { kind: "resource", key: "script_ash", qty: 20 },
    ],
    thanks: "They ate and went on, quieter and kinder. Whatever is written at the end, it will be written by people who had a good meal. On the house next time.",
    reward: { lanterns: 2, greatLanterns: 1, stones: 60000 },
  },
];
