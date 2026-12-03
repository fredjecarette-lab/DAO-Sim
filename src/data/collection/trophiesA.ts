// Collection Log trophies for the hunting grounds in zonesA.ts: one keepsake per creature (rare drop).
import type { TrophyDef } from "./types";

export const TROPHIES_A: Record<string, TrophyDef> = {
  // Bamboo Hollows
  bamboo_hollows_silver_kit: { name: "The Kit’s Foundation Stone", line: "A pebble from Cloudpeak’s old walls, licked smooth, that the kit clearly meant to give back one day." },
  bamboo_hollows_jade_ring_viper: { name: "Green Lash Slough", line: "A whole shed skin, ringed in pale jade, that still numbs the fingertips of anyone who handles it." },
  bamboo_hollows_hollow_wisp: { name: "Breathing Bamboo Joint", line: "A hollow joint of bamboo that breathes in the old Cloudpeak cadence whenever nobody is listening." },
  bamboo_hollows_ink_paw_bear: { name: "First Elder’s Paw-Seal", line: "A pawprint of black sap pressed on bark, signed with all the gravity of a sect elder." },
  bamboo_hollows_ruin_scavenger: { name: "Grave-Robber’s Tally", line: "A grubby list of everything stolen from Cloudpeak, priced in coppers, with your old study at the top." },
  bamboo_hollows_mistweaver_moth: { name: "Wing of False Paths", line: "A moth wing that never sits still in the hand; look at it too long and the room doubles back." },
  bamboo_hollows_husk_sentinel: { name: "Loyal Disciple’s Name Slip", line: "A paper slip from a puppet’s chest, bearing the name of a disciple you almost, almost remember." },
  bamboo_hollows_greytail_fox: { name: "Grey-Tail Brush", line: "A tail-tip of grey fur that sheds a little fog whenever it is set down near a stranger." },
  bamboo_hollows_withered_shade: { name: "Roll-Call Tag of Wen Shu", line: "A wooden tag bearing her name, damp at dawn and dusk as if someone had just been crying over it." },
  bamboo_hollows_ironclaw_fox: { name: "Matriarch’s Iron Claw", line: "A claw of living iron, grown from Cloudpeak’s gnawed fittings; the fog lifts a little wherever it is laid." },

  // Misty Thickets
  misty_thickets_fog_hare: { name: "Tournament Hare’s Foot", line: "A green-tinged hind foot, lucky for everyone except the saintess who will now never share that supper." },
  misty_thickets_dew_sprite: { name: "Lost Child’s Ribbon", line: "A faded ribbon the sprite was guarding, tied in a bow small enough for a child’s braid." },
  misty_thickets_quill_hog: { name: "Old Border Quill", line: "One quill stamped with a sliver of a lost valley map; the border it shows was never meant to move." },
  misty_thickets_fog_kite: { name: "Courier Kite’s Leg-Ring", line: "A tiny bronze ring from a kite’s leg, its message long gone, its errand still owed to the Script." },
  misty_thickets_greenscarf_bandit: { name: "Lucky Green Scarf", line: "A scarf dyed with powdered antler for luck, which, judging by its last owner, was badly measured." },
  misty_thickets_weeping_banyan: { name: "Weeping Face-Knot", line: "A knot of banyan wood shaped like a sleeping face, wet with fog however long it sits by the fire." },
  misty_thickets_sword_washer: { name: "Cracked Sect Jade", line: "His sect jade, cracked clean through, still polished every dawn by a man the jade no longer recognised." },
  misty_thickets_jade_stag: { name: "Debt-Paying Tine", line: "A tine of green jade that always swings to point at Cloudpeak, like a debtor glancing at the door." },
  misty_thickets_shrine_lion: { name: "Moss-Grown Lion Eye", line: "A moss-grown stone eye that sometimes blinks, and once, in an empty room, whispered ‘Welcome home.’" },
  misty_thickets_antler_king: { name: "Spearhead in the Crown", line: "The bronze spearhead you drew from a fawn’s side long ago, worn ever since in the Antler-King’s crown." },

  // Ironback Ravine
  ironback_ravine_pebble_skink: { name: "Half-Ground Pebble Scale", line: "A pebble scale ground half to powder; somebody meant to bathe in it, and was wise enough to stop." },
  ironback_ravine_razorwing_swift: { name: "Razor-Edged Pinion", line: "A wing feather with an edge like a razor, polished bright by ten thousand years of the same patrol." },
  ironback_ravine_rattle_pangolin: { name: "Scratched Miners’ Roll", line: "The jade slip the old pangolin slept around, its miners’ names scratched out by claws, not a brush." },
  ironback_ravine_rockslide_echo: { name: "Empty Offering Jar", line: "A miner’s wine jar, empty for centuries, that rattles with gravel whenever rain is coming." },
  ironback_ravine_broken_sabre: { name: "Broken-Sabre Hilt", line: "Half a sabre, its grip worn to the shape of a hand that ached every single morning." },
  ironback_ravine_slag_monitor: { name: "Branded Slag Plate", line: "A plate of slag-hardened hide branded with a sect character, which you read aloud before you mean to." },
  ironback_ravine_quarry_ox: { name: "Forge Elder’s Seal", line: "The talisman from the ox’s brass skull, sealed in a name the world forgot and your hand did not." },
  ironback_ravine_ironback_boar: { name: "Tusk War-Whistle", line: "A tusk hollowed by some long-dead handler into a whistle; the herd lifts its heads when you test it." },
  ironback_ravine_gravecrag_ghoul: { name: "Miner’s Shift Token", line: "An iron shift-token clutched in a shale hand, still due back at a gate that was buried with him." },
  ironback_ravine_mountain_splitter: { name: "Honour Guard’s Stirrup", line: "A rusted stirrup bearing Cloudpeak’s crest, kept ten thousand years by a line of boars for one rider’s foot." },

  // Blood-Lotus Marshes
  lotus_marshes_steam_toad: { name: "Doorman Toad’s Bell", line: "A tiny brass bell from the bathhouse toad’s line, which rings only for visitors it disapproves of." },
  lotus_marshes_blood_crow: { name: "Remembering Crow’s Eye", line: "A dried crow’s eye that, held to a lamp, shows a young man in white before a burning mountain." },
  lotus_marshes_will_lantern: { name: "Wick on a Golden Line", line: "A guttered wick on a strand of gold that runs up past the ceiling and stops nowhere you can find." },
  lotus_marshes_mire_leech: { name: "Pickled Leech Halves", line: "A leech pickled in salt in two neat halves, both of which, on certain nights, still reach for the other." },
  lotus_marshes_drowned_ferryman: { name: "Sunken Fare-Purse", line: "A sodden fare-purse holding every coin paid that night, and room for one more its owner means to collect." },
  lotus_marshes_peach_acolyte: { name: "Steel-Ribbed Peach Fan", line: "A pink fan with steel ribs and a dedication to ‘the true heir’, rewritten in four different hands." },
  lotus_marshes_bloodcrest_heron: { name: "Soaked Heron Crest", line: "A crest-plume gone deep red from years of soaking, smelling faintly of hot springs and old stone." },
  lotus_marshes_rotjaw_crocodile: { name: "Ring from the Rot-Jaw’s Belly", line: "A spatial ring from a crocodile’s belly, whose ancient soul is now trying very hard to impress you instead." },
  lotus_marshes_crow_mother: { name: "Ever-Open Third Eye", line: "A red third eye, still open, that turns slowly in its jar to keep you in view." },
  lotus_marshes_nine_petal_lotus: { name: "Petal of the Crimson Eclipse", line: "A crimson petal inked with a scrap of the Script, in a language that bleeds onto your fingers." },

  // Cold-Iron Caverns
  coldiron_caverns_lantern_bat: { name: "Lantern-Eyed Skull", line: "A tiny skull whose empty sockets still glow faintly, humming the golems’ old recognition-pulse." },
  coldiron_caverns_quartzback_crawler: { name: "Shell of the Last Order", line: "A quartz shell worn by endless drill into one seal-character, which reads, simply, ‘Hold.’" },
  coldiron_caverns_ore_sprite: { name: "Homesick Ore Nugget", line: "A nugget of living ore shaped like a sword-hilt, which hums and curls toward your palm like a cat." },
  coldiron_caverns_cave_wyrmling: { name: "Warm Eggshell Shard", line: "A shard of pale eggshell, still warm in a cavern where nothing is, dreaming of the south." },
  coldiron_caverns_miner_revenant: { name: "Ice-Welded Miner’s Glove", line: "A leather glove frozen to the shape of a pick-handle, which flexes, now and then, to the rhythm of the shift." },
  coldiron_caverns_black_lamp: { name: "Lightless Smuggler’s Lamp", line: "A lamp shuttered so tight it has never shone, smelling of soot and other people’s heartstones." },
  coldiron_caverns_spear_centipede: { name: "Miners’ Guild Badge", line: "A little bronze pick from the old miners’ guild; centipedes overhead politely stay where they are." },
  coldiron_caverns_sentry_golem: { name: "Sentry’s Signed Pauldron", line: "A cold-iron pauldron carved in your own old hand: ‘Let no one take what is kept here.’" },
  coldiron_caverns_old_silt_coil: { name: "Promise-Kept Scale", line: "A pale scale gone soft with age, glowing faintly from the thieves it swallowed while it kept its word." },
  coldiron_caverns_frost_golem: { name: "Rime of the Kneeling Sentinel", line: "A crust of frost that never melts, fallen from the great golem in the moment it knelt to you." },

  // Frostveil Steppe
  frostveil_steppe_rime_ptarmigan: { name: "Upward-Falling Feather", line: "A rime-white feather that drifts upward when let fall, which Frostveil scouts would call a very bad sign." },
  frostveil_steppe_frostfang_runner: { name: "Runner’s Never-Warm Fang", line: "A young wolf’s fang that stays cold in a closed fist, as if it were still out running." },
  frostveil_steppe_whiteout_wraith: { name: "Frozen Soldier’s Charm", line: "A soldier’s ivory luck-charm, carved with a name, a banner and the wrong side of the war." },
  frostveil_steppe_rimehorn_aurochs: { name: "Circle-Keeper’s Horn", line: "A horn-tip rimed in ice that refuses to thaw, worn smooth by ten thousand years of keeping a circle." },
  frostveil_steppe_deserter: { name: "Scraped Rank Badge", line: "A deserter’s rank badge with the Queen’s crest scraped off, kept anyway, because it was all he had left." },
  frostveil_steppe_star_shard_icewalker: { name: "Star-Etched Splinter", line: "A splinter of fallen star etched with three characters of a seal, still trying to walk toward the centre." },
  frostveil_steppe_blizzard_shrike: { name: "White Wind Larder Spike", line: "An ice spike from a shrike’s larder, notched once for every gold-threaded thing it ever held." },
  frostveil_steppe_greatfang_wolf: { name: "Red Silk War-Braid", line: "A braid of red silk from an alpha’s ruff, unrotted, in a colour your old sect once flew." },
  frostveil_steppe_frozen_bannerman: { name: "Ever-Raised Banner Scrap", line: "A strip of the bannerman’s standard, stiff with ice, that rises on its own when there is no wind." },
  frostveil_steppe_white_calamity: { name: "Moon-Swallower’s Jade Fang", line: "A fang of white jade from the last war-hound of a lost kingdom, faithful at last to an old, familiar hand." },

  // Ashen Blade Wastes
  ashen_wastes_ash_vulture: { name: "Battlefield Pellet", line: "A coughed-up pellet of steel splinters from a dozen wars, still faintly warm and entirely without shame." },
  ashen_wastes_ash_ghoul: { name: "North-Pointing Finger Bone", line: "A grey finger-bone that, wherever you set it down, turns slowly to point at a nameless northern mound." },
  ashen_wastes_orphaned_blade: { name: "Tassel of the Unchosen", line: "A sword tassel of faded silk, left by a blade that wanted, very much, to be picked up." },
  ashen_wastes_ironmask_hound: { name: "War-Hound’s Collar Chip", line: "An ash-steel chip from a war-hound’s collar, stamped with an army’s signal for ‘the general is here’." },
  ashen_wastes_broken_banner: { name: "Thirteenth-Banner Map", line: "A hand-drawn map of every buried armoury, marked with a thirteenth banner that does not exist yet." },
  ashen_wastes_cinderscale_drake: { name: "Cavalry Barding Buckle", line: "A rusted barding buckle, too hot to hold on summer days, from a mount that still dreams of the Trench." },
  ashen_wastes_siege_mantis: { name: "Back-Door Engine Talisman", line: "A bronze engine-talisman bearing the single shutdown character you wrote as a joke, ten thousand years too early." },
  ashen_wastes_cinder_howl: { name: "Ember That Howls", line: "A coal that will not go out and, in a strong wind, whispers ‘Chi Yue’ in a voice of burning grass." },
  ashen_wastes_blood_trial_revenant: { name: "Sash of the Ninety-Nine", line: "A Dugu clan sash, dyed red twice over, numbered one of ninety-nine in a hand that did not care." },
  ashen_wastes_unburied_marshal: { name: "Unburied Marshal’s Seal", line: "The bronze command seal of ten thousand graves; when you lift it, somewhere under the ash an army stands." },
};
