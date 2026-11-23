# Gemini brief: painted places (the fourteen regions, secret realms, domains and more)

Hello Gemini! This is a standalone brief: you don't need the game's code. Everything you need is in this zip.
Please send your work back as zips with the same folder layout (see “What to deliver”). There are
**221 pictures** below; they can come over many batches, in the order of the parts.

> Generated from the game data by `scripts/places-brief.ts`; ids and names are exact. Pictures that already exist are not listed.

## The game in one paragraph
*Sovereign of the Fated Dao* is a cosy-but-scheming xianxia idle game. The player is **Mo Xuanye**, a legendary
sect founder reborn in a weak mortal body among the ruins of Cloudpeak Sect. He rebuilds the sect, cultivates
through the realms, hunts spirit beasts, gathers materials, sends companions into secret realms and conquers the
ten domains of the Nine Provinces. The world has **fourteen regions**, one per realm of power, from a bamboo
hollow below the sect to the edge of the Heavenly Script. Each region is a hunting ground and also where the
crafts gather: its ore seam, its timber, its herbs, its waters and its beasts. Right now many of these places are only a name and a line of text in the
game. We want each one to feel like a real place you could walk into.

## Style (all parts)
Chinese **ink-wash painting** (shuimo, shan-shui) on warm rice paper, touched by xianxia magic, in the same
hand as the references in `references/` (the world map painting and the painted creatures):
- Black ink in 3–4 greys, confident brush strokes, dry-brush texture, mist that fades into the paper.
- Accent colours used sparingly: **vermilion** `#b4322a`, **gold** `#c9a227` (embers, lanterns, stardust),
  **jade** `#3f7d63` for plants, water and jade. A place may carry its own light accent (frost blue, violet void,
  crimson lava) as long as the painting stays mostly ink.
- Elegant and a little eerie, never cartoonish, not 3D, not photo-real, not anime cel-shading.
- **No text, letters, seals, stamps, signatures, frames, borders or watermarks.** The game adds its own lettering.

## Shapes
| Part | Shape | Size | Notes |
|---|---|---|---|
| A, C, D, E (places) | **landscape 16:9** | at least **1600 × 900** (bigger welcome) | Shown as a wide strip across a card, cropped to about 3:1 through the **middle**: keep the key shapes in the middle band; the top and bottom fifth may be cut. No people in the foreground (a tiny distant figure is fine). |
| B (creatures) | **square** | **1024 × 1024** | One creature, whole body, **facing left** (towards the hero), feet or base near the lower edge, **transparent background** (like the references). Must still read at 64 px: a strong silhouette. |
| F, G, H (spots, specialties, arts) | **square** | **1024 × 1024** | A small vignette of the place on paper, centred, fading out at the edges. Shown tiny (about 36 px) as a seal and larger in lists: one clear motif. |

PNG or WebP. We keep full quality; there is no size limit.

## Part A: the fourteen regions (World › Hunt and every gathering craft)
Fourteen regions, one per realm of power. They have only rough placeholder sketches now. Each painting is
used in three places: as the hunting ground (World › Hunt), and as the region heading on the Mining, Logging,
Foraging, Fishing and Hunting craft pages. So paint the whole region, not one spot: its terrain, weather and
light, the sense of danger, and room for what is found there (listed under each region in Part B: the ore
seam in a cliff, a grove, a lake or river, the herb ledges, beast tracks). Creatures only in the distance or
as shadows and tracks. Files: `zones/<id>.webp`, listed under each region in Part B.

## Part B: each region and its creatures
Each ground has ten creatures (an elite and a guardian among them). **110** still need a picture.
Please deliver **whole regions** (the painting and all its creatures together) so a region goes into the game complete.

### 1. The Bamboo Hollows: Mist and green shadow below the ruins of Cloudpeak
*Below the burned terraces of Cloudpeak, a sea of bamboo has grown over ten thousand years of silence. Fog pools in its hollows like milk in a bowl, and the mist foxes who rule it shed fangs the way trees shed leaves; everything that dies here has one caught in its fur or its pockets. Every hunter Cloudpeak ever trained took their first blood in these hollows.*

- **Also in this region** (one painting serves them all): Spirit Copper Seam (mining: Spirit Copper Ore); Cloudpeak Bamboo Grove (woodcutting: Cloudpeak Bamboo); Misty Meadow (herb foraging: Morning Dew Grass); Clearbrook Shallows (spirit fishing: Silver Spirit Minnow); Misty Valley Spirit Beasts (beast trapping: Spirit Beast Hide).
- **Painting:** `zones/bamboo_hollows.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/bamboo_hollows_silver_kit.webp` | Silver-Plumed Bamboo Kit | Thief of Shiny Stones (beast) | A silver-furred fox kit no longer than a forearm, forever stealing fallen spirit grass and river stones and stuffing them into hollow bamboo. Herb-disciples call it a lucky omen. It bites anyway when cornered, and its milk-teeth are already the start of a mist-fox fang. |
| `creatures/bamboo_hollows_jade_ring_viper.webp` | Jade-Ring Bamboo Viper | The Green Lash (beast) | A slender green viper striped with pale rings, almost invisible against the bamboo. Its venom numbs rather than kills, which is how it swallows prey larger than its own head. Mortal woodcutters fear it more than any fox. |
| `creatures/bamboo_hollows_hollow_wisp.webp` | Hollow-Stalk Wisp | Breath in the Bamboo (spirit) | A pale flicker that lives inside hollow bamboo and whistles when the wind passes through. Blades pass through it like smoke. A simple sealing talisman or a palm of focused Qi disperses it. |
| `creatures/bamboo_hollows_ink_paw_bear.webp` | Ink-Pawed Bamboo Bear | Glutton of the Shoots (beast) | A round, black-and-white bear that eats its weight in spirit bamboo shoots each day and resents any interruption. It looks soft. It is not: one swipe of its ink-dark paws snaps a sapling and a ribcage alike. |
| `creatures/bamboo_hollows_husk_sentinel.webp` | Bamboo-Husk Sentinel | Sparring Puppet of a Dead Sect (construct) | A man-sized training puppet of lashed bamboo and talisman paper, still walking its patrol through the hollows. It strikes in the stiff forms of an old sparring manual. Flying swords catch in its lattice; a spell that burns the talisman paper drops it like a cut string. |
| `creatures/bamboo_hollows_greytail_fox.webp` | Grey-Tail Mist Fox | Hunter in the Fog (beast) | A grown mist fox, lean and grey, that hunts by wrapping prey in fog and striking from three directions at once. Two of the three are illusions. Its fangs are the prize of the hollows. |

### 2. The Misty Thickets: Fog-bound valley trails toward Azure Mist
*Past the bamboo sea the land falls into a valley of thorn, cedar and endless fog: the old road to Azure Mist Spirit Valley. The jade stags shed their antlers here each autumn, and everything in the thickets gnaws them for the Qi locked inside. Bandits, sprites and disgraced swordsmen hunt the same trails, and the fog hides them all.*

- **Also in this region** (one painting serves them all): Frost-Mist Cold Iron Vein (mining: Cold Iron Ore); Black Ironwood Ridge (woodcutting: Black Ironwood); Bamboo Shade Hollow (herb foraging: Cloudcap Mushroom); Jade Carp Pond (spirit fishing: Jade Carp); Iron-Back Beast Ravine (beast trapping: Demon-Beast Core).
- **Painting:** `zones/misty_thickets.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/misty_thickets_fog_hare.webp` | Fog-Hopper Hare | Gone Before the Grass Bends (beast) | A long-eared grey hare that leaps from fog bank to fog bank, vanishing between bounds. It is mostly harmless, apart from hind legs that can crack a shin. Valley cooks prize it above chicken. |
| `creatures/misty_thickets_dew_sprite.webp` | Dewdrop Mist Sprite | Giggle in the Fog (spirit) | A tiny figure of condensed fog with dew-bead eyes, which giggles, pinches and steals. Swords pass straight through it; a talisman pops it like a soap bubble. It reforms by next morning, a little sulkier. |
| `creatures/misty_thickets_quill_hog.webp` | Needle-Quill Thicket Hog | Bristle of the Undergrowth (beast) | A squat hog covered in brown quills as long as chopsticks, which it rattles before it charges. A sword swung at it meets a pincushion. Flying swords slip in between the quills. |
| `creatures/misty_thickets_fog_kite.webp` | Grey Fog Kite | Shadow on the Mist (beast) | A grey raptor with a wingspan wider than a man is tall, which hunts by diving out of the fog. Its talons can lift a goat. It strikes once and climbs away before a blade can answer. |
| `creatures/misty_thickets_greenscarf_bandit.webp` | Green-Scarf Bandit | Toll-Taker of the Valley Road (cultivator) | A Qi Condensation bandit in a green scarf who collects 'road tolls' from travellers bound for Azure Mist with a rusted sabre. He fights dirty and runs early. Most of the brotherhood are failed disciples of minor sects. |
| `creatures/misty_thickets_weeping_banyan.webp` | Weeping Fog Banyan | The Tree That Swallows Travellers (spirit) | A banyan spirit whose hanging roots drip fog and seize anything that walks beneath them. Its trunk is crowded with knots that look like faces. Flying swords tangle in its roots; fire talismans and sealing spells make it let go. |
| `creatures/misty_thickets_sword_washer.webp` | Disgraced Sword-Washer | Outcast of Azure Peak (cultivator) | A former Azure Peak outer disciple, expelled for losing a duel he was always meant to lose. He haunts the thickets with a beautifully kept sword and a terrible temper. His parries turn most blades; spellcraft slips past his guard. |
| `creatures/misty_thickets_jade_stag.webp` | Jade-Antlered Mist Stag | Crown of Green Light (beast) | A towering white stag whose antlers crystallise the forest's Wood Qi into translucent green jade. It is docile until hunted, then terrifying. Its antlers are the reason most hunters come here. |

