// Collection Log trophies for the hunting grounds in zonesB.ts: one keepsake per creature (rare drop).
import type { TrophyDef } from "./types";

export const TROPHIES_B: Record<string, TrophyDef> = {
  // Crimson Wyrm Trench
  wyrm_trench_cinder_salamander: { name: "Salamander Ember-Pearl", line: "A coal it swallowed young and never spat out, still warm enough to toast a dumpling on." },
  wyrm_trench_slag_imp: { name: "The Imp’s Last Theft", line: "A bronze Cloudpeak token prised from a slag claw, stamped with a name only you still remember." },
  wyrm_trench_magma_golem: { name: "Golem-Heart Spearhead", line: "A pitted spearhead from some forgotten war, the seed the trench grew a whole walking furnace around." },
  wyrm_trench_ember_wyrmling: { name: "Soft Red Hatchling Scale", line: "Shed from a wyrmling’s belly, still soft enough to fold and warm enough to sleep against." },
  wyrm_trench_cinder_wraith: { name: "Ash-Miner’s Iron Collar", line: "An iron collar from the burned slave pits, unlocked at last; the ash inside still smells of wine." },
  wyrm_trench_lava_drake: { name: "Blackened Gate-Seal Chip", line: "A chip of the southern gate, where a drake nested on Cloudpeak’s seal as if keeping it warm." },
  wyrm_trench_heart_eater: { name: "Renegade’s Scorched Prophecy", line: "A scorched page promising godhood to the wyrm-heart’s eater, addressed to a man who never came." },
  wyrm_trench_pyre_fiend: { name: "Half-Melted Tribunal Seal", line: "Pried from the fiend’s furnace-chest: the Upper Tribunal’s seal, melted just enough to deny everything." },
  wyrm_trench_ashwing_matriarch: { name: "Scripture Case in Your Hand", line: "Still warm from her belly, the sealed case holds a fire manual written in a hand you know: yours." },
  wyrm_trench_huoluan: { name: "Huoluan’s Unridden Saddle", line: "Heaven forged it for a war-god who never came; after eight hundred years of waiting, Huoluan let you carry it out." },

  // The Abyss Underways
  abyss_underways_silk_crawler: { name: "Violet Crawler’s Gauze", line: "A bolt of upper-gallery silk, fine as court gauze, and strongest where someone once panicked in it." },
  abyss_underways_lantern_moth: { name: "Guttered Lantern Wing", line: "A pale wing that still glows faintly for someone the whole world has finished forgetting." },
  abyss_underways_fox_phantasm: { name: "Thread of Unravelled Foxfire", line: "The last strand of a dying clan’s illusion, still hiding a child who escaped long ago." },
  abyss_underways_nether_hound: { name: "Sentence-Name Collar Tag", line: "Every pup is named for a sentence carried out; this worn tag names one that is still pending." },
  abyss_underways_altar_husk: { name: "Chiselled Altar Spout", line: "A red-stone spout copied line for line from a written miracle, still dripping into anything warm." },
  abyss_underways_widow_spinner: { name: "Listening-Thread Spool", line: "A spool of web from the hanging halls; hold it to your ear and the Velvet Court gossips." },
  abyss_underways_velvet_assassin: { name: "Mask from the Unmasking Feast", line: "A lacquered mask kept for a restoration the Script cancelled; it still smiles politely at the dark." },
  abyss_underways_nether_marquis: { name: "Treaty-Script Signet", line: "The seal of the first empress’s treaty; her face is worn away, but the eyes look like yours." },
  abyss_underways_nine_mirror_vixen: { name: "Shard of the Ninth Mirror", line: "A sliver of silver fox-fire that shows a corridor behind you, where someone small is still hiding." },
  abyss_underways_yinsi: { name: "Spindle of Stolen Fates", line: "Yinsi’s own spindle, wound with centuries of the Script’s stolen thread: gold, red, grey and black." },

  // Thunder Roc Peaks
  roc_peaks_thunderhorn_ibex: { name: "Spiral Spark-Horn", line: "A cracked spiral horn that turns to face Cloudpeak at dusk, however you set it down." },
  roc_peaks_squall_sprite: { name: "Bottled Squall", line: "A stoppered flask holding one small, stupid Correction, still buzzing at the glass and still aimed at you." },
  roc_peaks_roc_fledgling: { name: "Nestling’s First Pinion", line: "A stubby flight-feather that never learned to carry lightning, though it crackles when tucked in a sleeve." },
  roc_peaks_rod_sentinel: { name: "Iron Verdict Glyph", line: "One iron character chipped from a marker-stone’s inscription; it hums, the way the pillars do when you pass." },
  roc_peaks_stormcaller_ascetic: { name: "Scorched Thunder Sutra", line: "A sutra page for the hundredth bolt, burned through ninety-nine times by pilgrims who were not Jiang Wuya." },
  roc_peaks_lightning_qilin: { name: "Blue-Fire Hoofprint Stone", line: "A slab of pass-stone with a hoofprint still burning blue, pointing away from Heaven’s road." },
  roc_peaks_tribulation_remnant: { name: "Shard of a Nameless Blade", line: "A sliver of a woman’s broken sword, left inside the lightning; its black thread ends at a Cloudpeak seal." },
  roc_peaks_thunder_roc: { name: "Torn Sky-Rider Contract", line: "A hire contract shredded in a roc’s talons; payment, three baskets of Citadel spirit-fruit, firmly refused." },
  roc_peaks_tribunal_skyrider: { name: "Cracked Oath-Slip", line: "A jade oath-slip that split on the night its rider began to doubt; the Tribunal has not missed it yet." },
  roc_peaks_kunlei: { name: "Ancestor’s Hatching Shell", line: "Ten thousand years in its nest, Kunlei kept the shell it hatched from, and laid it before you with head bowed." },

  // The Sea of Clouds
  cloud_sea_cloud_skate: { name: "Rain-Salted Skate Fin", line: "A dried fin from beneath the Verdict Stair; it tastes of rain, and faintly of old sentences." },
  cloud_sea_heavenly_hound: { name: "Silver Hackle Tuft", line: "A tuft of white-fire hackle that still rises and growls, very softly, whenever you walk into a room." },
  cloud_sea_verdict_sentinel: { name: "Blank Verdict Scroll", line: "A white-jade scroll whose verdict against Cloudpeak was chiselled away; the blank turns, slowly, to follow you." },
  cloud_sea_drowned_petitioner: { name: "Petition Nobody Read", line: "A rain-soft appeal that climbed a thousand steps and fell unread; you read it, and it finally rested." },
  cloud_sea_sky_heron: { name: "Heron’s Empty Letter-Tube", line: "Worn smooth by three thousand evenings of carrying nothing at all to an empty tower." },
  cloud_sea_silver_mask: { name: "Split Silver Mask", line: "One-eyed silver, cast from a face in the Script, and split down the middle the day its wearer knelt." },
  cloud_sea_cloud_serpent: { name: "Serpent’s Horn-Stump", line: "The sawn stump where a dragon’s horn once grew; on the Tribunal’s wall, its other half is weeping." },
  cloud_sea_cloud_wall_celestial: { name: "Shard of Rampart Light", line: "A piece of a shield that obeyed one law, ‘None shall rise uninvited’, and has now forgotten it." },
  cloud_sea_hound_lord: { name: "Chain from the Empty Kennel", line: "A length of chain from Cang’s empty kennel, bitten bright at one link where something lonely chewed for centuries." },
  cloud_sea_taixu: { name: "Song-Pearl of Taixu", line: "Born in the breath the chains went slack, a fist-sized pearl that still hums the whale’s one song." },

  // Ruins of the Starfall Court
  starfall_ruins_comet_hare: { name: "Comet-Streaked Scut", line: "A silver scut that leaves a faint streak behind it, always pointing south toward a lamp in a window." },
  starfall_ruins_astrolabe_drone: { name: "Pointing Brass Needle", line: "A drone’s tracking needle, prised loose and still turning to point at you, whoever holds it." },
  starfall_ruins_star_boar: { name: "Starsteel Tusk-Tip", line: "A humming starsteel tusk-tip, worn blunt from a hundred feet of digging in one particular crater." },
  starfall_ruins_fallen_astrologer: { name: "Tattered Star-Robe Hem", line: "Stitched with a prophecy that stopped coming true; its owner begged you, at the end, to say what happens next." },
  starfall_ruins_nebula_wisp: { name: "Collapsed Nebula Kernel", line: "A cold, coloured kernel of a star never born; somewhere a mortal child is free because of it." },
  starfall_ruins_seven_star_crane: { name: "Dipper-Marked Quill", line: "A starsteel quill from the crane that carried Cloudpeak’s condemnation, still unwilling to settle on any page." },
  starfall_ruins_constellation_archer: { name: "Silver Line of the Archer", line: "The one silver line you redrew to unmake it; the Archer’s arrow still hangs above the Court, waiting." },
  starfall_ruins_leviathan_ray: { name: "Swatch of Tomorrow’s Sky", line: "A strip of ray-hide showing the heavens a thousand years on, with a clean gap where the Scribe signed." },
  starfall_ruins_stardrake: { name: "Star from the Drake’s Gullet", line: "Still burning in a knot of black scale: the chart-star that named Heaven’s Daughter, fraying from gold into grey." },
  starfall_ruins_mandate_orrery: { name: "The Scribe’s Outdated Plan", line: "From the desk at the Orrery’s heart: Heaven’s plan for this era, three chapters stale, smudged where your name was." },

  // Nine-Heavens Relic Ruins
  relic_ruins_bell_spirit: { name: "Silenced Bronze Clapper", line: "A bronze clapper stilled mid-toll; when you set it down it makes a small sound like thank you." },
  relic_ruins_ossuary_wyrmling: { name: "Hatchling Knucklebone", line: "A little dragon knucklebone that keeps creeping across the table, trying to remember where it fitted." },
  relic_ruins_guardian_lion: { name: "Lioness’s Stone Ball", line: "The ball from under a lioness’s paw, its founder’s name scratched out, exactly as yours once was." },
  relic_ruins_immortal_echo: { name: "Relic-Stone Imprint", line: "A sliver of pagoda stone still holding an immortal’s duelling stance, waiting for a rival dead for ages." },
  relic_ruins_phoenix_remnant: { name: "One True Phoenix Feather", line: "The single feather left in the grey ash, still warm, still waiting for a fire hot enough." },
  relic_ruins_tomb_guard: { name: "Untied Oath-Knot", line: "A knotted cord that held a dead guard upright for forty thousand years, untied at last and limp with relief." },
  relic_ruins_war_god_echo: { name: "Echo-Column Banner Strip", line: "A strip of the Echo’s banner, inked with the arrogance and the march, and nothing at all of why." },
  relic_ruins_remnant_dragon: { name: "Grave-Dragon Whisker", line: "A long grey whisker that stirs toward you as the old dragon did, still trying to place your scent." },
  relic_ruins_exiled_genius_echo: { name: "The Cracked Ghost-Ring", line: "The ink-and-ash ring split when the Echo fell; the old man inside still wonders who writes the next one." },
  relic_ruins_three_crowned_revenant: { name: "Ember of Cloudpeak’s Burning", line: "Carried ten thousand years inside a Monarch’s crown: the coal your third disciple lit Cloudpeak with, still burning." },

  // The Unwritten Edge
  unwritten_edge_ink_blot: { name: "Bottled Slip of the Pen", line: "A slip of the Scribe’s pen that sulks in its jar, until you write it a name and it is only ink." },
  unwritten_edge_margin_crawler: { name: "Crawler’s Margin Note", line: "A crumbling paper shell bearing the note it once was, ‘He will refuse again’, dated ten thousand years ago." },
  unwritten_edge_wanderer_echo: { name: "The Wanderer’s Crossed List", line: "Every heroine the Script promised him, each name struck through by her own hand, not the Scribe’s." },
  unwritten_edge_correction_warden: { name: "Warden’s Scarred Pauldron", line: "Red-lacquered armour still bearing a cut from your first life; the paper beneath remembers your sword." },
  unwritten_edge_half_written_beast: { name: "Half a Tiger’s Sentence", line: "The torn-off line that was this beast’s hindquarters: “and then it,” with nothing after." },
  unwritten_edge_saint_son_echo: { name: "Gauntlet of the Saint-Son", line: "The Echo’s shining gauntlet, its palm worn bare from being read for an ending that was never written." },
  unwritten_edge_erasure_moth: { name: "Scrap of Cloudpeak’s Register", line: "Half digested by a paper moth: a page of Cloudpeak’s register, bearing names the whole world forgot." },
  unwritten_edge_discarded_villain: { name: "The Draft’s Folded Question", line: "Folded in a black-and-gold sleeve, one word in a hand nearly like yours, asked of every other draft: why." },
  unwritten_edge_proofreader: { name: "Proofreader’s Severed Arm", line: "One brass arm, still twitching to correct you; its red brush once struck out the draft where you were the hero." },
  unwritten_edge_last_correction: { name: "Writ of the Last Correction", line: "Your first-life sentence in Heaven’s red ink, now so stammered it no longer knows whom it condemns." },
};