### 3. Ironback Ravine: Where the mountain grows armour
*A wound in the hills where cold-iron veins break the surface and everything that lives there grows armour to match. Ironback boars plough the gravel, rock lizards bask on rust-red stone, and rogue disciples temper their bodies by fighting whatever the ravine produces. Every hunter leaves with hide-plates in the pack and bruises to the bone.*

- **Also in this region** (one painting serves them all): Spirit-Stone Vein (mining: Spirit Crystal); Resin-Pine Slope (woodcutting: Resin-Pine Amber); Cliffside Ginseng Ledge (herb foraging: Cliff Spirit Ginseng); Mist Lake (spirit fishing: Mist Lake Eel); Frost Wolf Steppe (beast trapping: Frost Wolf Pelt).
- **Painting:** `zones/ironback_ravine.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/ironback_ravine_pebble_skink.webp` | Pebble-Back Skink | Stone That Bites (beast) | A fat lizard with a back of fused pebbles, indistinguishable from the scree until it bites an ankle. Its belly is soft. Every novice's first lesson in the ravine is to look down. |
| `creatures/ironback_ravine_razorwing_swift.webp` | Razorwing Swift | Sparks on the Cliff (beast) | A small grey swift whose wing-edges are lined with iron-hard feathers. Flocks pour through the ravine in shrieking curtains that cut exposed skin. Far too fast for a blade; a flying sword can follow them. |
| `creatures/ironback_ravine_rattle_pangolin.webp` | Rattle-Scale Pangolin | The Rolling Fortress (beast) | A pangolin the size of a hound, its overlapping scales thick as roof tiles. Threatened, it rolls into a ball and comes downhill at you. Flying swords skate off its plates; a heavy blade can crack them. |
| `creatures/ironback_ravine_rockslide_echo.webp` | Rockslide Echo | Voice Under the Scree (spirit) | A spirit of dust and grinding stone that rises wherever a rockslide once buried someone. It howls with the voices of the dead and throws rubble. Blades pass through the dust; spellcraft scatters it. |
| `creatures/ironback_ravine_broken_sabre.webp` | Broken-Sabre Rogue | Body-Tempering Renegade (cultivator) | A renegade disciple who stole a body-tempering manual and fled to the ravine to finish it alone. His skin is grey and hard as boiled leather, and blades bounce off it. He is slow, though, and a flying sword can keep its distance. |
| `creatures/ironback_ravine_slag_monitor.webp` | Slag-Tongue Rock Monitor | Basker on the Hot Stones (beast) | A monitor lizard the length of a cart, whose forked tongue drips molten slag. It basks on rocks warmed from below by something deep in the ravine. Its stone-grey hide grounds stray Qi, so spells weaken against it; a blade does the job. |
| `creatures/ironback_ravine_quarry_ox.webp` | Rusted Quarry Ox | Hauler of a Dead Mine (construct) | A bronze-and-iron ox construct built to haul ore carts, still walking the ravine's old rail grooves alone. It charges anything on its tracks. Flying swords ring off its hull; spellcraft unbinds its engine-talisman. |
| `creatures/ironback_ravine_ironback_boar.webp` | Ironback Boar | Bull of the Gravel (beast) | A boar as heavy as an ox, its back armoured in plates of iron-hard hide. It charges straight through rock walls. Its plates are the ravine's most prized material. |

### 4. The Blood-Lotus Marshes: Steam and crimson water below the Gorge
*Below the hot springs of Crimson Lotus Gorge the water runs warm, red and shallow, and blood-lotus grows in carpets that smell of honey and rot. Three-eyed crows nest in the reeds and shed their crimson plumes over everything that dies, and the drowned do not always stay drowned. Travellers to the Gorge come here for herbs and pearls, and learn to fear the lanterns at dusk.*

- **Also in this region** (one painting serves them all): Astral Starsteel Crater (mining: Astral Starsteel); Thunder-Peach Sanctuary (woodcutting: Thunder-Peach Wood); Frost Lotus Marsh (herb foraging: Frost Lotus); Thunder River Rapids (spirit fishing: Thunder Sturgeon); Crimson Wyrm Gorge (beast trapping: Crimson Wyrm Scale).
- **Painting:** `zones/lotus_marshes.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/lotus_marshes_steam_toad.webp` | Scalding Steam Toad | Bellows of the Shallows (beast) | A warty red toad the size of a dog, which inflates its throat and spits jets of scalding steam. It sits in the hot shallows all day, too lazy to chase anything. Its legs are a Gorge delicacy. |
| `creatures/lotus_marshes_blood_crow.webp` | Three-Eyed Blood-Lotus Crow | Carrion Omen (beast) | A crimson-feathered crow with a third eye in its brow, flying in screaming flocks that feed on spilled Qi. Its shriek rattles the soul. Its tail-plumes are prized by talisman scribes for holding volatile fire-runes. |
| `creatures/lotus_marshes_will_lantern.webp` | Marsh Will-o'-Lantern | Light That Leads Astray (spirit) | A floating light like a paper lantern that bobs over the marsh at dusk, leading travellers into deep mud. Swords cut nothing but its glow. A sealing spell snuffs it. |
| `creatures/lotus_marshes_mire_leech.webp` | Red-Mud Mire Leech | Two Where There Was One (beast) | A leech as long as an arm, which lurks in warm red mud and latches onto anything that wades. Cut it in half and you have two leeches. Spell-fire or a frost talisman kills it properly. |
| `creatures/lotus_marshes_drowned_ferryman.webp` | Drowned Lantern-Bearer | Walker of the Sunken Causeway (undead) | A bloated corpse in a ferryman's straw cape, carrying a dead lantern along the sunken causeways. It drags its victims under to keep it company. Flying swords sink into its sodden flesh to little effect; exorcism spells drive it back into the water. |
| `creatures/lotus_marshes_peach_acolyte.webp` | Peach-Blossom Acolyte | Heir to a Borrowed Legacy (cultivator) | A handsome young cultivator in pink-trimmed robes, one of many self-proclaimed heirs to a legendary flower-reaper. He fights with charm-powder and a steel-ribbed fan. Up close he is much softer than he thinks. |
| `creatures/lotus_marshes_bloodcrest_heron.webp` | Blood-Crest Marsh Heron | Spear of the Reeds (beast) | A crimson-crested heron taller than a man, which spears fish and frogs with a beak like a lance. It strikes from perfect stillness and takes wing at the first glint of a blade. Flying swords catch it in the air. |
| `creatures/lotus_marshes_rotjaw_crocodile.webp` | Rot-Jaw Mud Crocodile | The Log That Wasn't (beast) | A crocodile as long as a boat, its hide caked in red mud and blood-lotus roots. It lies like a log in the shallows for days. Its armoured back turns flying swords; a blade in its soft throat ends it. |

### 5. The Cold-Iron Caverns: Old quarries in the mountain's frozen heart
*Under the mountains between Cloudpeak and the Jade Metropolis runs a maze of frozen quarries, cut ten thousand years ago and never closed. Cold-iron veins glitter in the dark, ore spirits drift through solid stone, and golems raised by a forgotten order still guard halls nobody visits. Every guardian here was built around a heartstone, and every smuggler in the Metropolis wants one.*

- **Also in this region** (one painting serves them all): Cinnabar Deep (mining: Cinnabar Ore); Ghost Willow Marsh (woodcutting: Ghost Willow Bough); Flame Lily Crater (herb foraging: Crater Flame Lily); Frost Abyss Lake (spirit fishing: Frostfin); Thunder Roc Cliffs (beast trapping: Thunder Roc Feather).
- **Painting:** `zones/coldiron_caverns.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/coldiron_caverns_lantern_bat.webp` | Lantern-Eye Cave Bat | Blink in the Dark (beast) | A pale cave bat whose eyes glow like twin lanterns, roosting in swarms on the frozen ceilings. It dives at warm bodies to drink a little blood and Qi. Swift and erratic, it is best met with a flying sword. |
| `creatures/coldiron_caverns_quartzback_crawler.webp` | Quartzback Crawler | Crystal on Legs (beast) | A crab-like creature with a shell of spirit quartz, scuttling along the cavern walls. It pinches hard and hides in crevices. Beneath the quartz its joints are soft, and a blade finds them. |
| `creatures/coldiron_caverns_ore_sprite.webp` | Wandering Ore Sprite | Spark in the Vein (spirit) | A spirit of living ore that drifts through solid rock and surfaces as a glittering, half-formed figure. It hurls shards of iron and flees back into the walls. Blades scrape off it; spellcraft pins it in place. |
| `creatures/coldiron_caverns_cave_wyrmling.webp` | Pale Cave Wyrmling | Blind Child of the Deep (dragon) | A blind, pale wyrmling the length of a horse, with stubby wings it will never use and a mouth full of needles. It hunts by tremor and shrugs off spells with the stubborn Qi of all dragons. A blade does the work. |
| `creatures/coldiron_caverns_miner_revenant.webp` | Cold-Iron Miner's Revenant | Swings Until the Shift Ends (undead) | A frozen corpse in a miner's leather apron, still swinging a pick against the walls. It attacks anyone who interrupts its shift. Its frozen flesh is dense enough to stop a flying sword; spells thaw the corpse-Qi that drives it. |
| `creatures/coldiron_caverns_black_lamp.webp` | Black-Lamp Smuggler | Ore-Thief of the Jade Metropolis (cultivator) | A smuggler in a soot-blackened mask, carrying a lamp shuttered to show no light. Black-Lamp crews mine the caverns without licence and sell heartstones through back rooms of the Metropolis auctions. They fight with knives and explosive talismans, and run when it goes badly. |
| `creatures/coldiron_caverns_spear_centipede.webp` | Hanging Spear Centipede | Stalactite That Strikes (beast) | A centipede longer than a dragon boat, armoured in grey plates, which hangs from the cave roof disguised as a stalactite and drops onto its prey. Its plates turn aside flying swords. Its legs are flesh, and a blade severs them. |
| `creatures/coldiron_caverns_sentry_golem.webp` | Cold-Iron Sentry Golem | Watcher of the Sealed Halls (construct) | A golem of cold iron and quartz, taller than a gate, which stands motionless until something crosses its line. Then it does not stop. Blades only notch it; spellcraft cracks the seal-script around its heartstone. |

### 6. The Frostveil Steppe: White grass, broken stars and endless wind
*North of the passes the land opens into a white steppe under the broken sky of the Frostveil Shattered Star Domain, where star-fragments lie half-buried in the snow. Frost wolves run the plains in packs, ice wraiths ride the blizzards, and deserters from the Snow Queen's purges hide in the drifts. The cold here is a living thing, and it is patient.*

- **Also in this region** (one painting serves them all): Nine-Heavens Dragon Vein (mining: Nine-Heavens Jade); Immortal Mulberry Canopy (woodcutting: Immortal Mulberry); Snow Lotus Peak (herb foraging: Peak Snow Lotus); Dragon-Gate Falls (spirit fishing: Dragon-Gate Koi); Qilin Highlands (beast trapping: Qilin Horn).
- **Painting:** `zones/frostveil_steppe.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/frostveil_steppe_rime_ptarmigan.webp` | Rime Ptarmigan | Snow That Takes Flight (beast) | A white grouse with feathers of frozen rime, bursting from the snow in thunderous flocks. Its wings fling shards of ice. Its flesh is the steppe's most common meal. |
| `creatures/frostveil_steppe_frostfang_runner.webp` | Frostfang Runner | Young Wolf of the Pack (beast) | A young frost wolf, white-furred and long-legged, with ivory fangs that never warm. It runs in packs of a dozen and hunts anything that falls behind. Its pelt is the steppe's currency. |
| `creatures/frostveil_steppe_whiteout_wraith.webp` | Whiteout Wraith | Rider of the Blizzard (undead) | A spectre of snow and old grief that rides the blizzards and freezes travellers solid with a touch. Blades cut through it like snowfall. Fire talismans and exorcism spells disperse it. |
| `creatures/frostveil_steppe_rimehorn_aurochs.webp` | Rime-Horn Aurochs | Thunder Across the Snow (beast) | A massive shaggy aurochs with horns rimed in permanent ice, roaming the steppe in herds of hundreds. Its thick wool swallows flying swords. A blade to the neck brings it down. |
| `creatures/frostveil_steppe_deserter.webp` | Frostveil Deserter | Exile of the Purge (cultivator) | A Golden Core soldier who fled during the Snow Queen's purge of her treacherous uncles and now hides in the drifts. Deserters fight with the desperation of the condemned. They are lightly armoured and quick on skis, and a flying sword can run them down. |
| `creatures/frostveil_steppe_star_shard_icewalker.webp` | Star-Shard Icewalker | Fragment of a Broken Sky (construct) | A figure of ice built around a fallen star-fragment, walking the steppe in perfectly straight lines and crushing whatever lies in its path. Flying swords shatter on its ice. Spellcraft disrupts the star-Qi that moves it. |
| `creatures/frostveil_steppe_blizzard_shrike.webp` | Blizzard Shrike | Butcher of the White Wind (beast) | A grey shrike the size of a hawk that impales its prey on spikes of ice it raises from the snow. Its cry calls blizzards. It flies too fast for spells to track; flying swords are faster. |
| `creatures/frostveil_steppe_greatfang_wolf.webp` | Greatfang Frost Wolf | Alpha of the White Pack (beast) | A frost wolf the size of a horse, alpha of its pack, with ivory fangs as long as daggers. It howls and the snow answers. Its fangs are the steppe's finest material. |

### 7. The Ashen Blade Wastes: Ten thousand battlefields under one grey sky
*A grey plain where ash falls instead of snow and every hill is a burial mound. Blades from a hundred wars lie half-buried in the dust, some still whispering, and the war-beasts of dead armies roam where their legions fell. The War-Queen's banners march along its edge, and somewhere in the ash a reborn war-god is waiting to remember himself.*

- **Also in this region** (one painting serves them all): Void Crystal Rift (mining: Void Crystal Essence); Phoenix Wutong Grove (woodcutting: Phoenix Wutong Wood); Nether Bloodvine Gorge (herb foraging: Nether Bloodvine); Starlit Sea (spirit fishing: Starlit Ray); Abyssal Rift Outskirts (beast trapping: Abyssal Fiend Core).
- **Painting:** `zones/ashen_wastes.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/ashen_wastes_ash_vulture.webp` | Grey-Crowned Ash Vulture | Patience of the Battlefield (beast) | A huge grey vulture that circles the Wastes for days, waiting for something to die. When nothing obliges, it helps. Its beak can split armour. |
| `creatures/ashen_wastes_ash_ghoul.webp` | Ash Ghoul | Hunger of the Fallen (undead) | A corpse caked in grey ash that rises from the burial mounds at dusk, hungry for warm Qi. Ghouls come in crowds. They are slow, but they do not stop. |
| `creatures/ashen_wastes_orphaned_blade.webp` | Orphaned Blade Spirit | Sword Without a Hand (spirit) | A sword that lost its master and grew a spirit of its own, rising from the dust to fight anything that carries a blade. It parries steel with steel. Spellcraft is the one thing it cannot answer. |
| `creatures/ashen_wastes_ironmask_hound.webp` | Ironmask War-Hound | Bred for the Charge (beast) | A war-hound as big as a pony, with a face of riveted iron grown into its skull. Packs of them still hunt the Wastes long after their handlers died. They bite through greaves. |
| `creatures/ashen_wastes_broken_banner.webp` | Broken-Banner Scavenger | Survivor of the Twelve Banners (cultivator) | A Nascent Soul mercenary from one of the twelve banners the War-Queen conquered, now picking the battlefields for blades to sell. A veteran of a hundred fights, he parries a sword with ease. A flying sword comes from angles he was never trained to watch. |
| `creatures/ashen_wastes_cinderscale_drake.webp` | Cinder-Scale War Drake | Mount of a Dead Cavalry (dragon) | A wingless drake with scales of black cinder, once bred as a cavalry mount and still wearing its rusted barding. It breathes ash-choked fire and charges like a falling wall. Its haunch is worth the fight. |
| `creatures/ashen_wastes_siege_mantis.webp` | Bronze Siege Mantis | Engine of a Fallen Empire (construct) | A siege construct of bronze and talisman-iron in the shape of a mantis, three storeys tall, built to cut down city walls. A few still stalk the Wastes. Blades skitter off its bronze, but spellcraft breaks its engine-talismans. |
| `creatures/ashen_wastes_cinder_howl.webp` | Cinder-Howl Demon | Voice of the Burning Wind (demon) | A demon of hot ash and bone that rides the Wastes' firestorms, howling in the voices of the burned. It moves in gusts too fast to follow. It drinks spells the way oil drinks fire; a flying sword's speed is the only answer. |

### 8. Crimson Wyrm Trench: A forge-mouth torn in the black sand
*South of the Ashen Blade Wastes the earth splits open into a fissure so deep its floor glows like a furnace door. War-Queen Feng Ling's legions cut wyrm scale from the upper ledges and sell the hearts to the forges; nothing that climbs lower comes back unburned. At the bottom, something enormous breathes, slow as a bellows.*

- **Also in this region** (one painting serves them all): Primordial Chaos Lode (mining: Primordial Chaos Ore); World-Tree Sapling (woodcutting: World-Tree Bark); Dao Fruit Grove (herb foraging: Dao Fruit); Void Tide (spirit fishing: Void Angler); Ancient Dragon Graveyard (beast trapping: Ancient Dragon Bone).
- **Painting:** `zones/wyrm_trench.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/wyrm_trench_cinder_salamander.webp` | Cinder Salamander | Ledge-Crawler (beast) | Fat red lizards that bask on the trench lip and lick cinders off the rock. Their meat is spicy enough to make a Nascent Soul elder weep, and the legion cooks prize it for exactly that reason. |
| `creatures/wyrm_trench_slag_imp.webp` | Slag Imp | Furnace Thief (demon) | Knee-high demons of cooling slag that scurry through the forge tunnels stealing anything bright. They are cowards alone and a plague in packs, and they shriek like quenched iron when struck. |
| `creatures/wyrm_trench_magma_golem.webp` | Magma Golem | Walking Furnace (construct) | Hulking shapes of crusted basalt with rivers of magma for veins. They lumber along the trench walls, and wherever they stop, the rock softens and runs. |
| `creatures/wyrm_trench_ember_wyrmling.webp` | Ember Wyrmling | Hatchling of the Deep Fissure (dragon) | Young flame wyrms the length of a horse, all teeth and ambition. They hunt in pairs on the middle ledges and fight one another over every scrap. |
| `creatures/wyrm_trench_cinder_wraith.webp` | Cinder Wraith | Ghost of the Lower Shafts (undead) | Pale figures of drifting ash that wander the lower shafts with their pickaxes still in hand. They were miners once, sent down for wyrm-hearts by masters long dead. |
| `creatures/wyrm_trench_lava_drake.webp` | Lava Drake | Rider of the Rising Heat (dragon) | Lean, winged cousins of the flame wyrms that ride the trench's rising heat like hawks. They dive on anything that moves on the ledges and are gone before the screaming starts. |
| `creatures/wyrm_trench_heart_eater.webp` | Heart-Eater Renegade | Swallower of Embers (cultivator) | Deserters from the old war-banners who came down into the trench to eat wyrm-hearts raw. It makes them strong. It also makes them something less than people. |
| `creatures/wyrm_trench_pyre_fiend.webp` | Pyre Fiend | Smelter of Souls (demon) | A demon of white-hot iron with a furnace burning where its chest should be. It drags its victims into its own belly and smelts them for their Qi. |

### 9. The Abyss Underways: The silk-hung dark beneath the Obsidian Throne
*Below the Velvet Abyss Citadel a second city hangs upside down in the dark, a maze of galleries strung with night-black silk. Fox-fire burns where no fox walks, the ghost lanterns of the Dark Market drift down from above, and Cardinal Yin's broken blood altars still drip into the lower halls. Empress Ye Mo calls it the cellar; her executioners call it the drain.*

- **Also in this region** (one painting serves them all): Velvet Abyss Silver Seam (mining: Nether Silver); Velvet Abyss Cypress Hollow (woodcutting: Nether Cypress); Velvet Dreamshade Hollow (herb foraging: Velvet Dreamshade); Abyss Lantern Pool (spirit fishing: Abyss Lanternfish); Abyss Panther Warrens (beast trapping: Nether Panther Hide).
- **Painting:** `zones/abyss_underways.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/abyss_underways_silk_crawler.webp` | Velvet Silk-Crawler | Spinner of the Upper Galleries (beast) | Spiders the size of hounds, their legs furred in violet. They string the upper galleries with silk so fine it is sold above as court gauze, and they eat the people who come down to steal it. |
| `creatures/abyss_underways_lantern_moth.webp` | Ghost-Lantern Moth | Drifter of the Dark Market (spirit) | Pale moths whose wings glow like paper lanterns, drifting down from the Ghost-Lantern Market above. A swarm of them looks like a festival. Their dust makes the living forget the way home. |
| `creatures/abyss_underways_fox_phantasm.webp` | Foxfire Phantasm | Illusion Without a Fox (spirit) | Shapes of blue fox-fire that wear the face of whoever their victim loves best. They lure travellers down side-galleries and leave them there to starve, smiling. |
| `creatures/abyss_underways_nether_hound.webp` | Nether Hound | Sniffer of Blood-Debts (demon) | Lean black hounds with ember eyes that run the lower galleries in packs. They are the Abyss's debt collectors; anyone who owes the court blood is found by them eventually. |
| `creatures/abyss_underways_altar_husk.webp` | Blood-Altar Husk | Leftover of the Cardinal's Work (construct) | Lumbering figures of red stone and old bone, cobbled together from the broken blood altars Ye Xuan raised at the outer gates. They wander the lower halls dripping, looking for something to fill. |
| `creatures/abyss_underways_widow_spinner.webp` | Widow-Queen Spinner | Weaver of the Hanging Halls (beast) | A bloated spider-queen as large as a cart, her web strung across whole galleries like the rigging of a sunken ship. Smaller crawlers tend and feed her. |
| `creatures/abyss_underways_velvet_assassin.webp` | Exiled Velvet Assassin | Knife from the Feast of Unmasking (cultivator) | Courtiers who lost the Empress's favour and fled downward instead of upward. They kept their masks, their knives and their manners, and they kill with all three. |
| `creatures/abyss_underways_nether_marquis.webp` | Nether Marquis | Fiend of the Lower Courts (demon) | A tall fiend in rotting court silk with a smile that splits its head in half. The marquises hold court in the deepest halls, judging lesser demons with all the cruelty of the court above. |

### 10. Thunder Roc Peaks: The storm-road to the floating Citadel
*A crown of black crags rises out of the Nine Provinces toward the Upper Realm, and every summit is a lightning rod. Thunder rocs nest on the peaks, storm-pilgrims climb the passes to be struck on purpose, and the Tribunal's sky-riders patrol the last ascent to the Citadel. The weather here is a gatekeeper, and it has opinions.*

- **Also in this region** (one painting serves them all): Thunderhead Storm-Iron Crag (mining: Storm Iron); Roc-Peak Storm Pines (woodcutting: Storm Pine Heartwood); Roc-Nest Thunder Moss (herb foraging: Thunder Moss); Storm-Leap Falls (spirit fishing: Storm-Leap Salmon); Thunder Kui Plateau (beast trapping: Thunder Kui Hide).
- **Painting:** `zones/roc_peaks.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/roc_peaks_thunderhorn_ibex.webp` | Thunderhorn Ibex | Cliff-Leaper (beast) | Shaggy blue-grey goats whose spiral horns draw sparks from the air. They leap between ledges no climber could reach and charge anything that stands still. |
| `creatures/roc_peaks_squall_sprite.webp` | Squall Sprite | Spark in the Wind (spirit) | Crackling motes of storm-Qi that dance in the passes before a thunderhead. One stings. A swarm can stop a cultivator's heart. |
| `creatures/roc_peaks_roc_fledgling.webp` | Thunder Roc Fledgling | Nestling of the Black Crags (beast) | Year-old rocs already larger than a man, too heavy to soar and too proud to walk. They flap from crag to crag shrieking, and attack anything that comes near the nests. |
| `creatures/roc_peaks_rod_sentinel.webp` | Lightning-Rod Sentinel | Tribunal Marker-Stone (construct) | Iron pillars carved like stern officials, planted along the ascent by the Upper Tribunal. When a trespasser passes, they wake, walk and call down the lightning. |
| `creatures/roc_peaks_stormcaller_ascetic.webp` | Stormcaller Ascetic | Pilgrim of the Ninth Thunder (cultivator) | Half-mad cultivators who climb the peaks to be struck by lightning, believing each bolt brings them nearer to Heaven. Their bodies are mapped in scars and their eyes are the colour of storms. |
| `creatures/roc_peaks_lightning_qilin.webp` | Lightning Qilin | Auspice of the High Pass (celestial) | A scaled, hoofed beast wreathed in blue fire that runs on the wind itself. Its appearance is said to herald a sage's birth; on these peaks it usually heralds being trampled. |
| `creatures/roc_peaks_tribulation_remnant.webp` | Tribulation Remnant | Leftover Lightning (spirit) | A shape of white lightning that wears the outline of a cultivator mid-scream. Remnants haunt the high passes, and anyone close to a breakthrough can feel them gathering. |
| `creatures/roc_peaks_thunder_roc.webp` | Thunder Roc | Wing Over the Peaks (beast) | A grown roc, its wingspan wide enough to darken a village and its feathers crackling with stored storm. It hunts storm-pilgrims, ibex and, when hungry, Tribunal patrols. |

### 11. The Sea of Clouds: Where the Citadel's shadow swims
*Beneath the floating Citadel of the Upper Realm an ocean of cloud rolls from horizon to horizon, deep enough to drown a mountain. Cloud whales sound in its billows, celestial sentinels stand on islands of white jade, and the Heavenly Hounds bay at anyone who climbs the Verdict Stair without leave. Look down and you see the Nine Provinces; look up and you see the Tribunal's foundations, and the chains.*

- **Also in this region** (one painting serves them all): Cloud-Sea Skystone Reef (mining: Cloud-Sea Skystone); Floating Cloudwood Isles (woodcutting: Floating Cloudwood); Cloud-Sea Fern Banks (herb foraging: Cloud-Sea Fern); Cloud-Sea Shallows (spirit fishing: Cloud-Sea Jellyfish); Cloud-Whale Migration (beast trapping: Cloud-Whale Ambergris).
- **Painting:** `zones/cloud_sea.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/cloud_sea_cloud_skate.webp` | Cloud Skate | Glider of the Lower Billows (beast) | Flat, pale rays that glide just beneath the cloud surface and rise to snatch birds and careless pilgrims. Their sting numbs the meridians for an hour. |
| `creatures/cloud_sea_heavenly_hound.webp` | Heavenly Hound | Bayer at Trespassers (celestial) | Hounds of white fire and silver hide that run on the clouds as if on a meadow. Their baying carries down to the Nine Provinces, where it is mistaken for thunder. |
| `creatures/cloud_sea_verdict_sentinel.webp` | Verdict Sentinel | Jade Judge of the Stair (construct) | White-jade statues of robed judges standing on the cloud-islands beside the Verdict Stair. They step down from their plinths to pass sentence, and the sentence is usually a jade fist. |
| `creatures/cloud_sea_drowned_petitioner.webp` | Cloud-Drowned Petitioner | Ghost of the Unanswered Appeal (undead) | Grey ghosts that drift up out of the cloud clutching petitions no one ever read. They were mortals and minor cultivators who climbed to beg the Tribunal for mercy, and fell. |
| `creatures/cloud_sea_sky_heron.webp` | Crowned Sky-Heron | Wader of the Upper Billows (celestial) | Tall white herons with crests of living jade that wade the cloud-shallows hunting cloud fish. They are sacred to the Citadel, and killing one was once a crime. |
| `creatures/cloud_sea_silver_mask.webp` | Silver-Mask Enforcer | Hand of the Cardinal (cultivator) | Masked agents of Cardinal Yin who comb the Cloud Sea for fugitives, defectors and inconvenient witnesses. Their silver masks are blank except for a single eye. |
| `creatures/cloud_sea_cloud_serpent.webp` | Cloud Serpent | Coil Beneath the Citadel (dragon) | A pale sea-dragon of the clouds, long as a river, that coils among the Citadel's foundations. The cloud fishermen pray to it and leave it koi. |
| `creatures/cloud_sea_cloud_wall_celestial.webp` | Cloud-Wall Celestial | Rampart of the Upper Realm (celestial) | Towering armoured celestials of light who stand where the Cloud Sea meets the Citadel's walls. They do not speak, sleep or retreat. |

### 12. Ruins of the Starfall Court: Where the mandate charts went dark
*On the Starfall Court's broken outer rings, terraces of pale crystal float among the wreckage of fallen stars and toppled astrolabes. For ten thousand years astrologers read Heaven's mandate here; now the charts are dark, the outer observatories abandoned, and the things that once served the Script wander the ruins without orders. Some of them are still reading.*

- **Also in this region** (one painting serves them all): Starfall Meteor Field (mining: Starfall Astral Gold); Moon-Osmanthus Terrace (woodcutting: Moon Osmanthus Bough); Seven-Star Meadow (herb foraging: Seven-Star Grass); Heavenly River Ford (spirit fishing: Heavenly River Star Carp); Constellation Beast Plains (beast trapping: Constellation Beast Horn).
- **Painting:** `zones/starfall_ruins.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/starfall_ruins_comet_hare.webp` | Comet Hare | Streak Across the Terraces (beast) | Silver hares with tails of trailing starlight that race across the crystal terraces too fast to follow. They burrow into fallen stars and live on starlight moss. |
| `creatures/starfall_ruins_astrolabe_drone.webp` | Astrolabe Drone | Turning Brass (construct) | Small brass astrolabes that float on their own and patrol the ruins, chiming like bells. When they find an intruder they spin up and fire beams of focused starlight. |
| `creatures/starfall_ruins_star_boar.webp` | Crater Star-Boar | Rooter of Fallen Stars (beast) | Huge bristled boars with starlight in their tusks, rooting through the craters where stars have fallen. They eat star-fragments and grow as dense and heavy as iron. |
| `creatures/starfall_ruins_fallen_astrologer.webp` | Fallen Astrologer | Reader of Dark Charts (cultivator) | Astrologers of the Starfall Court who could not bear the dark charts and fled into the ruins. They wander the terraces in tattered star-robes, reciting prophecies that no longer come true. |
| `creatures/starfall_ruins_nebula_wisp.webp` | Nebula Wisp | Breath of an Unborn Star (spirit) | Clouds of coloured gas with a faint pulse of light at their heart, drifting through the ruins like slow jellyfish. Touch one and it burns cold. |
| `creatures/starfall_ruins_seven_star_crane.webp` | Seven-Star Crane | Messenger of the Mandate (celestial) | Black-and-silver cranes marked with the seven stars of the Dipper, who once carried Heaven's mandate scrolls to the sects of the Nine Provinces. Now they circle the ruins with nowhere left to fly. |
| `creatures/starfall_ruins_constellation_archer.webp` | Archer of the Mandate Charts | Constellation Construct (construct) | A towering figure of stars joined by lines of silver, shaped like the Archer constellation. It steps down from the dark charts and looses arrows of starfire across the ruins. |
| `creatures/starfall_ruins_leviathan_ray.webp` | Starlit Leviathan Ray | Swimmer of the Uncharted Night (beast) | A ray as wide as a courtyard whose back mirrors a night sky no one has ever charted. It swims the void between the Court's broken rings, feeding on falling starlight. |

### 13. Nine-Heavens Relic Ruins: A broken pagoda in the shadow of the Eclipse
*Where the sky thins toward the Crimson Eclipse, the shattered Nine-Heavens Pagoda drifts on islands of floating rubble, each floor a ruin from a different age. Its bells still toll for immortals dead for ten thousand years, dragon bones lie coiled across its stairs, and since Heaven raised the Echo Legion the rewritten Sons of Destiny walk its halls in ink and ash. Matriarch Chi Yue's exiles call it the attic of history.*

- **Also in this region** (one painting serves them all): Nine-Heavens Profound Vein (mining: Nine-Heavens Profound Iron); Fusang Sun-Tree Grove (woodcutting: Fusang Sunwood); Ruined Immortal Herb Garden (herb foraging: Nine-Leaf Immortal Grass); Pool of the Northern Dark (spirit fishing: Kun Fry); Pixiu Treasure Den (beast trapping: Pixiu Treasure-Claw).
- **Painting:** `zones/relic_ruins.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/relic_ruins_bell_spirit.webp` | Bronze-Bell Spirit | Ringer of the Nine Floors (spirit) | Spirits that live inside the pagoda's great bronze bells and ring them at intruders. The sound alone can knock a mortal senseless and rattle an immortal's teeth. |
| `creatures/relic_ruins_ossuary_wyrmling.webp` | Ossuary Wyrmling | Bone-Coil of the Lower Stair (undead) | Skeletons of young dragons that rattle through the lower floors searching for the bodies they lost. Their bones are dragon bone, which makes them very valuable and very hard to kill. |
| `creatures/relic_ruins_guardian_lion.webp` | Guardian Lion of the Ninth Step | Stone Warden (construct) | Stone lions as large as elephants, a pair flanking every gate of the pagoda. They prowl when no one is looking and pounce when anyone is. |
| `creatures/relic_ruins_immortal_echo.webp` | Echo of a Nameless Immortal | Shade of the Seventh Floor (spirit) | Translucent figures of ancient immortals who walk the upper floors, still meditating, still teaching, still fighting duels long since finished. They take every visitor for a rival. |
| `creatures/relic_ruins_phoenix_remnant.webp` | Cinder-Plume Phoenix Remnant | Ash That Will Not Rise (celestial) | Phoenixes of grey ash and dim embers that fly the pagoda's open floors in search of a fire hot enough to be reborn in. Their cries are thin, sad and very loud. |
| `creatures/relic_ruins_tomb_guard.webp` | Monarch's Tomb-Guard | Sentinel of a Drifting Tomb (undead) | Tall armoured corpses in the colours of ancient Immortal Monarchs, guarding the floating tombs that drift among the ruins. They have stood their posts for tens of thousands of years. |
| `creatures/relic_ruins_war_god_echo.webp` | Echo of the War-God | Ashfall Revenant (spirit) | A pale soldier of ink and ash wearing the face of Duan Lie, war-god of the Ashen Wastes, at the head of a column of Echo soldiers. It calls on its enemies to kneel as written. |
| `creatures/relic_ruins_remnant_dragon.webp` | Remnant True Dragon | Coil of the Dragon Graveyard (dragon) | An enormous dragon, half flesh and half bone, risen from the graveyard beneath the pagoda. It remembers being a sovereign of the sky and fights like one. |

### 14. The Unwritten Edge: Beyond the last page of the Heavenly Script
*Past the Crimson Eclipse, where Matriarch Chi Yue's wound in the sky opens onto nothing, the world simply stops being written. Ash of burned pages drifts over half-finished mountains, Correction wardens patrol the margins in red lacquer, and the Echoes of every Son of Destiny march toward the one desk at the end of everything. Somewhere ahead the Scribe is still writing, and the ink is still wet.*

- **Also in this region** (one painting serves them all): Unwritten Origin Quarry (mining: Unwritten Origin Stone); Jianmu Heaven-Ladder (woodcutting: Jianmu Ladder-Wood); Unwritten Blossom Field (herb foraging: Unwritten Blossom); Shore of Spilled Ink (spirit fishing: Unwritten Ink Koi); Hundun's Wandering Ground (beast trapping: Hundun Heart).
- **Painting:** `zones/unwritten_edge.webp`

| File | Creature | What it is | Look |
|---|---|---|---|
| `creatures/unwritten_edge_ink_blot.webp` | Ink Blot | A Mistake Heaven Made (spirit) | Shapeless blots of living ink that ooze across the half-written ground, swallowing whatever they cover. Where a blot has passed, the rock beneath is simply gone, as if crossed out. |
| `creatures/unwritten_edge_margin_crawler.webp` | Margin Crawler | Thing from the Edge of the Page (beast) | Many-legged things of grey paper and ash that live where the written world gives out. They scuttle along the lips of half-finished cliffs, eating whatever falls off. |
| `creatures/unwritten_edge_wanderer_echo.webp` | Echo of the Peach-Blossom Wanderer | A Charm Without a Man (spirit) | An Echo of Chu Tianming, the charming wanderer of the Crimson Gorge, still smiling his peach-blossom smile in a robe of falling petals. It drifts through the ash reciting love poems to heroines who never arrive. |
| `creatures/unwritten_edge_correction_warden.webp` | Correction Warden | Red-Lacquered Enforcer (celestial) | Tall, faceless figures in armour of red lacquer, Heaven's own enforcers, who patrol the margins of the Script. Wherever a story strays, wardens are sent to bring it back. |
| `creatures/unwritten_edge_half_written_beast.webp` | Half-Written Beast | Abandoned Mid-Sentence (beast) | Monsters the Script began and never finished: a tiger with no hindquarters, a serpent made of one long word, a bird that is only a description of wings. All of them are hungry. |
| `creatures/unwritten_edge_saint_son_echo.webp` | Echo of the Saint-Son | Heaven's Final Hero, Again (celestial) | An Echo of Jiang Wuya, Saint-Son of the Tribunal, in shining armour beneath a crown of white light. It descends on intruders the way the Script wrote him: Heaven's last and greatest hero, unstoppable. |
| `creatures/unwritten_edge_erasure_moth.webp` | Erasure Moth | Eater of Names (spirit) | Moths of white paper the size of eagles that settle on people and eat their names. The victims are not hurt; they are simply forgotten, by everyone, all at once. |
| `creatures/unwritten_edge_discarded_villain.webp` | Discarded Villain | A Draft of You (cultivator) | A tall, handsome cultivator in black and gold, with a courteous smile and dead eyes, who wanders the edge alone. He fights with your techniques, and is always a little worse at them. |

## Part C: secret realms (World › Expeditions)
Small hidden worlds a squad of companions explores for days. Paint the mood of the place as the squad
first sees it: the entrance, the scale, the mystery.

| File | Secret realm | Where | Description |
|---|---|---|---|
| `expeditions/exp_drowned_bamboo_shrine.webp` | The Drowned Bamboo Shrine | Beneath the Misty Bamboo Hollows | A hillside shrine swallowed by root and stream a century ago, its old lantern wards still humming below the mossy flagstones. Clever mist foxes den in its sunken alcoves and lead unwary novices in circles. |
| `expeditions/exp_whispering_antler_glade.webp` | Whispering Antler Glade | Deep in the Misty Thickets | A fog-locked clearing where ancient spirit stags shed luminous antlers beneath knotted spirit pines. The mist mimics familiar voices, luring careless scouts straight into thorny gullies. |
| `expeditions/exp_ironback_sunken_galleries.webp` | The Ironback Sunken Galleries | Under Ironback Ravine | Abandoned mining drifts braced with rusted ironwood beams where armoured beasts scrape sparks from raw cold-iron seams. Loose ceiling shale answers every heavy footstep with a warning rumble. |
| `expeditions/exp_crimson_ferry_ruins.webp` | The Sunken Ferryman's Pier | Heart of the Blood-Lotus Marshes | Rotting lacquer piers jut out over crimson peat pools where blood-crows nest in lanterns that never quite go out. Marsh miasma dulls careless Qi circulation and turns stepping-stones slick as oil. |
| `expeditions/exp_sealed_golem_foundry.webp` | The Sealed Golem Foundry | Deep Cold-Iron Caverns | A subterranean workshop built by a forgotten sect to cast stone sentinels around pulsing heartstone cores. Half its furnaces still smoulder, and its half-finished guardians wake whenever anyone touches the tool racks. |
| `expeditions/exp_glass_glacier_vault.webp` | Vault Beneath the Glass Glacier | Far Edge of the Frostveil Steppe | A frozen star-tomb encased in translucent blue ice where snow-wolves prowl around half-buried war banners. The cold bites straight through flimsy robes and turns unguarded breath into razor frost. |
| `expeditions/exp_twelve_anvil_crater.webp` | Crater of the Twelve Anvils | Heart of the Ashen Blade Wastes | A ring of shattered battle-forges left behind by an ancient blade clan whose broken sabres still hum with residual intent. Cinder winds strip careless shields and wake orphaned sword-spirits from the ash. |
| `expeditions/exp_molten_caldera_shelves.webp` | The Molten Caldera Shelves | Below Crimson Wyrm Trench | Stepped obsidian ledges suspended above slow rivers of crimson magma where flame-lilies bloom on heat alone. Wyrm-spawn patrol the sulphur bridges, and a single cracked cooling talisman means a short stay. |
| `expeditions/exp_velvet_lantern_catacombs.webp` | The Velvet Lantern Catacombs | Deep Beneath the Abyss Underways | Silk-draped subterranean galleries lit by soul-lamps that burn without oil and remember every lie spoken beneath them. Phantom weavers spin invisible snares across the arches and drink stray Qi. |
| `expeditions/exp_ninth_thunder_eyrie.webp` | The Ninth-Thunder Eyrie | Crown of the Thunder Roc Peaks | Jagged cloud-spires where ancient storm rocs nest amid perpetual dry lightning and split thunder-pines. Every metal buckle draws stray arcs, and only lightning-fast footing survives the open ledges. |
| `expeditions/exp_drifting_cloud_terraces.webp` | The Drifting Cloud-Scale Terraces | High Above the Sea of Clouds | Floating jade pavilions adrift on white cloud-tides where celestial koi leap between sky-ponds and dragon-scaled guardians sleep on pearl pillars. One misstep off the mist bridges drops leagues into open sky. |
| `expeditions/exp_shattered_orrery_vault.webp` | Vault of the Shattered Orrery | Inner Ruins of the Starfall Court | A tilted celestial observatory where bronze star-rings still orbit above pools of liquid silver ink. Fallen astrologer phantoms rewrite local gravity, sending careless climbers tumbling straight towards the rafters. |
| `expeditions/exp_nine_heavens_banquet_pagoda.webp` | The Nine-Heavens Relic Pagoda | Crown of the Relic Ruins | A nine-tiered immortal pagoda frozen mid-collapse, its lacquer halls still holding ancient monarch regalia and sealed celestial larders. Guardian seals test the Dao Heart of every intruder who sets foot on the stair. |
| `expeditions/exp_unwritten_margin_rift.webp` | The Unwritten Margin | Beyond the Unwritten Edge | A pale frontier where mountains dissolve into blank silk and discarded drafts drift like grey snow. Correction wardens patrol the white horizon, erasing anything that lacks the will to insist upon its own name. |

## Part D: the ten domains (the Outer Realms)
The great domains the Sovereign conquers through campaigns, each with a ruler. Paint the domain as a grand
landscape, its seat of power in it.

| File | Domain | Ruler | Description |
|---|---|---|---|
| `domains/azure_mist_valley.webp` | Azure Mist Spirit Valley | Fairy Yun Xi (Heavenly Maiden) | A serene valley of lotus springs and mountain mist, guarded by Fairy Yun Xi and home to wandering swordsmen. |
| `domains/crimson_lotus_gorge.webp` | Crimson Lotus Gorge | Demoness Chi Lian (Demoness) | A red-misted canyon of hot springs, courtesans and shadow blades, ruled from Demoness Chi Lian's spring palace. |
| `domains/jade_merchant_city.webp` | Jade Merchant Metropolis | Princess Feng Zhi (Heavenly Maiden) | A lantern-lit trade capital of auction spires, merchant heiresses and caravan spears, ruled by an exiled princess. |
| `domains/emerald_bamboo_sanctuary.webp` | Emerald Bamboo Sanctuary | Matron Xuan Ji (Heavenly Maiden) | A tranquil sanctuary of emerald mist, spirit springs and patient alchemists, kept by the widowed Matron Xuan Ji. |
| `domains/frostveil_domain.webp` | Frostveil Shattered Star Domain | Queen Leng Shuang (Heavenly Maiden) | A frozen astral expanse of glacier spires and fallen stars, ruled from Queen Leng Shuang's ice citadel. |
| `domains/ashen_blade_wastes.webp` | Ashen Blade Wastes | War-Queen Feng Ling (Demoness) | Volcanic forge-cities, war banners and black sand, held by War-Queen Feng Ling's iron legions. |
| `domains/velvet_abyss_citadel.webp` | Velvet Abyss Citadel | Empress Ye Mo (Demoness) | An opulent violet citadel of fox illusionists, ghost lanterns and abyssal courts, ruled by Empress Ye Mo. |
| `domains/immortal_citadel.webp` | Upper Realm Sovereign Citadel | Empress Hua Qing (Heavenly Maiden) | The floating Citadel of the Upper Realm, where the Tribunal judges the Nine Provinces and Empress Hua Qing holds court. |
| `domains/starfall_celestial_court.webp` | Starfall Celestial Court | Saintess Xing Lan (Heavenly Maiden) | Celestial spires of starlight and astrolabes, where Saintess Xing Lan reads the heavens. |
| `domains/crimson_eclipse_abyss.webp` | Crimson Eclipse Abyss | Matriarch Chi Yue (Demoness) | The scarlet scar beyond the sky, ruled for thirty thousand years by Matriarch Chi Yue. |

## Part E: cities
| File | City | Subtitle | Description |
|---|---|---|---|
| `cities/qingyun_market.webp` | Qingyun Border Market | Border Crossroads below Cloudpeak · Herbs, Bamboo & Rumours | Lantern-strung stalls at the foot of Cloudpeak Ridge, where wandering cultivators trade herbs, beast hides and gossip. Every tea house here has a theory about the gentle young master who rebuilt the ruins on the ridge. |
| `cities/jade_harbor.webp` | Jade Metropolis Harbour | Grand Canal Port · Ore Guilds & Auction Spires | A river port of gilded barges, swordsmith halls and auction spires below the Jade Merchant Metropolis. Lately every auction ends the same way: a shabby young master walks out with the one lot everyone else ignored. |
| `cities/cinnabar_valley.webp` | Cinnabar Pill Valley | Steaming Cauldron Ravine · Herbs, Elixirs & Old Grudges | An aromatic canyon warmed by earth-fire, where apothecaries trade Jade Lotuses, Blood Orchids and furnace sutras, and still gossip about the alchemist Shen Lian, whom the Bamboo Sanctuary expelled and the valley never stopped buying from. |
| `cities/starfall_citadel.webp` | Starfall Citadel | Floating Observatory Market · High-Realm Relics | Marble terraces floating above meteoric clouds, in the shadow of the Upper Realm. Old cultivators trade Starsteel, Wyrm Scales, Void Essence and forbidden manuals here, and speak of the Upper Tribunal only in whispers. |

## Part F: meditation spots (square vignettes)
Where the Sovereign sits to cultivate. Square, see “Shapes”.

| File | Spot | Description |
|---|---|---|
| `spots/quiet_cave.webp` | Quiet Cave | Your old meditation cave behind the sect. |
| `spots/sect_vein.webp` | Sect Spirit Vein | Sit directly on the dragon vein beneath Cloudpeak. Every Spirit Vein upgrade strengthens its array. |
| `spots/misty_waterfall.webp` | Misty Waterfall | The roar of water drowns out distraction. |
| `spots/pine_grove.webp` | Whispering Pine Grove | Burn pine resin to wake the grove's old spirit. It hums with living Qi. |
| `spots/moon_peak.webp` | Moon-Gazing Peak | Moonlight polishes your understanding of your art. |
| `spots/azure_spring.webp` | Azure Mist Spring | A hidden spring in the valley you claimed. The mist is half Qi. |
| `spots/thunder_cliff.webp` | Thunder-Struck Cliff | Lightning tempers the will before tribulation. |
| `spots/frost_cave.webp` | Frostveil Glacier Cave | Inside the glacier, thought itself slows and sharpens. |
| `spots/ashen_pit.webp` | Ashen Forge-Pit | Sit at the lip of a molten pit where ancient blades were born. |
| `spots/starlit_void.webp` | Starlit Void Terrace | Between the stars, the Dao whispers. |
| `spots/phoenix_roost.webp` | Phoenix Wutong Roost | Offer a phoenix feather on the old wutong tree and the roost accepts you. |
| `spots/starfall_court.webp` | Starfall Observatory | The celestial court's observatory, now yours. |
| `spots/dao_heart.webp` | Heart of the Dao | Where heaven and earth meet in your own chest. |
| `spots/roc_eyrie.webp` | Thunder Roc Eyrie | A ledge among the roc nests, where every storm passes through you first. |
| `spots/cloud_whale_back.webp` | Cloud-Whale's Back | Sit on a sleeping cloud whale as it drifts above the world. It does not mind. |
| `spots/fallen_star_crater.webp` | Fallen-Star Crater | Offer star cores to the crater and the fallen star lets you sit in its warmth. |
| `spots/pagoda_summit.webp` | Nine-Heavens Pagoda Summit | The top floor of a pagoda older than the sects. The old masters left their silence behind. |
| `spots/unwritten_page.webp` | The Unwritten Page | At the edge of the Heavenly Script a blank page waits. Sit on it and write yourself. |

## Part G: regional specialties (square item icons)
Each region has a specialty: a talisman written from what all five crafts gather there and the region's
hunting trophy. Paint the talisman itself as an item icon, in the style of the item icons in the game: the
object alone, centred, on plain rice paper (we cut the paper away), strong silhouette, its materials visible
in it (the fang tied to bamboo paper, the amber poured over the plate).

| File | Specialty | Region | What it is |
|---|---|---|---|
| `items/scroll/spec_bamboo_hollows.webp` | Mist-Fox Bamboo Charm | The Bamboo Hollows | Bamboo paper inked with copper and dew, tied with a fox's fang. The hollows open their paths to whoever carries it. |
| `items/scroll/spec_misty_thickets.webp` | Stag-Antler Fog Ward | The Misty Thickets | Antler dust and ironwood ash pressed into a ward. The fog of the thickets will not let anything hurt its bearer twice. |
| `items/scroll/spec_ironback_ravine.webp` | Ironback Amber Seal | Ironback Ravine | Resin amber poured over a shard of ironback plate. The seal strikes like a charging boar. |
| `items/scroll/spec_lotus_marshes.webp` | Blood-Lotus Crow Talisman | The Blood-Lotus Marshes | Frost lotus and a blood-crow plume on peach-wood paper. The marsh's stillness settles in the chest. |
| `items/scroll/spec_coldiron_caverns.webp` | Golem-Heart Forge Seal | The Cold-Iron Caverns | Cinnabar and ghost willow wound around a golem's heartstone. Every hand that works near it works quicker. |
| `items/scroll/spec_frostveil_steppe.webp` | Frostfang Snow-Lotus Ward | The Frostveil Steppe | Snow lotus and frostfang ivory in a ward of white jade. It keeps the heart cold when Heaven tests it. |
| `items/scroll/spec_ashen_wastes.webp` | Ashsteel Battle Edict | The Ashen Blade Wastes | An old war edict copied in bloodvine ink onto wutong paper, weighted with ashsteel. The dead armies still answer it. |
| `items/scroll/spec_wyrm_trench.webp` | Wyrm-Ember Dao Seal | Crimson Wyrm Trench | A Dao fruit sealed in world-tree bark over a wyrm's ember heart. Lessons come quickly in its warmth. |
| `items/scroll/spec_abyss_underways.webp` | Abyssal Silk Dream Lantern | The Abyss Underways | Dreamshade and lanternfish oil behind a screen of abyssal silk. Poisons fade and the mind sinks deep. |
| `items/scroll/spec_roc_peaks.webp` | Storm-Talon Thunder Drum | Thunder Roc Peaks | A charm drum of kui hide and storm-pine, struck with a roc's talon. Beasts drop more when it sounds. |
| `items/scroll/spec_cloud_sea.webp` | Cloud-Whale Ambergris Censer | The Sea of Clouds | Ambergris burned on cloudwood over skystone. The smoke carries Qi the way the cloud sea carries whales. |
| `items/scroll/spec_starfall_ruins.webp` | Fallen-Star Osmanthus Chart | Ruins of the Starfall Court | A star chart drawn in osmanthus ink around a fallen star's core. It shows the gap in Heaven's guard. |
| `items/scroll/spec_relic_ruins.webp` | Pagoda-Relic Fusang Seal | Nine-Heavens Relic Ruins | Fusang wood and a pagoda relic shard bound with immortal herbs. Old masters seem to guide every hand. |
| `items/scroll/spec_unwritten_edge.webp` | Script-Ash Unwritten Edict | The Unwritten Edge | An edict written in the ash of the Heavenly Script on jianmu paper. For an hour, nothing is written for you. |

## Part H: cultivation arts (square emblems)
The cultivation methods the Sovereign can practise (Character › Arts), shown as a seal-sized emblem
(about 34 px) and larger on the art's card. Paint an emblem of the art, not a person: a scroll, a symbol or
the art's effect in its element's colour (Metal silver-white, Wood green, Water blue-black, Fire vermilion,
Earth ochre, Ice pale blue, Thunder violet-gold). Its path sets the mood: Immortal clear and bright, Heavenly
Demon dark and hungry, Fated Villain beautiful with something hidden, Balanced calm. One clear motif, centred,
on plain rice paper fading out at the edges.

| File | Art | Element · path | What it is |
|---|---|---|---|
| `techniques/basic_breath.webp` | Primordial Breath Scripture | Earth · Balanced | Cloudpeak's first lesson: slow, even breaths that gather Qi without strain. Earth arts soften the blows you take. |
| `techniques/qingyun_cloud_step.webp` | Qingyun Mist-Step Art | Wood · Balanced | Footwork and breath taught in the Qingyun Border Market. A strong early art for any path; Wood arts mend you each round. |
| `techniques/azure_sword_sutra.webp` | Azure Sword Heart Sutra | Metal · Immortal (orthodox) | The orthodox sword-heart art of Azure Peak. Clear breakthroughs and sharp strikes; Metal arts add crits. |
| `techniques/nine_nether_art.webp` | Nine-Nether Devouring Art | Water · Heavenly Demon | A forbidden vortex in the dantian that devours Qi greedily. Water arts heal you as you strike. |
| `techniques/golden_abacus_sutra.webp` | Golden Abacus Star-Sutra | Metal · Fated Villain | A merchant lord's inner art from Jade Metropolis Harbour: every breath counted like coin. Metal arts add crits. |
| `techniques/vermilion_cauldron_sutra.webp` | Vermilion Furnace Heart Sutra | Fire · Immortal (orthodox) | Taught in Cinnabar Pill Valley: the dantian refines Qi like a roaring cauldron. Fire arts empower your Martial Arts. |
| `techniques/mountain_bulwark.webp` | Mountain-Bearing Bulwark Canon | Earth · Immortal (orthodox) | The Righteous Alliance's foundation art: slow, heavy breaths that make the body a mountain. Earth arts soften the blows you take. |
| `techniques/clear_lake_mirror.webp` | Clear-Lake Mirror Heart | Water · Immortal (orthodox) | Still the heart like a lake at dawn and heaven's Qi reflects into you. Water arts heal you as you strike. |
| `techniques/myriad_illusion.webp` | Myriad Illusion Sovereign Mask | Fire · Fated Villain | Saintly radiance outside, demonic Qi within: the Fated Villain's own art. Fire arts empower your Martial Arts. |
| `techniques/evergreen_spring.webp` | Evergreen Spring Sutra | Wood · Immortal (orthodox) | Qi rises through you like spring sap, gentle on the meridians. Wood arts mend you each round of battle. |
| `techniques/taiyi_harmony.webp` | Taiyi Dual-Harmony Method | Wood · Balanced | Cultivates through your bonds: each point of total companion Affection adds +0.4% idle Qi (in place of the Inner Pavilion aura). |
| `techniques/astral_void_mirror.webp` | Astral Void-Mirror Canon | Water · Heavenly Demon | A secret Starfall Citadel scripture that turns the dantian into a mirror of the night sky. Water arts heal you as you strike. |
| `techniques/poison_peony.webp` | Poison Peony Smiling Art | Wood · Fated Villain | A gentle smile over a venomous heart; the art feeds on the trust of those around you. Wood arts mend you each round. |
| `techniques/corpse_earth.webp` | Corpse-Earth Burial Art | Earth · Heavenly Demon | Sinks your breath into graveyard soil and devours the Qi of the long dead. Earth arts soften the blows you take. |
| `techniques/blood_furnace.webp` | Nine-Hells Blood Furnace | Fire · Heavenly Demon | Turns the dantian into a furnace fed with blood essence. Fast and ferocious; Fire arts empower your Martial Arts. |
| `techniques/blade_devouring.webp` | Ten-Thousand Blade Devouring | Metal · Heavenly Demon | Swallow the intent of every blade you break and make it your Qi. Metal arts add crits and sharper strikes. |
| `techniques/frost_mirror_deceit.webp` | Frost-Mirror Heart Deceit | Ice · Fated Villain | A rare Ice art: show the world a mirror while your true heart stays frozen and hidden. |
| `techniques/purple_thunder.webp` | Purple Thunder Heaven Canon | Thunder · Immortal (orthodox) | The orthodox Thunder art. Every bolt of tribulation becomes a lesson. |
| `techniques/calamity_thunder.webp` | Calamity Thunder Devourer | Thunder · Heavenly Demon | Swallow heaven's lightning whole. Terrifying power for those who can stomach it. |
| `techniques/moonfrost_lotus.webp` | Moonfrost Lotus Scripture | Ice · Immortal (orthodox) | A lotus blooms on a frozen lake under the moon: clarity without end. |
| `techniques/phoenix_nirvana.webp` | Phoenix Nirvana Scripture | Fire · Balanced | Burn the old self to ash and rise again, a little closer to immortality each time. Fire arts empower your Martial Arts. |
| `techniques/fate_mask_sutra.webp` | Saint's Mask of Ten Thousand Fates | Water · Fated Villain | Wear the saint's face so perfectly that Heaven itself writes you as its hero. Water arts heal you as you strike. |
| `techniques/nine_heavens_sword_canon.webp` | Nine Heavens Sword Canon | Metal · Immortal (orthodox) | The last canon of the orthodox sword: one sword-heart for all nine heavens. Metal arts add crits and sharper strikes. |
| `techniques/eclipse_devouring.webp` | Eclipse-Devouring Scripture | Fire · Heavenly Demon | Swallow the sun at the Crimson Eclipse and burn with it. Fire arts empower your Martial Arts. |
| `techniques/unwritten_heart_sutra.webp` | Unwritten Heart Sutra | Earth · Balanced | No Heaven wrote this art. You breathe as you chose in your first lesson, and the world breathes with you. Earth arts soften the blows you take. |

## Part I: the twelve chapters of the main story (16:9 paintings)
The main story has twelve chapters. Each gets one painting: shown behind the chapter's title card when the
chapter begins (full screen on a phone held upright, so it is cropped to its centre), at the top of the
story scroll and in the Chronicle. Paint one grand moment that stands for the chapter, in the same style as
the regions. **Keep the heart of the picture in the middle third** (it must still read when cropped to a
tall phone shape), and keep people small or seen from behind: the Sovereign's face is the player's own.
No text or letters in the picture, except where the scene asks for glowing script.

| File | Chapter | Realm and place | What it shows |
|---|---|---|---|
| `chapters/ch1_ashes_of_cloudpeak.webp` | I. Ashes of Cloudpeak | Mortal Body → Qi Condensation I | Dawn over a ruined mountain sect: toppled halls, a gate split in two, a stone tablet with its name chiselled away. A lone figure in dark robes stands on a cracked altar amid drifting ash, the first thin thread of qi rising around him. |
| `chapters/ch2_exiled_genius.webp` | II. The Exiled Genius | Qi Condensation I → III · Azure Mist Spirit Valley | Azure Mist Spirit Valley: a tournament stage on a misty terrace, crowds on the slopes; below the valley a young exile in a camp by firelight speaks to a glowing ring on his hand. |
| `chapters/ch3_lotus_and_lantern.webp` | III. Lotus and Lantern | Qi Condensation III → Foundation Establishment · Crimson Lotus Gorge | Crimson Lotus Gorge under a blood-red moon: lanterns over dark water, peach blossoms falling out of season, steam from hot springs; a meditating figure at the centre as foundation light breaks around him. |
| `chapters/ch4_golden_ledger.webp` | IV. The Golden Ledger | Foundation Establishment · Jade Merchant Metropolis | The Jade Merchant Metropolis at night: a grand banquet hall of gold and jade, an auction floor below, and high above the clouds a single drop of ink falling toward the city. |
| `chapters/ch5_bamboo_and_cauldron.webp` | V. Bamboo and Cauldron | Foundation Establishment → Golden Core · Emerald Bamboo Sanctuary | The Emerald Bamboo Sanctuary: a great bronze cauldron that fell from a clear sky sits cracked in a courtyard among tall bamboo, green alchemical smoke curling up; a faint golden script glows on its side. |
| `chapters/ch6_frost_crown.webp` | VI. The Frost Crown | Golden Core → Nascent Soul · Frostveil Shattered Star Domain | Frostveil under falling stars: a frozen lake with two duellists far apart on the ice, an ice palace behind, a crown of frost on an empty throne, starlight letters written in the snow. |
| `chapters/ch7_ash_and_iron.webp` | VII. Ash and Iron | Nascent Soul → Soul Transformation · Ashen Blade Wastes | The Ashen Blade Wastes: a field of empty war banners in grey ash, a volcano forge glowing on the horizon, an iron mountain, and a sealed letter in black lacquer lying on the ash in the foreground. |
| `chapters/ch8_velvet_throne.webp` | VIII. The Velvet Throne | Soul Transformation → Void Tribulation · Velvet Abyss Citadel | The Velvet Abyss Citadel: a city of silk, smoke and red lanterns around a black throne hall; an eclipse overhead and the dark clouds of a void tribulation gathering above the palace. |
| `chapters/ch9_upper_tribunal.webp` | IX. The Upper Tribunal | Void Tribulation → Dao Sovereign · Upper Realm Sovereign Citadel | A vast stair climbing through the clouds to the Upper Realm, a court of small figures climbing behind its leader, and at the top a white citadel of judges, its gates half open. |
| `chapters/ch10_starfall_oracle.webp` | X. The Starfall Oracle | Dao Sovereign → Mahayana Ascension · Starfall Celestial Court | The Starfall Celestial Court: a palace on the bones of fallen stars at the edge of the sky, every burning star a destiny; a lone tower holds one page with no name on it, glowing. |
| `chapters/ch11_crimson_eclipse.webp` | XI. Crimson Eclipse | Mahayana Ascension → True Immortal · Crimson Eclipse Abyss | The Crimson Eclipse Abyss: a wound torn in the sky, a red eclipse, an old door hanging in the void, and countless pale echoes of the same hero marching out of it. |
| `chapters/ch12_pen_of_heaven.webp` | XII. The Pen of Heaven | True Immortal → Eternal Dao Monarch · Beyond the Sky | The library beyond the sky: endless shelves with no walls, every book a life, ink running dry from a giant brush; a small figure stands before a vast desk where the Pen of Heaven rests. |

## What to deliver
```
places-batch-N.zip
  zones/<id>.webp            (Part A: region paintings)
  creatures/<id>.webp        (Part B)
  expeditions/<id>.webp      (Part C)
  domains/<id>.webp          (Part D)
  cities/<id>.webp           (Part E)
  spots/<id>.webp            (Part F)
  items/scroll/<key>.webp    (Part G)
  techniques/<id>.webp       (Part H)
  chapters/<id>.webp         (Part I)
```
File names must be exactly the ids above (lowercase as written, no spaces). Suggested batches: two or three
regions per batch (painting and creatures), then the rest in order.

## Thank you
If a picture would look at home hanging next to `references/world_map.webp`, it's right.
