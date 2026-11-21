# Art guide for *Sovereign of the Fated Dao*

This brief is for the illustrator. It covers the house style, where each file goes and what it must be called, and one prompt per picture.
The game already shows a stand-in (an ink seal or glyph) wherever art is missing. **Save a file under the right name and it appears in the game. No code changes are needed.**

> This file is generated. To refresh it after new content or art: `npx tsx scripts/art-manifest.ts`. ✅ means the file already exists.

## 1. House style (use it in every prompt)

- **Look:** Chinese ink-wash painting (shuimo) on warm white rice paper.
- **Colours:**
  - mostly black ink in 3–4 greys, with confident brush strokes and dry-brush texture;
  - two accent colours used sparingly: **vermilion** `#b4322a` and **gold** `#c9a227`, for eyes, blood, embers, gilding and stardust;
  - jade `#3f7d63` only where the subject is jade or plant life.
- **Mood:** elegant, a little eerie, never cartoonish. Think of a Song-dynasty scroll that has been touched by xianxia magic.
- **Composition:** one clear subject with a strong silhouette that still reads at 34 px. Leave plenty of empty space and fade the edges into the paper.
- **Do not include:**
  - text, letters, seals or signatures (the game adds its own lettering);
  - frames or borders;
  - photographic or 3D rendering.

### Technical rules
- **Format:** SVG is preferred. WebP or PNG is also accepted at 512×512 for square art and 1200×400 for banners.
- **SVG:**
  - set a `viewBox` (`0 0 512 512` for square art, `0 0 1200 400` for banners) with **no** fixed `width`/`height`;
  - keep the background **transparent** (no paper rectangle: the game draws its own paper);
  - no `<text>`, no external links or fonts, and no embedded raster images unless the format above is WebP/PNG;
  - **avoid heavy SVG filters** (`feTurbulence`, large `feGaussianBlur`, `feDisplacementMap`), which make phones stutter. Fake ink texture with layered shapes, opacity and stroke variation instead;
  - aim for **under 80 KB** per file (creatures and items) and under 150 KB (banners).
- **File names:** lowercase, exactly the id given below, plus the extension (for example `bamboo_hollows_silver_kit.svg`).

## 2. Where files go

Every file goes under `src/art/gemini/`:

| Folder | What | Shape | Notes |
|---|---|---|---|
| `creatures/<id>.svg` | Hunting-grounds creatures | square | Shown in the fight scene, creature lists, the bestiary. **Face left** (toward the hero); feet/base on the lower edge. |
| `zones/<id>.svg` | Hunting-ground banners | 3 : 1 | Shown across the top of an opened zone, cropped to the middle. A landscape, with no creatures in front. |
| `gear/recipe/<id>.svg` | One specific piece of gear (e.g. a legendary) | square | Wins over the slot art for that piece. |
| `gear/slot/<slot>.svg` | Generic art for a gear slot | square | Used by every piece in that slot that has no own art. |
| `items/resource/<id>.svg` | Materials | square | |
| `items/pill/<id>.svg` | Pills and elixirs | square | |
| `items/scroll/<id>.svg` | Talismans and scrolls | square | |
| `items/dish/<id>.svg` | Cooked dishes | square | |
| `items/tool/<id>.svg` | Tools (pickaxes, sickles, hoes…) | square | |
| `items/crop/<id>.svg` | Crops and herbs | square | |
| `items/seed/<id>.svg` | Seeds (one per crop key; without one, the crop art is shown smaller) | square | |
| `items/pet/<id>.svg` | Spirit pets | square | |
| `skills/<id>.svg` | Life-skill icons (Character › Life, hunting styles) | square | An emblem of the craft (a tool, a gesture, an object), not a portrait. |
| `techniques/<id>.svg` | Cultivation arts (Character › Arts) | square | An emblem of the art: a scroll, a symbol or an effect in its element’s colour. |
| `spots/<id>.svg` | Meditation spots (Cultivate, Meditation) | square | A small landscape vignette of the place. |
| `roots/<element>.svg` | Spirit roots (Cultivate › Path) | square | The element as a living root or seed of energy. |
| `blessings/<id>.svg` | Dao Rites blessings (shrine) | square | A votive emblem: incense, a talisman, a sacred object. |

Square art is shown inside a rounded tile at 34–70 px, so keep the subject centred, with about 8% padding.

## 3. Order of work

1. **Creatures** (30/140 done). Each zone's guardian and elite first, then the rest zone by zone. These are the most visible.
2. **Zone banners** (14/14).
3. **Legendary artifacts** (14/14) and the **11 gear slots**.
4. **Items** that still show a glyph (marked *glyph* below).
5. **Icons** (section 8): life skills, cultivation arts, meditation spots, spirit roots and blessings. They show an ink seal until their art exists.

### Prompt template
```
Chinese ink-wash painting on transparent background, black ink in a few greys with sparse vermilion and gold accents,
confident brush strokes, dry-brush texture, elegant xianxia mood, strong silhouette, no text, no frame.
Subject: <the line from the list below>
Square 1:1, subject centred / facing left, simple SVG shapes, no heavy filters.
```

## 4. Creatures

### 1. The Bamboo Hollows (Mortal Body)

*Below the burned terraces of Cloudpeak, a sea of bamboo has grown over ten thousand years of silence. Fog pools in its hollows like milk in a bowl, and the mist foxes who rule it shed fangs the way trees shed leaves; everything that dies here has one caught in its fur or its pockets. Every hunter Cloudpeak ever trained took their first blood in these hollows.*

- ⬜ `creatures/bamboo_hollows_silver_kit` — **Silver-Plumed Bamboo Kit**, *Thief of Shiny Stones*.
  A spirit beast, natural anatomy with one uncanny feature. A silver-furred fox kit no longer than a forearm, forever stealing fallen spirit grass and river stones and stuffing them into hollow bamboo. Herb-disciples call it a lucky omen.
- ⬜ `creatures/bamboo_hollows_jade_ring_viper` — **Jade-Ring Bamboo Viper**, *The Green Lash*.
  A spirit beast, natural anatomy with one uncanny feature. A slender green viper striped with pale rings, almost invisible against the bamboo. Its venom numbs rather than kills, which is how it swallows prey larger than its own head.
- ⬜ `creatures/bamboo_hollows_hollow_wisp` — **Hollow-Stalk Wisp**, *Breath in the Bamboo*.
  A translucent spirit, drawn in thin wisps and pale washes. A pale flicker that lives inside hollow bamboo and whistles when the wind passes through. Blades pass through it like smoke.
- ⬜ `creatures/bamboo_hollows_ink_paw_bear` — **Ink-Pawed Bamboo Bear**, *Glutton of the Shoots*.
  A spirit beast, natural anatomy with one uncanny feature. A round, black-and-white bear that eats its weight in spirit bamboo shoots each day and resents any interruption. It looks soft.
- ✅ `creatures/bamboo_hollows_ruin_scavenger` — **Cloudpeak Ruin-Scavenger**, *Grave-Robber of the Terraces*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. Mortals and failed outer disciples from the Qingyun Border Market who dig through Cloudpeak's ruins for anything that still glows. They know half a breathing technique and a whole vocabulary of curses.
- ✅ `creatures/bamboo_hollows_mistweaver_moth` — **Mist-Weaver Moth**, *Painter of False Paths*.
  A spirit beast, natural anatomy with one uncanny feature. A moth the size of a hand-fan whose wings shed glittering, fog-coloured dust. Breathe it and the bamboo seems to shift, and every path doubles back on itself.
- ⬜ `creatures/bamboo_hollows_husk_sentinel` — **Bamboo-Husk Sentinel**, *Sparring Puppet of a Dead Sect*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. A man-sized training puppet of lashed bamboo and talisman paper, still walking its patrol through the hollows. It strikes in the stiff forms of an old sparring manual.
- ⬜ `creatures/bamboo_hollows_greytail_fox` — **Grey-Tail Mist Fox**, *Hunter in the Fog*.
  A spirit beast, natural anatomy with one uncanny feature. A grown mist fox, lean and grey, that hunts by wrapping prey in fog and striking from three directions at once. Two of the three are illusions.
- ✅ `creatures/bamboo_hollows_withered_shade` — **Withered Disciple's Shade**, *Who Still Waits for Roll-Call* — **elite**, a bigger, scarred or crowned version.
  An undead creature, gaunt and tattered, ink bleeding at the edges. A thin grey shade in the tatters of an outer disciple's robe, drifting between the ruined dormitories. It fights with a broken practice sword and a scream that freezes the meridians.
- ✅ `creatures/bamboo_hollows_ironclaw_fox` — **Ironclaw Mist Fox**, *Matriarch of the Bamboo Fog* — **guardian**, make it grand.
  A spirit beast, natural anatomy with one uncanny feature. The great vixen who leads every fox in the hollows, her claws as hard as tempered iron and her fog thick enough to swallow a hunting party. She fights alone, as a duel, and expects the same of you.

### 2. The Misty Thickets (Qi Condensation I)

*Past the bamboo sea the land falls into a valley of thorn, cedar and endless fog: the old road to Azure Mist Spirit Valley. The jade stags shed their antlers here each autumn, and everything in the thickets gnaws them for the Qi locked inside. Bandits, sprites and disgraced swordsmen hunt the same trails, and the fog hides them all.*

- ⬜ `creatures/misty_thickets_fog_hare` — **Fog-Hopper Hare**, *Gone Before the Grass Bends*.
  A spirit beast, natural anatomy with one uncanny feature. A long-eared grey hare that leaps from fog bank to fog bank, vanishing between bounds. It is mostly harmless, apart from hind legs that can crack a shin.
- ⬜ `creatures/misty_thickets_dew_sprite` — **Dewdrop Mist Sprite**, *Giggle in the Fog*.
  A translucent spirit, drawn in thin wisps and pale washes. A tiny figure of condensed fog with dew-bead eyes, which giggles, pinches and steals. Swords pass straight through it; a talisman pops it like a soap bubble.
- ⬜ `creatures/misty_thickets_quill_hog` — **Needle-Quill Thicket Hog**, *Bristle of the Undergrowth*.
  A spirit beast, natural anatomy with one uncanny feature. A squat hog covered in brown quills as long as chopsticks, which it rattles before it charges. A sword swung at it meets a pincushion.
- ⬜ `creatures/misty_thickets_fog_kite` — **Grey Fog Kite**, *Shadow on the Mist*.
  A spirit beast, natural anatomy with one uncanny feature. A grey raptor with a wingspan wider than a man is tall, which hunts by diving out of the fog. Its talons can lift a goat.
- ⬜ `creatures/misty_thickets_greenscarf_bandit` — **Green-Scarf Bandit**, *Toll-Taker of the Valley Road*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. A Qi Condensation bandit in a green scarf who collects 'road tolls' from travellers bound for Azure Mist with a rusted sabre. He fights dirty and runs early.
- ⬜ `creatures/misty_thickets_weeping_banyan` — **Weeping Fog Banyan**, *The Tree That Swallows Travellers*.
  A translucent spirit, drawn in thin wisps and pale washes. A banyan spirit whose hanging roots drip fog and seize anything that walks beneath them. Its trunk is crowded with knots that look like faces.
- ⬜ `creatures/misty_thickets_sword_washer` — **Disgraced Sword-Washer**, *Outcast of Azure Peak*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. A former Azure Peak outer disciple, expelled for losing a duel he was always meant to lose. He haunts the thickets with a beautifully kept sword and a terrible temper.
- ⬜ `creatures/misty_thickets_jade_stag` — **Jade-Antlered Mist Stag**, *Crown of Green Light*.
  A spirit beast, natural anatomy with one uncanny feature. A towering white stag whose antlers crystallise the forest's Wood Qi into translucent green jade. It is docile until hunted, then terrifying.
- ✅ `creatures/misty_thickets_shrine_lion` — **Moss-Eyed Shrine Lion**, *Guardian of the Roadside Altar* — **elite**, a bigger, scarred or crowned version.
  A made thing (puppet, golem, array-guardian), joints and seams visible. A stone guardian lion that stepped down from a ruined roadside shrine and never went back. It moves with a grinding slowness that turns suddenly fast.
- ✅ `creatures/misty_thickets_antler_king` — **Antler-King of the Thousand Fogs**, *Sovereign of the Valley Mist* — **guardian**, make it grand.
  A spirit beast, natural anatomy with one uncanny feature. An ancient jade stag the size of a war elephant, whose antlers have grown into a forest of green crystal tangled with fog. It rules the thickets and meets one challenger at a time.

### 3. Ironback Ravine (Qi Condensation II)

*A wound in the hills where cold-iron veins break the surface and everything that lives there grows armour to match. Ironback boars plough the gravel, rock lizards bask on rust-red stone, and rogue disciples temper their bodies by fighting whatever the ravine produces. Every hunter leaves with hide-plates in the pack and bruises to the bone.*

- ⬜ `creatures/ironback_ravine_pebble_skink` — **Pebble-Back Skink**, *Stone That Bites*.
  A spirit beast, natural anatomy with one uncanny feature. A fat lizard with a back of fused pebbles, indistinguishable from the scree until it bites an ankle. Its belly is soft.
- ⬜ `creatures/ironback_ravine_razorwing_swift` — **Razorwing Swift**, *Sparks on the Cliff*.
  A spirit beast, natural anatomy with one uncanny feature. A small grey swift whose wing-edges are lined with iron-hard feathers. Flocks pour through the ravine in shrieking curtains that cut exposed skin.
- ⬜ `creatures/ironback_ravine_rattle_pangolin` — **Rattle-Scale Pangolin**, *The Rolling Fortress*.
  A spirit beast, natural anatomy with one uncanny feature. A pangolin the size of a hound, its overlapping scales thick as roof tiles. Threatened, it rolls into a ball and comes downhill at you.
- ⬜ `creatures/ironback_ravine_rockslide_echo` — **Rockslide Echo**, *Voice Under the Scree*.
  A translucent spirit, drawn in thin wisps and pale washes. A spirit of dust and grinding stone that rises wherever a rockslide once buried someone. It howls with the voices of the dead and throws rubble.
- ⬜ `creatures/ironback_ravine_broken_sabre` — **Broken-Sabre Rogue**, *Body-Tempering Renegade*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. A renegade disciple who stole a body-tempering manual and fled to the ravine to finish it alone. His skin is grey and hard as boiled leather, and blades bounce off it.
- ⬜ `creatures/ironback_ravine_slag_monitor` — **Slag-Tongue Rock Monitor**, *Basker on the Hot Stones*.
  A spirit beast, natural anatomy with one uncanny feature. A monitor lizard the length of a cart, whose forked tongue drips molten slag. It basks on rocks warmed from below by something deep in the ravine.
- ⬜ `creatures/ironback_ravine_quarry_ox` — **Rusted Quarry Ox**, *Hauler of a Dead Mine*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. A bronze-and-iron ox construct built to haul ore carts, still walking the ravine's old rail grooves alone. It charges anything on its tracks.
- ⬜ `creatures/ironback_ravine_ironback_boar` — **Ironback Boar**, *Bull of the Gravel*.
  A spirit beast, natural anatomy with one uncanny feature. A boar as heavy as an ox, its back armoured in plates of iron-hard hide. It charges straight through rock walls.
- ✅ `creatures/ironback_ravine_gravecrag_ghoul` — **Gravecrag Ghoul**, *Eater of the Buried* — **elite**, a bigger, scarred or crowned version.
  An undead creature, gaunt and tattered, ink bleeding at the edges. A gaunt undead miner with skin turned to grey shale, which crawls out of the ravine's collapsed tunnels to feed. It hits with the weight of a falling rock.
- ✅ `creatures/ironback_ravine_mountain_splitter` — **Ironback Mountain-Splitter**, *Patriarch of the Ravine* — **guardian**, make it grand.
  A spirit beast, natural anatomy with one uncanny feature. The patriarch of the ironback herd, a boar the size of a house whose back-plates have fused with raw cold-iron ore. When it charges, the whole ravine trembles.

### 4. The Blood-Lotus Marshes (Qi Condensation III)

*Below the hot springs of Crimson Lotus Gorge the water runs warm, red and shallow, and blood-lotus grows in carpets that smell of honey and rot. Three-eyed crows nest in the reeds and shed their crimson plumes over everything that dies, and the drowned do not always stay drowned. Travellers to the Gorge come here for herbs and pearls, and learn to fear the lanterns at dusk.*

- ⬜ `creatures/lotus_marshes_steam_toad` — **Scalding Steam Toad**, *Bellows of the Shallows*.
  A spirit beast, natural anatomy with one uncanny feature. A warty red toad the size of a dog, which inflates its throat and spits jets of scalding steam. It sits in the hot shallows all day, too lazy to chase anything.
- ⬜ `creatures/lotus_marshes_blood_crow` — **Three-Eyed Blood-Lotus Crow**, *Carrion Omen*.
  A spirit beast, natural anatomy with one uncanny feature. A crimson-feathered crow with a third eye in its brow, flying in screaming flocks that feed on spilled Qi. Its shriek rattles the soul.
- ⬜ `creatures/lotus_marshes_will_lantern` — **Marsh Will-o'-Lantern**, *Light That Leads Astray*.
  A translucent spirit, drawn in thin wisps and pale washes. A floating light like a paper lantern that bobs over the marsh at dusk, leading travellers into deep mud. Swords cut nothing but its glow.
- ⬜ `creatures/lotus_marshes_mire_leech` — **Red-Mud Mire Leech**, *Two Where There Was One*.
  A spirit beast, natural anatomy with one uncanny feature. A leech as long as an arm, which lurks in warm red mud and latches onto anything that wades. Cut it in half and you have two leeches.
- ⬜ `creatures/lotus_marshes_drowned_ferryman` — **Drowned Lantern-Bearer**, *Walker of the Sunken Causeway*.
  An undead creature, gaunt and tattered, ink bleeding at the edges. A bloated corpse in a ferryman's straw cape, carrying a dead lantern along the sunken causeways. It drags its victims under to keep it company.
- ⬜ `creatures/lotus_marshes_peach_acolyte` — **Peach-Blossom Acolyte**, *Heir to a Borrowed Legacy*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. A handsome young cultivator in pink-trimmed robes, one of many self-proclaimed heirs to a legendary flower-reaper. He fights with charm-powder and a steel-ribbed fan.
- ⬜ `creatures/lotus_marshes_bloodcrest_heron` — **Blood-Crest Marsh Heron**, *Spear of the Reeds*.
  A spirit beast, natural anatomy with one uncanny feature. A crimson-crested heron taller than a man, which spears fish and frogs with a beak like a lance. It strikes from perfect stillness and takes wing at the first glint of a blade.
- ⬜ `creatures/lotus_marshes_rotjaw_crocodile` — **Rot-Jaw Mud Crocodile**, *The Log That Wasn't*.
  A spirit beast, natural anatomy with one uncanny feature. A crocodile as long as a boat, its hide caked in red mud and blood-lotus roots. It lies like a log in the shallows for days.
- ✅ `creatures/lotus_marshes_crow_mother` — **Crow-Mother of the Third Eye**, *Queen of the Carrion Flock* — **elite**, a bigger, scarred or crowned version.
  A spirit beast, natural anatomy with one uncanny feature. A blood-lotus crow grown to the size of an eagle, her third eye wide open and burning red. She commands every flock in the marsh.
- ✅ `creatures/lotus_marshes_nine_petal_lotus` — **Nine-Petal Blood Lotus**, *Demon Bloom of the Sunken Pool* — **guardian**, make it grand.
  A demon, sharp angular silhouette, a little vermilion in the eyes or wounds. A demon lotus as wide as a courtyard, rooted in the marsh's deepest pool, whose nine crimson petals each hide a mouth. Its roots drag down whatever the crows have marked.

### 5. The Cold-Iron Caverns (Foundation Establishment)

*Under the mountains between Cloudpeak and the Jade Metropolis runs a maze of frozen quarries, cut ten thousand years ago and never closed. Cold-iron veins glitter in the dark, ore spirits drift through solid stone, and golems raised by a forgotten order still guard halls nobody visits. Every guardian here was built around a heartstone, and every smuggler in the Metropolis wants one.*

- ⬜ `creatures/coldiron_caverns_lantern_bat` — **Lantern-Eye Cave Bat**, *Blink in the Dark*.
  A spirit beast, natural anatomy with one uncanny feature. A pale cave bat whose eyes glow like twin lanterns, roosting in swarms on the frozen ceilings. It dives at warm bodies to drink a little blood and Qi.
- ⬜ `creatures/coldiron_caverns_quartzback_crawler` — **Quartzback Crawler**, *Crystal on Legs*.
  A spirit beast, natural anatomy with one uncanny feature. A crab-like creature with a shell of spirit quartz, scuttling along the cavern walls. It pinches hard and hides in crevices.
- ⬜ `creatures/coldiron_caverns_ore_sprite` — **Wandering Ore Sprite**, *Spark in the Vein*.
  A translucent spirit, drawn in thin wisps and pale washes. A spirit of living ore that drifts through solid rock and surfaces as a glittering, half-formed figure. It hurls shards of iron and flees back into the walls.
- ⬜ `creatures/coldiron_caverns_cave_wyrmling` — **Pale Cave Wyrmling**, *Blind Child of the Deep*.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. A blind, pale wyrmling the length of a horse, with stubby wings it will never use and a mouth full of needles. It hunts by tremor and shrugs off spells with the stubborn Qi of all dragons.
- ⬜ `creatures/coldiron_caverns_miner_revenant` — **Cold-Iron Miner's Revenant**, *Swings Until the Shift Ends*.
  An undead creature, gaunt and tattered, ink bleeding at the edges. A frozen corpse in a miner's leather apron, still swinging a pick against the walls. It attacks anyone who interrupts its shift.
- ⬜ `creatures/coldiron_caverns_black_lamp` — **Black-Lamp Smuggler**, *Ore-Thief of the Jade Metropolis*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. A smuggler in a soot-blackened mask, carrying a lamp shuttered to show no light. Black-Lamp crews mine the caverns without licence and sell heartstones through back rooms of the Metropolis auctions.
- ⬜ `creatures/coldiron_caverns_spear_centipede` — **Hanging Spear Centipede**, *Stalactite That Strikes*.
  A spirit beast, natural anatomy with one uncanny feature. A centipede longer than a dragon boat, armoured in grey plates, which hangs from the cave roof disguised as a stalactite and drops onto its prey. Its plates turn aside flying swords.
- ⬜ `creatures/coldiron_caverns_sentry_golem` — **Cold-Iron Sentry Golem**, *Watcher of the Sealed Halls*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. A golem of cold iron and quartz, taller than a gate, which stands motionless until something crosses its line. Then it does not stop.
- ✅ `creatures/coldiron_caverns_old_silt_coil` — **Old Silt-Coil**, *Cave Wyrm of the Black Lake* — **elite**, a bigger, scarred or crowned version.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. An ancient cave wyrm coiled in the underground lake at the bottom of the quarries, pale, blind and as long as a city street. It surges out of the black water without warning.
- ✅ `creatures/coldiron_caverns_frost_golem` — **Frost-Armoured Stone Golem**, *Sentinel of the Forgotten Order* — **guardian**, make it grand.
  A made thing (puppet, golem, array-guardian), joints and seams visible. The great guardian of the caverns, a golem of cold iron and quartz rimed in permanent frost, raised as a sentry by the old sect. It still obeys orders no one remembers.

### 6. The Frostveil Steppe (Golden Core)

*North of the passes the land opens into a white steppe under the broken sky of the Frostveil Shattered Star Domain, where star-fragments lie half-buried in the snow. Frost wolves run the plains in packs, ice wraiths ride the blizzards, and deserters from the Snow Queen's purges hide in the drifts. The cold here is a living thing, and it is patient.*

- ⬜ `creatures/frostveil_steppe_rime_ptarmigan` — **Rime Ptarmigan**, *Snow That Takes Flight*.
  A spirit beast, natural anatomy with one uncanny feature. A white grouse with feathers of frozen rime, bursting from the snow in thunderous flocks. Its wings fling shards of ice.
- ⬜ `creatures/frostveil_steppe_frostfang_runner` — **Frostfang Runner**, *Young Wolf of the Pack*.
  A spirit beast, natural anatomy with one uncanny feature. A young frost wolf, white-furred and long-legged, with ivory fangs that never warm. It runs in packs of a dozen and hunts anything that falls behind.
- ⬜ `creatures/frostveil_steppe_whiteout_wraith` — **Whiteout Wraith**, *Rider of the Blizzard*.
  An undead creature, gaunt and tattered, ink bleeding at the edges. A spectre of snow and old grief that rides the blizzards and freezes travellers solid with a touch. Blades cut through it like snowfall.
- ⬜ `creatures/frostveil_steppe_rimehorn_aurochs` — **Rime-Horn Aurochs**, *Thunder Across the Snow*.
  A spirit beast, natural anatomy with one uncanny feature. A massive shaggy aurochs with horns rimed in permanent ice, roaming the steppe in herds of hundreds. Its thick wool swallows flying swords.
- ⬜ `creatures/frostveil_steppe_deserter` — **Frostveil Deserter**, *Exile of the Purge*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. A Golden Core soldier who fled during the Snow Queen's purge of her treacherous uncles and now hides in the drifts. Deserters fight with the desperation of the condemned.
- ⬜ `creatures/frostveil_steppe_star_shard_icewalker` — **Star-Shard Icewalker**, *Fragment of a Broken Sky*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. A figure of ice built around a fallen star-fragment, walking the steppe in perfectly straight lines and crushing whatever lies in its path. Flying swords shatter on its ice.
- ⬜ `creatures/frostveil_steppe_blizzard_shrike` — **Blizzard Shrike**, *Butcher of the White Wind*.
  A spirit beast, natural anatomy with one uncanny feature. A grey shrike the size of a hawk that impales its prey on spikes of ice it raises from the snow. Its cry calls blizzards.
- ⬜ `creatures/frostveil_steppe_greatfang_wolf` — **Greatfang Frost Wolf**, *Alpha of the White Pack*.
  A spirit beast, natural anatomy with one uncanny feature. A frost wolf the size of a horse, alpha of its pack, with ivory fangs as long as daggers. It howls and the snow answers.
- ✅ `creatures/frostveil_steppe_frozen_bannerman` — **Frozen Bannerman of the Uncles**, *Who Never Lowered the Flag* — **elite**, a bigger, scarred or crowned version.
  An undead creature, gaunt and tattered, ink bleeding at the edges. A frozen standard-bearer wrapped in ice, his banner still raised, marching the steppe at the head of a column of the dead. He fights with the banner-pole and the cold of a hundred winters.
- ✅ `creatures/frostveil_steppe_white_calamity` — **White Calamity**, *Moon-Swallowing Wolf of Frostveil* — **guardian**, make it grand.
  A spirit beast, natural anatomy with one uncanny feature. The great frost wolf of the steppe, white as the void between stars and large enough to blot out the moon when she leaps. Every pack on the steppe answers her howl.

### 7. The Ashen Blade Wastes (Nascent Soul)

*A grey plain where ash falls instead of snow and every hill is a burial mound. Blades from a hundred wars lie half-buried in the dust, some still whispering, and the war-beasts of dead armies roam where their legions fell. The War-Queen's banners march along its edge, and somewhere in the ash a reborn war-god is waiting to remember himself.*

- ⬜ `creatures/ashen_wastes_ash_vulture` — **Grey-Crowned Ash Vulture**, *Patience of the Battlefield*.
  A spirit beast, natural anatomy with one uncanny feature. A huge grey vulture that circles the Wastes for days, waiting for something to die. When nothing obliges, it helps.
- ⬜ `creatures/ashen_wastes_ash_ghoul` — **Ash Ghoul**, *Hunger of the Fallen*.
  An undead creature, gaunt and tattered, ink bleeding at the edges. A corpse caked in grey ash that rises from the burial mounds at dusk, hungry for warm Qi. Ghouls come in crowds.
- ⬜ `creatures/ashen_wastes_orphaned_blade` — **Orphaned Blade Spirit**, *Sword Without a Hand*.
  A translucent spirit, drawn in thin wisps and pale washes. A sword that lost its master and grew a spirit of its own, rising from the dust to fight anything that carries a blade. It parries steel with steel.
- ⬜ `creatures/ashen_wastes_ironmask_hound` — **Ironmask War-Hound**, *Bred for the Charge*.
  A spirit beast, natural anatomy with one uncanny feature. A war-hound as big as a pony, with a face of riveted iron grown into its skull. Packs of them still hunt the Wastes long after their handlers died.
- ⬜ `creatures/ashen_wastes_broken_banner` — **Broken-Banner Scavenger**, *Survivor of the Twelve Banners*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. A Nascent Soul mercenary from one of the twelve banners the War-Queen conquered, now picking the battlefields for blades to sell. A veteran of a hundred fights, he parries a sword with ease.
- ⬜ `creatures/ashen_wastes_cinderscale_drake` — **Cinder-Scale War Drake**, *Mount of a Dead Cavalry*.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. A wingless drake with scales of black cinder, once bred as a cavalry mount and still wearing its rusted barding. It breathes ash-choked fire and charges like a falling wall.
- ⬜ `creatures/ashen_wastes_siege_mantis` — **Bronze Siege Mantis**, *Engine of a Fallen Empire*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. A siege construct of bronze and talisman-iron in the shape of a mantis, three storeys tall, built to cut down city walls. A few still stalk the Wastes.
- ⬜ `creatures/ashen_wastes_cinder_howl` — **Cinder-Howl Demon**, *Voice of the Burning Wind*.
  A demon, sharp angular silhouette, a little vermilion in the eyes or wounds. A demon of hot ash and bone that rides the Wastes' firestorms, howling in the voices of the burned. It moves in gusts too fast to follow.
- ✅ `creatures/ashen_wastes_blood_trial_revenant` — **Revenant of the Blood Trial**, *One of the Ninety-Nine* — **elite**, a bigger, scarred or crowned version.
  An undead creature, gaunt and tattered, ink bleeding at the edges. A dead swordsman in the red sash of the Dugu clan, still fighting the duel that killed him. He is one of the ninety-nine who fell in the clan's blood trial.
- ✅ `creatures/ashen_wastes_unburied_marshal` — **The Unburied Marshal**, *General of Ten Thousand Graves* — **guardian**, make it grand.
  An undead creature, gaunt and tattered, ink bleeding at the edges. The ghost-general of the Ashen Blade Wastes, a towering figure in ash-steel armour who commands the dead of every war fought here. His sabre is said to have taken ten thousand lives.

### 8. Crimson Wyrm Trench (Soul Transformation)

*South of the Ashen Blade Wastes the earth splits open into a fissure so deep its floor glows like a furnace door. War-Queen Feng Ling's legions cut wyrm scale from the upper ledges and sell the hearts to the forges; nothing that climbs lower comes back unburned. At the bottom, something enormous breathes, slow as a bellows.*

- ⬜ `creatures/wyrm_trench_cinder_salamander` — **Cinder Salamander**, *Ledge-Crawler*.
  A spirit beast, natural anatomy with one uncanny feature. Fat red lizards that bask on the trench lip and lick cinders off the rock. Their meat is spicy enough to make a Nascent Soul elder weep, and the legion cooks prize it for exactly that reason.
- ⬜ `creatures/wyrm_trench_slag_imp` — **Slag Imp**, *Furnace Thief*.
  A demon, sharp angular silhouette, a little vermilion in the eyes or wounds. Knee-high demons of cooling slag that scurry through the forge tunnels stealing anything bright. They are cowards alone and a plague in packs, and they shriek like quenched iron when struck.
- ⬜ `creatures/wyrm_trench_magma_golem` — **Magma Golem**, *Walking Furnace*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. Hulking shapes of crusted basalt with rivers of magma for veins. They lumber along the trench walls, and wherever they stop, the rock softens and runs.
- ⬜ `creatures/wyrm_trench_ember_wyrmling` — **Ember Wyrmling**, *Hatchling of the Deep Fissure*.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. Young flame wyrms the length of a horse, all teeth and ambition. They hunt in pairs on the middle ledges and fight one another over every scrap.
- ⬜ `creatures/wyrm_trench_cinder_wraith` — **Cinder Wraith**, *Ghost of the Lower Shafts*.
  An undead creature, gaunt and tattered, ink bleeding at the edges. Pale figures of drifting ash that wander the lower shafts with their pickaxes still in hand. They were miners once, sent down for wyrm-hearts by masters long dead.
- ⬜ `creatures/wyrm_trench_lava_drake` — **Lava Drake**, *Rider of the Rising Heat*.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. Lean, winged cousins of the flame wyrms that ride the trench's rising heat like hawks. They dive on anything that moves on the ledges and are gone before the screaming starts.
- ⬜ `creatures/wyrm_trench_heart_eater` — **Heart-Eater Renegade**, *Swallower of Embers*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. Deserters from the old war-banners who came down into the trench to eat wyrm-hearts raw. It makes them strong.
- ⬜ `creatures/wyrm_trench_pyre_fiend` — **Pyre Fiend**, *Smelter of Souls*.
  A demon, sharp angular silhouette, a little vermilion in the eyes or wounds. A demon of white-hot iron with a furnace burning where its chest should be. It drags its victims into its own belly and smelts them for their Qi.
- ✅ `creatures/wyrm_trench_ashwing_matriarch` — **Ashwing Matriarch**, *Mother of the Updraft* — **elite**, a bigger, scarred or crowned version.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. The great she-drake who rules the trench's rising winds, with wings broad enough to shade a war tent. When she screams, every drake in the trench takes flight at once.
- ✅ `creatures/wyrm_trench_huoluan` — **Huoluan, the Trench Sovereign**, *Heart of the Crimson Fissure* — **guardian**, make it grand.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. The ancient flame wyrm coiled at the bottom of the trench, the furnace that keeps every forge in the Wastes alive. Its breath is the heat of the Wastes; when it wakes, the black sand runs like water.

### 9. The Abyss Underways (Void Tribulation)

*Below the Velvet Abyss Citadel a second city hangs upside down in the dark, a maze of galleries strung with night-black silk. Fox-fire burns where no fox walks, the ghost lanterns of the Dark Market drift down from above, and Cardinal Yin's broken blood altars still drip into the lower halls. Empress Ye Mo calls it the cellar; her executioners call it the drain.*

- ⬜ `creatures/abyss_underways_silk_crawler` — **Velvet Silk-Crawler**, *Spinner of the Upper Galleries*.
  A spirit beast, natural anatomy with one uncanny feature. Spiders the size of hounds, their legs furred in violet. They string the upper galleries with silk so fine it is sold above as court gauze, and they eat the people who come down to steal it.
- ⬜ `creatures/abyss_underways_lantern_moth` — **Ghost-Lantern Moth**, *Drifter of the Dark Market*.
  A translucent spirit, drawn in thin wisps and pale washes. Pale moths whose wings glow like paper lanterns, drifting down from the Ghost-Lantern Market above. A swarm of them looks like a festival.
- ⬜ `creatures/abyss_underways_fox_phantasm` — **Foxfire Phantasm**, *Illusion Without a Fox*.
  A translucent spirit, drawn in thin wisps and pale washes. Shapes of blue fox-fire that wear the face of whoever their victim loves best. They lure travellers down side-galleries and leave them there to starve, smiling.
- ⬜ `creatures/abyss_underways_nether_hound` — **Nether Hound**, *Sniffer of Blood-Debts*.
  A demon, sharp angular silhouette, a little vermilion in the eyes or wounds. Lean black hounds with ember eyes that run the lower galleries in packs. They are the Abyss's debt collectors; anyone who owes the court blood is found by them eventually.
- ⬜ `creatures/abyss_underways_altar_husk` — **Blood-Altar Husk**, *Leftover of the Cardinal's Work*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. Lumbering figures of red stone and old bone, cobbled together from the broken blood altars Ye Xuan raised at the outer gates. They wander the lower halls dripping, looking for something to fill.
- ⬜ `creatures/abyss_underways_widow_spinner` — **Widow-Queen Spinner**, *Weaver of the Hanging Halls*.
  A spirit beast, natural anatomy with one uncanny feature. A bloated spider-queen as large as a cart, her web strung across whole galleries like the rigging of a sunken ship. Smaller crawlers tend and feed her.
- ⬜ `creatures/abyss_underways_velvet_assassin` — **Exiled Velvet Assassin**, *Knife from the Feast of Unmasking*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. Courtiers who lost the Empress's favour and fled downward instead of upward. They kept their masks, their knives and their manners, and they kill with all three.
- ⬜ `creatures/abyss_underways_nether_marquis` — **Nether Marquis**, *Fiend of the Lower Courts*.
  A demon, sharp angular silhouette, a little vermilion in the eyes or wounds. A tall fiend in rotting court silk with a smile that splits its head in half. The marquises hold court in the deepest halls, judging lesser demons with all the cruelty of the court above.
- ✅ `creatures/abyss_underways_nine_mirror_vixen` — **Nine-Mirror Vixen**, *Mother of False Corridors* — **elite**, a bigger, scarred or crowned version.
  A translucent spirit, drawn in thin wisps and pale washes. A great fox of mirror-silver fire with nine tails, each reflecting a different corridor. Hunters who chase her follow the wrong tail and walk into walls, pits and each other.
- ✅ `creatures/abyss_underways_yinsi` — **Yinsi, the Underweaver**, *Regent of the Hanging Dark* — **guardian**, make it grand.
  A demon, sharp angular silhouette, a little vermilion in the eyes or wounds. The spider-demoness who rules the Underways from a palace of hanging silk, older than the Velvet throne itself. Every thread in the dark ends in her fingers.

### 10. Thunder Roc Peaks (Dao Sovereign)

*A crown of black crags rises out of the Nine Provinces toward the Upper Realm, and every summit is a lightning rod. Thunder rocs nest on the peaks, storm-pilgrims climb the passes to be struck on purpose, and the Tribunal's sky-riders patrol the last ascent to the Citadel. The weather here is a gatekeeper, and it has opinions.*

- ⬜ `creatures/roc_peaks_thunderhorn_ibex` — **Thunderhorn Ibex**, *Cliff-Leaper*.
  A spirit beast, natural anatomy with one uncanny feature. Shaggy blue-grey goats whose spiral horns draw sparks from the air. They leap between ledges no climber could reach and charge anything that stands still.
- ⬜ `creatures/roc_peaks_squall_sprite` — **Squall Sprite**, *Spark in the Wind*.
  A translucent spirit, drawn in thin wisps and pale washes. Crackling motes of storm-Qi that dance in the passes before a thunderhead. One stings.
- ⬜ `creatures/roc_peaks_roc_fledgling` — **Thunder Roc Fledgling**, *Nestling of the Black Crags*.
  A spirit beast, natural anatomy with one uncanny feature. Year-old rocs already larger than a man, too heavy to soar and too proud to walk. They flap from crag to crag shrieking, and attack anything that comes near the nests.
- ⬜ `creatures/roc_peaks_rod_sentinel` — **Lightning-Rod Sentinel**, *Tribunal Marker-Stone*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. Iron pillars carved like stern officials, planted along the ascent by the Upper Tribunal. When a trespasser passes, they wake, walk and call down the lightning.
- ⬜ `creatures/roc_peaks_stormcaller_ascetic` — **Stormcaller Ascetic**, *Pilgrim of the Ninth Thunder*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. Half-mad cultivators who climb the peaks to be struck by lightning, believing each bolt brings them nearer to Heaven. Their bodies are mapped in scars and their eyes are the colour of storms.
- ⬜ `creatures/roc_peaks_lightning_qilin` — **Lightning Qilin**, *Auspice of the High Pass*.
  A celestial being, serene and vast, gold-leaf highlights. A scaled, hoofed beast wreathed in blue fire that runs on the wind itself. Its appearance is said to herald a sage's birth; on these peaks it usually heralds being trampled.
- ⬜ `creatures/roc_peaks_tribulation_remnant` — **Tribulation Remnant**, *Leftover Lightning*.
  A translucent spirit, drawn in thin wisps and pale washes. A shape of white lightning that wears the outline of a cultivator mid-scream. Remnants haunt the high passes, and anyone close to a breakthrough can feel them gathering.
- ⬜ `creatures/roc_peaks_thunder_roc` — **Thunder Roc**, *Wing Over the Peaks*.
  A spirit beast, natural anatomy with one uncanny feature. A grown roc, its wingspan wide enough to darken a village and its feathers crackling with stored storm. It hunts storm-pilgrims, ibex and, when hungry, Tribunal patrols.
- ✅ `creatures/roc_peaks_tribunal_skyrider` — **Tribunal Sky-Rider**, *Cloud-Lancer of the Ascent* — **elite**, a bigger, scarred or crowned version.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. Armoured lancers of the Upper Tribunal on grey roc-back, guarding the last ascent to the Citadel. Their lances throw lightning, and they deliver their verdicts at a gallop.
- ✅ `creatures/roc_peaks_kunlei` — **Kunlei, the Storm-Roc Ancestor**, *Lord of Nine Thunders* — **guardian**, make it grand.
  A spirit beast, natural anatomy with one uncanny feature. The eldest roc of the peaks, its feathers black as thunderheads and its eyes two forked bolts. When Kunlei spreads its wings, the whole range becomes a storm.

### 11. The Sea of Clouds (Mahayana Ascension)

*Beneath the floating Citadel of the Upper Realm an ocean of cloud rolls from horizon to horizon, deep enough to drown a mountain. Cloud whales sound in its billows, celestial sentinels stand on islands of white jade, and the Heavenly Hounds bay at anyone who climbs the Verdict Stair without leave. Look down and you see the Nine Provinces; look up and you see the Tribunal's foundations, and the chains.*

- ⬜ `creatures/cloud_sea_cloud_skate` — **Cloud Skate**, *Glider of the Lower Billows*.
  A spirit beast, natural anatomy with one uncanny feature. Flat, pale rays that glide just beneath the cloud surface and rise to snatch birds and careless pilgrims. Their sting numbs the meridians for an hour.
- ⬜ `creatures/cloud_sea_heavenly_hound` — **Heavenly Hound**, *Bayer at Trespassers*.
  A celestial being, serene and vast, gold-leaf highlights. Hounds of white fire and silver hide that run on the clouds as if on a meadow. Their baying carries down to the Nine Provinces, where it is mistaken for thunder.
- ⬜ `creatures/cloud_sea_verdict_sentinel` — **Verdict Sentinel**, *Jade Judge of the Stair*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. White-jade statues of robed judges standing on the cloud-islands beside the Verdict Stair. They step down from their plinths to pass sentence, and the sentence is usually a jade fist.
- ⬜ `creatures/cloud_sea_drowned_petitioner` — **Cloud-Drowned Petitioner**, *Ghost of the Unanswered Appeal*.
  An undead creature, gaunt and tattered, ink bleeding at the edges. Grey ghosts that drift up out of the cloud clutching petitions no one ever read. They were mortals and minor cultivators who climbed to beg the Tribunal for mercy, and fell.
- ⬜ `creatures/cloud_sea_sky_heron` — **Crowned Sky-Heron**, *Wader of the Upper Billows*.
  A celestial being, serene and vast, gold-leaf highlights. Tall white herons with crests of living jade that wade the cloud-shallows hunting cloud fish. They are sacred to the Citadel, and killing one was once a crime.
- ⬜ `creatures/cloud_sea_silver_mask` — **Silver-Mask Enforcer**, *Hand of the Cardinal*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. Masked agents of Cardinal Yin who comb the Cloud Sea for fugitives, defectors and inconvenient witnesses. Their silver masks are blank except for a single eye.
- ⬜ `creatures/cloud_sea_cloud_serpent` — **Cloud Serpent**, *Coil Beneath the Citadel*.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. A pale sea-dragon of the clouds, long as a river, that coils among the Citadel's foundations. The cloud fishermen pray to it and leave it koi.
- ⬜ `creatures/cloud_sea_cloud_wall_celestial` — **Cloud-Wall Celestial**, *Rampart of the Upper Realm*.
  A celestial being, serene and vast, gold-leaf highlights. Towering armoured celestials of light who stand where the Cloud Sea meets the Citadel's walls. They do not speak, sleep or retreat.
- ✅ `creatures/cloud_sea_hound_lord` — **Moon-Baying Hound Lord**, *Alpha of the Citadel Kennels* — **elite**, a bigger, scarred or crowned version.
  A spirit beast, natural anatomy with one uncanny feature. The great white hound who leads the Heavenly Hounds, large as a war-horse and three thousand years old. When it bays at the moon, the moon dims.
- ✅ `creatures/cloud_sea_taixu` — **Taixu, the Cloud-Sea Whale**, *Bearer of the Floating Citadel* — **guardian**, make it grand.
  A spirit beast, natural anatomy with one uncanny feature. A whale of cloud and pearl so vast that its back is a mountain range, swimming beneath the Upper Realm. Some say the Citadel floats by magic.

### 12. Ruins of the Starfall Court (Half-Step Immortal)

*On the Starfall Court's broken outer rings, terraces of pale crystal float among the wreckage of fallen stars and toppled astrolabes. For ten thousand years astrologers read Heaven's mandate here; now the charts are dark, the outer observatories abandoned, and the things that once served the Script wander the ruins without orders. Some of them are still reading.*

- ⬜ `creatures/starfall_ruins_comet_hare` — **Comet Hare**, *Streak Across the Terraces*.
  A spirit beast, natural anatomy with one uncanny feature. Silver hares with tails of trailing starlight that race across the crystal terraces too fast to follow. They burrow into fallen stars and live on starlight moss.
- ⬜ `creatures/starfall_ruins_astrolabe_drone` — **Astrolabe Drone**, *Turning Brass*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. Small brass astrolabes that float on their own and patrol the ruins, chiming like bells. When they find an intruder they spin up and fire beams of focused starlight.
- ⬜ `creatures/starfall_ruins_star_boar` — **Crater Star-Boar**, *Rooter of Fallen Stars*.
  A spirit beast, natural anatomy with one uncanny feature. Huge bristled boars with starlight in their tusks, rooting through the craters where stars have fallen. They eat star-fragments and grow as dense and heavy as iron.
- ⬜ `creatures/starfall_ruins_fallen_astrologer` — **Fallen Astrologer**, *Reader of Dark Charts*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. Astrologers of the Starfall Court who could not bear the dark charts and fled into the ruins. They wander the terraces in tattered star-robes, reciting prophecies that no longer come true.
- ⬜ `creatures/starfall_ruins_nebula_wisp` — **Nebula Wisp**, *Breath of an Unborn Star*.
  A translucent spirit, drawn in thin wisps and pale washes. Clouds of coloured gas with a faint pulse of light at their heart, drifting through the ruins like slow jellyfish. Touch one and it burns cold.
- ⬜ `creatures/starfall_ruins_seven_star_crane` — **Seven-Star Crane**, *Messenger of the Mandate*.
  A celestial being, serene and vast, gold-leaf highlights. Black-and-silver cranes marked with the seven stars of the Dipper, who once carried Heaven's mandate scrolls to the sects of the Nine Provinces. Now they circle the ruins with nowhere left to fly.
- ⬜ `creatures/starfall_ruins_constellation_archer` — **Archer of the Mandate Charts**, *Constellation Construct*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. A towering figure of stars joined by lines of silver, shaped like the Archer constellation. It steps down from the dark charts and looses arrows of starfire across the ruins.
- ⬜ `creatures/starfall_ruins_leviathan_ray` — **Starlit Leviathan Ray**, *Swimmer of the Uncharted Night*.
  A spirit beast, natural anatomy with one uncanny feature. A ray as wide as a courtyard whose back mirrors a night sky no one has ever charted. It swims the void between the Court's broken rings, feeding on falling starlight.
- ✅ `creatures/starfall_ruins_stardrake` — **Stardrake of the Dark Charts**, *Devourer of Dimmed Stars* — **elite**, a bigger, scarred or crowned version.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. A sinuous drake of black scales studded with stars that feeds on the light of dimmed chart-stars. When it coils around a fallen star, the star goes out.
- ✅ `creatures/starfall_ruins_mandate_orrery` — **The Mandate Orrery**, *Engine That Read Heaven* — **guardian**, make it grand.
  A made thing (puppet, golem, array-guardian), joints and seams visible. The great orrery at the heart of the ruins, a machine of brass rings and captive stars a mile across, turning slowly in the void. It once drove every mandate chart at once.

### 13. Nine-Heavens Relic Ruins (True Immortal)

*Where the sky thins toward the Crimson Eclipse, the shattered Nine-Heavens Pagoda drifts on islands of floating rubble, each floor a ruin from a different age. Its bells still toll for immortals dead for ten thousand years, dragon bones lie coiled across its stairs, and since Heaven raised the Echo Legion the rewritten Sons of Destiny walk its halls in ink and ash. Matriarch Chi Yue's exiles call it the attic of history.*

- ⬜ `creatures/relic_ruins_bell_spirit` — **Bronze-Bell Spirit**, *Ringer of the Nine Floors*.
  A translucent spirit, drawn in thin wisps and pale washes. Spirits that live inside the pagoda's great bronze bells and ring them at intruders. The sound alone can knock a mortal senseless and rattle an immortal's teeth.
- ⬜ `creatures/relic_ruins_ossuary_wyrmling` — **Ossuary Wyrmling**, *Bone-Coil of the Lower Stair*.
  An undead creature, gaunt and tattered, ink bleeding at the edges. Skeletons of young dragons that rattle through the lower floors searching for the bodies they lost. Their bones are dragon bone, which makes them very valuable and very hard to kill.
- ⬜ `creatures/relic_ruins_guardian_lion` — **Guardian Lion of the Ninth Step**, *Stone Warden*.
  A made thing (puppet, golem, array-guardian), joints and seams visible. Stone lions as large as elephants, a pair flanking every gate of the pagoda. They prowl when no one is looking and pounce when anyone is.
- ⬜ `creatures/relic_ruins_immortal_echo` — **Echo of a Nameless Immortal**, *Shade of the Seventh Floor*.
  A translucent spirit, drawn in thin wisps and pale washes. Translucent figures of ancient immortals who walk the upper floors, still meditating, still teaching, still fighting duels long since finished. They take every visitor for a rival.
- ⬜ `creatures/relic_ruins_phoenix_remnant` — **Cinder-Plume Phoenix Remnant**, *Ash That Will Not Rise*.
  A celestial being, serene and vast, gold-leaf highlights. Phoenixes of grey ash and dim embers that fly the pagoda's open floors in search of a fire hot enough to be reborn in. Their cries are thin, sad and very loud.
- ⬜ `creatures/relic_ruins_tomb_guard` — **Monarch's Tomb-Guard**, *Sentinel of a Drifting Tomb*.
  An undead creature, gaunt and tattered, ink bleeding at the edges. Tall armoured corpses in the colours of ancient Immortal Monarchs, guarding the floating tombs that drift among the ruins. They have stood their posts for tens of thousands of years.
- ⬜ `creatures/relic_ruins_war_god_echo` — **Echo of the War-God**, *Ashfall Revenant*.
  A translucent spirit, drawn in thin wisps and pale washes. A pale soldier of ink and ash wearing the face of Duan Lie, war-god of the Ashen Wastes, at the head of a column of Echo soldiers. It calls on its enemies to kneel as written.
- ⬜ `creatures/relic_ruins_remnant_dragon` — **Remnant True Dragon**, *Coil of the Dragon Graveyard*.
  A dragon or dragon-kin, long coiling body, scales suggested by brush hatching. An enormous dragon, half flesh and half bone, risen from the graveyard beneath the pagoda. It remembers being a sovereign of the sky and fights like one.
- ✅ `creatures/relic_ruins_exiled_genius_echo` — **Echo of the Exiled Genius**, *The Boy with the Ring* — **elite**, a bigger, scarred or crowned version.
  A translucent spirit, drawn in thin wisps and pale washes. An Echo of Lin Feng, the first Son of Destiny of this era: young, furious and lit by a ring on his finger that holds an old man's ghost. Every time, it shouts the speech the Script wrote for his triumph.
- ✅ `creatures/relic_ruins_three_crowned_revenant` — **The Three-Crowned Revenant**, *What the Monarchs Became* — **guardian**, make it grand.
  An undead creature, gaunt and tattered, ink bleeding at the edges. Three Immortal Monarchs who each swore to end the Matriarch of the Eclipse, raised by Heaven and fused into a single towering revenant with three crowned heads. It guards the pagoda's ninth floor, where the sky is thinnest.

### 14. The Unwritten Edge (Eternal Dao Monarch)

*Past the Crimson Eclipse, where Matriarch Chi Yue's wound in the sky opens onto nothing, the world simply stops being written. Ash of burned pages drifts over half-finished mountains, Correction wardens patrol the margins in red lacquer, and the Echoes of every Son of Destiny march toward the one desk at the end of everything. Somewhere ahead the Scribe is still writing, and the ink is still wet.*

- ⬜ `creatures/unwritten_edge_ink_blot` — **Ink Blot**, *A Mistake Heaven Made*.
  A translucent spirit, drawn in thin wisps and pale washes. Shapeless blots of living ink that ooze across the half-written ground, swallowing whatever they cover. Where a blot has passed, the rock beneath is simply gone, as if crossed out.
- ⬜ `creatures/unwritten_edge_margin_crawler` — **Margin Crawler**, *Thing from the Edge of the Page*.
  A spirit beast, natural anatomy with one uncanny feature. Many-legged things of grey paper and ash that live where the written world gives out. They scuttle along the lips of half-finished cliffs, eating whatever falls off.
- ⬜ `creatures/unwritten_edge_wanderer_echo` — **Echo of the Peach-Blossom Wanderer**, *A Charm Without a Man*.
  A translucent spirit, drawn in thin wisps and pale washes. An Echo of Chu Tianming, the charming wanderer of the Crimson Gorge, still smiling his peach-blossom smile in a robe of falling petals. It drifts through the ash reciting love poems to heroines who never arrive.
- ⬜ `creatures/unwritten_edge_correction_warden` — **Correction Warden**, *Red-Lacquered Enforcer*.
  A celestial being, serene and vast, gold-leaf highlights. Tall, faceless figures in armour of red lacquer, Heaven's own enforcers, who patrol the margins of the Script. Wherever a story strays, wardens are sent to bring it back.
- ⬜ `creatures/unwritten_edge_half_written_beast` — **Half-Written Beast**, *Abandoned Mid-Sentence*.
  A spirit beast, natural anatomy with one uncanny feature. Monsters the Script began and never finished: a tiger with no hindquarters, a serpent made of one long word, a bird that is only a description of wings. All of them are hungry.
- ⬜ `creatures/unwritten_edge_saint_son_echo` — **Echo of the Saint-Son**, *Heaven's Final Hero, Again*.
  A celestial being, serene and vast, gold-leaf highlights. An Echo of Jiang Wuya, Saint-Son of the Tribunal, in shining armour beneath a crown of white light. It descends on intruders the way the Script wrote him: Heaven's last and greatest hero, unstoppable.
- ⬜ `creatures/unwritten_edge_erasure_moth` — **Erasure Moth**, *Eater of Names*.
  A translucent spirit, drawn in thin wisps and pale washes. Moths of white paper the size of eagles that settle on people and eat their names. The victims are not hurt; they are simply forgotten, by everyone, all at once.
- ⬜ `creatures/unwritten_edge_discarded_villain` — **Discarded Villain**, *A Draft of You*.
  A rogue cultivator in robes, face half-hidden, holding a weapon or talisman. A tall, handsome cultivator in black and gold, with a courteous smile and dead eyes, who wanders the edge alone. He fights with your techniques, and is always a little worse at them.
- ✅ `creatures/unwritten_edge_proofreader` — **The Proofreader**, *Keeper of the Red Ink* — **elite**, a bigger, scarred or crowned version.
  A made thing (puppet, golem, array-guardian), joints and seams visible. A many-armed figure of brass and paper with a red brush in every hand, moving through the margins correcting things. It corrects mountains, rivers and passing cultivators with the same indifference.
- ✅ `creatures/unwritten_edge_last_correction` — **The Last Correction**, *Heaven's Red Ink Made Flesh* — **guardian**, make it grand.
  A celestial being, serene and vast, gold-leaf highlights. The final guardian between the world and the Scribe's desk: a vast figure of red ink and burning pages whose face becomes that of whoever it is correcting. When it raises its brush, whatever stands before it is struck through.

## 5. Zone banners (3 : 1)

- ✅ `zones/bamboo_hollows` — **The Bamboo Hollows**: Mist and green shadow below the ruins of Cloudpeak. Below the burned terraces of Cloudpeak, a sea of bamboo has grown over ten thousand years of silence. Fog pools in its hollows like milk in a bowl, and the mist foxes who rule it shed fangs the way trees shed leaves; everything that dies here has one caught in its fur or its pockets.
- ✅ `zones/misty_thickets` — **The Misty Thickets**: Fog-bound valley trails toward Azure Mist. Past the bamboo sea the land falls into a valley of thorn, cedar and endless fog: the old road to Azure Mist Spirit Valley. The jade stags shed their antlers here each autumn, and everything in the thickets gnaws them for the Qi locked inside.
- ✅ `zones/ironback_ravine` — **Ironback Ravine**: Where the mountain grows armour. A wound in the hills where cold-iron veins break the surface and everything that lives there grows armour to match. Ironback boars plough the gravel, rock lizards bask on rust-red stone, and rogue disciples temper their bodies by fighting whatever the ravine produces.
- ✅ `zones/lotus_marshes` — **The Blood-Lotus Marshes**: Steam and crimson water below the Gorge. Below the hot springs of Crimson Lotus Gorge the water runs warm, red and shallow, and blood-lotus grows in carpets that smell of honey and rot. Three-eyed crows nest in the reeds and shed their crimson plumes over everything that dies, and the drowned do not always stay drowned.
- ✅ `zones/coldiron_caverns` — **The Cold-Iron Caverns**: Old quarries in the mountain's frozen heart. Under the mountains between Cloudpeak and the Jade Metropolis runs a maze of frozen quarries, cut ten thousand years ago and never closed. Cold-iron veins glitter in the dark, ore spirits drift through solid stone, and golems raised by a forgotten order still guard halls nobody visits.
- ✅ `zones/frostveil_steppe` — **The Frostveil Steppe**: White grass, broken stars and endless wind. North of the passes the land opens into a white steppe under the broken sky of the Frostveil Shattered Star Domain, where star-fragments lie half-buried in the snow. Frost wolves run the plains in packs, ice wraiths ride the blizzards, and deserters from the Snow Queen's purges hide in the drifts.
- ✅ `zones/ashen_wastes` — **The Ashen Blade Wastes**: Ten thousand battlefields under one grey sky. A grey plain where ash falls instead of snow and every hill is a burial mound. Blades from a hundred wars lie half-buried in the dust, some still whispering, and the war-beasts of dead armies roam where their legions fell.
- ✅ `zones/wyrm_trench` — **Crimson Wyrm Trench**: A forge-mouth torn in the black sand. South of the Ashen Blade Wastes the earth splits open into a fissure so deep its floor glows like a furnace door. War-Queen Feng Ling's legions cut wyrm scale from the upper ledges and sell the hearts to the forges; nothing that climbs lower comes back unburned.
- ✅ `zones/abyss_underways` — **The Abyss Underways**: The silk-hung dark beneath the Obsidian Throne. Below the Velvet Abyss Citadel a second city hangs upside down in the dark, a maze of galleries strung with night-black silk. Fox-fire burns where no fox walks, the ghost lanterns of the Dark Market drift down from above, and Cardinal Yin's broken blood altars still drip into the lower halls.
- ✅ `zones/roc_peaks` — **Thunder Roc Peaks**: The storm-road to the floating Citadel. A crown of black crags rises out of the Nine Provinces toward the Upper Realm, and every summit is a lightning rod. Thunder rocs nest on the peaks, storm-pilgrims climb the passes to be struck on purpose, and the Tribunal's sky-riders patrol the last ascent to the Citadel.
- ✅ `zones/cloud_sea` — **The Sea of Clouds**: Where the Citadel's shadow swims. Beneath the floating Citadel of the Upper Realm an ocean of cloud rolls from horizon to horizon, deep enough to drown a mountain. Cloud whales sound in its billows, celestial sentinels stand on islands of white jade, and the Heavenly Hounds bay at anyone who climbs the Verdict Stair without leave.
- ✅ `zones/starfall_ruins` — **Ruins of the Starfall Court**: Where the mandate charts went dark. On the Starfall Court's broken outer rings, terraces of pale crystal float among the wreckage of fallen stars and toppled astrolabes. For ten thousand years astrologers read Heaven's mandate here; now the charts are dark, the outer observatories abandoned, and the things that once served the Script wander the ruins without orders.
- ✅ `zones/relic_ruins` — **Nine-Heavens Relic Ruins**: A broken pagoda in the shadow of the Eclipse. Where the sky thins toward the Crimson Eclipse, the shattered Nine-Heavens Pagoda drifts on islands of floating rubble, each floor a ruin from a different age. Its bells still toll for immortals dead for ten thousand years, dragon bones lie coiled across its stairs, and since Heaven raised the Echo Legion the rewritten Sons of Destiny walk its halls in ink and ash.
- ✅ `zones/unwritten_edge` — **The Unwritten Edge**: Beyond the last page of the Heavenly Script. Past the Crimson Eclipse, where Matriarch Chi Yue's wound in the sky opens onto nothing, the world simply stops being written. Ash of burned pages drifts over half-finished mountains, Correction wardens patrol the margins in red lacquer, and the Echoes of every Son of Destiny march toward the one desk at the end of everything.

## 6. Gear

### Slots (generic, used by every piece of that kind)
- ⬜ `gear/slot/weapon` — a cultivator's **weapon**, unadorned, spirit-touched.
- ✅ `gear/slot/offhand` — a cultivator's **off-hand**, unadorned, spirit-touched.
- ✅ `gear/slot/head` — a cultivator's **crown**, unadorned, spirit-touched.
- ⬜ `gear/slot/armor` — a cultivator's **robe**, unadorned, spirit-touched.
- ✅ `gear/slot/cape` — a cultivator's **mantle**, unadorned, spirit-touched.
- ✅ `gear/slot/hands` — a cultivator's **bracers**, unadorned, spirit-touched.
- ✅ `gear/slot/belt` — a cultivator's **sash**, unadorned, spirit-touched.
- ✅ `gear/slot/legs` — a cultivator's **greaves**, unadorned, spirit-touched.
- ✅ `gear/slot/feet` — a cultivator's **boots**, unadorned, spirit-touched.
- ✅ `gear/slot/ring` — a cultivator's **ring**, unadorned, spirit-touched.
- ⬜ `gear/slot/treasure` — a cultivator's **pendant**, unadorned, spirit-touched.

### Legendary artifacts (guardian drops)
- ✅ `gear/recipe/legendary_bamboo_hollows` — **Ink-Thief's Fang** (weapon, from Ironclaw Mist Fox). A flying sword ground from the Matriarch's longest fang, pale grey and never quite solid at the edge. It leaves a curl of mist wherever it passes and returns to the hand like a pet coming home. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_misty_thickets` — **Crown of the Thousand Fogs** (crown, from Antler-King of the Thousand Fogs). A circlet grown from the Antler-King's crown-tine, green jade veined with living mist. Its wearer never loses the path, even in fog thick enough to drown in. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_ironback_ravine` — **Hauberk of the Last Rider** (robe, from Ironback Mountain-Splitter). Plate hammered from the Mountain-Splitter's fused back-armour and the rusted war-saddle beneath it. It is impossibly heavy until its wearer stands their ground; then it weighs nothing at all. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_lotus_marshes` — **Ninth-Petal Brush** (weapon, from Nine-Petal Blood Lotus). A talisman brush whose shaft is a petrified lotus stem and whose bristles are crow plume steeped in the demon's sap. Characters written with it bleed into the paper and keep bleeding. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_coldiron_caverns` — **Heart of the Forgotten Order** (pendant, from Frost-Armoured Stone Golem). The Frost-Armoured Golem's own heartstone, set in a frame of cold iron and worn as a pendant. It hums with the last order its maker gave, and its bearer's meridians fall into the same unhurried rhythm. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_frostveil_steppe` — **Mantle of the White Calamity** (mantle, from White Calamity). A cloak of the great wolf's own white fur, edged with frost that never melts. Its wearer feels no cold and leaves no tracks in snow, and wolves lower their heads as it passes. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_ashen_wastes` — **Ten-Thousand-Grave Sabre** (weapon, from The Unburied Marshal). The Unburied Marshal's sabre, broad and grey, its edge notched once for every life it took. It was meant to be a reborn war-god's first treasure. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_wyrm_trench` — **Huoluan's Molten Fang** (weapon, from Huoluan, the Trench Sovereign). A sabre ground from one of the trench-wyrm's fangs, its edge still glowing like a banked coal. It hisses when drawn in the rain, and the forges of the Wastes flare as its bearer passes. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_abyss_underways` — **The Underweaver's Fate-Veil** (mantle, from Yinsi, the Underweaver). A mantle of Yinsi's own fate-silk, black until it moves and then every colour of a fate thread at once. Blows aimed at its wearer drift a finger's width aside, as if the threads had other plans. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_roc_peaks` — **Ninth-Thunder Pinion** (weapon, from Kunlei, the Storm-Roc Ancestor). A flying sword grown from Kunlei's longest flight-feather, which it shed at your feet after the duel. It leaves the hand before it is thrown and returns like a bird to its keeper. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_cloud_sea` — **Taixu's Pearl-Hide Robe** (robe, from Taixu, the Cloud-Sea Whale). A robe cut from hide Taixu sloughed around an old chain-wound, pale as pearl and cool as rain. Its wearer feels a vast, slow heartbeat beneath their own. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_starfall_ruins` — **The Orrery's Last Star** (pendant, from The Mandate Orrery). A pendant holding the star that once burned at the heart of the Mandate Orrery, now small enough to close a hand around. It shows its wearer a sky that has not happened yet, and keeps changing its mind. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_relic_ruins` — **Crown of the Three Monarchs** (crown, from The Three-Crowned Revenant). The Revenant's three crowns, fused into one dark circlet by the force of its fall. It whispers in three voices, each certain the other two are lying. Gold leaf and a faint vermilion glow.
- ✅ `gear/recipe/legendary_unwritten_edge` — **Nib of the Correcting Pen** (weapon, from The Last Correction). The broken nib of the Last Correction's brush, still wet with red ink after ten thousand years of striking out lives. In your hand it writes in your ink, not Heaven's. Gold leaf and a faint vermilion glow.

Zone gear sets (13 pieces each) use the slot art. If you want to give a whole set its own look, name the files `gear/recipe/<recipe id>` (the ids are in `src/data/martial/gearLines.ts`).

## 7. Items

🖼️ means the item has older painted art (redraw it only if you want everything in one style). ⬜ *(glyph)* means it shows a placeholder now.

### Materials
- 🖼️ `items/resource/copper_ore` — **Spirit Copper Ore**: Soft, Qi-warm copper from shallow mountain seams; the first metal a sect smith learns on.
- 🖼️ `items/resource/cold_iron` — **Cold Iron Ore**: Ore that stays frost-cold even in the furnace, prized for flying swords.
- 🖼️ `items/resource/starsteel` — **Astral Starsteel**: Meteoric metal still humming with starlight Qi.
- 🖼️ `items/resource/heaven_jade` — **Nine-Heavens Jade**: Jade that crystallised for ages inside a dragon vein.
- 🖼️ `items/resource/spirit_quartz` — **Spirit Quartz**: Clear crystal that holds a charge of Qi.
- 🖼️ `items/resource/runic_sand` — **Cinnabar Runic Sand**: Cinnabar ground fine and blessed for talisman ink.
- 🖼️ `items/resource/spirit_bamboo` — **Cloudpeak Bamboo**: Springy green bamboo from Cloudpeak's own slopes.
- 🖼️ `items/resource/ironwood` — **Black Ironwood**: Dark timber hard enough to carry sword Qi.
- 🖼️ `items/resource/thunder_wood` — **Thunder-Peach Wood**: Peach heartwood split by tribulation lightning, still crackling with yang Qi.
- 🖼️ `items/resource/immortal_wood` — **Immortal Mulberry**: Golden-veined mulberry that has outlived empires.
- 🖼️ `items/resource/beast_hide` — **Spirit Beast Hide**: Tough hide from Qi-fed beasts.
- 🖼️ `items/resource/spirit_ink` — **Spirit Ink**: Black ink pressed from mist-fox glands and bamboo soot; it holds a written seal.
- 🖼️ `items/resource/beast_core` — **Demon-Beast Core**: The hard Qi pearl that grows in a spirit beast's chest.
- 🖼️ `items/resource/dragon_scale` — **Crimson Wyrm Scale**: A scale from the flame wyrms of the deep fissures; mortal blades cannot scratch it.
- 🖼️ `items/resource/demon_core` — **Abyssal Fiend Core**: A core torn from a rift fiend, still pulsing with demonic Qi.
- 🖼️ `items/resource/void_essence` — **Void Crystal Essence**: Glittering dust from places where space has cracked.
- 🖼️ `items/resource/refining_essence` — **Refining Essence**: Distilled from salvaged gear.
- ⬜ `items/resource/mistfox_fang` — **Mist-Fox Fang**: A curved fang that leaves a curl of mist where it bites. *(glyph)*
- ⬜ `items/resource/jade_stag_antler` — **Jade Stag Antler**: Translucent antler shed by the stags of the valley fog. *(glyph)*
- ⬜ `items/resource/ironback_plate` — **Ironback Hide-Plate**: A plate of hide so dense it turns a novice's sword. *(glyph)*
- ⬜ `items/resource/bloodcrow_plume` — **Blood-Lotus Crow Plume**: A crimson feather that smells faintly of lotus and rot. *(glyph)*
- ⬜ `items/resource/golem_heartstone` — **Golem Heartstone**: The cold, humming core that kept a stone guardian walking. *(glyph)*
- ⬜ `items/resource/frostfang_ivory` — **Frostfang Ivory**: Ivory from the steppe's great frost wolves; it never warms. *(glyph)*
- ⬜ `items/resource/ashsteel_shard` — **Ash-Steel Shard**: A splinter of a blade from the old wars, quenched in ash. *(glyph)*
- ⬜ `items/resource/wyrm_ember_heart` — **Wyrm Ember-Heart**: A coal that once beat inside a trench wyrm. *(glyph)*
- ⬜ `items/resource/abyssal_silk` — **Abyssal Silk**: Night-black silk spun by things that live below the Velvet Abyss. *(glyph)*
- ⬜ `items/resource/storm_talon` — **Storm Talon**: A roc talon that crackles when the weather turns. *(glyph)*
- ⬜ `items/resource/cloudsea_scale` — **Cloud-Sea Scale**: A pale scale from the creatures that swim the sea of clouds. *(glyph)*
- ⬜ `items/resource/fallen_star_core` — **Fallen-Star Core**: A shard of a star that fell with the Starfall Court. *(glyph)*
- ⬜ `items/resource/pagoda_relic_shard` — **Pagoda Relic Shard**: A fragment of the Nine-Heavens pagoda, inscribed with lost law. *(glyph)*
- ⬜ `items/resource/script_ash` — **Ash of Unwritten Pages**: Grey ash from pages the Heavenly Script burned rather than finish. *(glyph)*
- ⬜ `items/resource/spirit_crystal` — **Spirit Crystal**: Spirit Stone essence pressed into clear crystal by the weight of the mountain. *(glyph)*
- ⬜ `items/resource/cinnabar_ore` — **Cinnabar Ore**: Blood-red ore from tunnels where the earth-fire runs close. *(glyph)*
- ⬜ `items/resource/chaos_ore` — **Primordial Chaos Ore**: Grey-violet ore from before heaven and earth parted, far heavier than it looks. *(glyph)*
- ⬜ `items/resource/earth_marrow` — **Earth Marrow Gem**: Rare find: the golden marrow of a mountain, struck once in many thousand swings. *(glyph)*
- ⬜ `items/resource/pine_resin` — **Resin-Pine Amber**: Fragrant golden amber that binds talisman ink and opens the pores in steam. *(glyph)*
- ⬜ `items/resource/spirit_peach` — **Thunder Spirit Peach**: A peach ripened by lightning. *(glyph)*
- ⬜ `items/resource/ghost_willow` — **Ghost Willow Bough**: Pale willow that sways without wind and whispers to the dead. *(glyph)*
- ⬜ `items/resource/wutong_wood` — **Phoenix Wutong Wood**: Red-grained wood from the only tree a phoenix will rest upon. *(glyph)*
- ⬜ `items/resource/phoenix_feather` — **Phoenix Tail Feather**: A feather still warm with rebirth flame. *(glyph)*
- ⬜ `items/resource/world_tree_bark` — **World-Tree Bark**: Bark from a sapling of the tree said to hold up heaven. *(glyph)*
- ⬜ `items/resource/heartwood_seed` — **Heartwood Seed**: Rare find: a seed with a slow green pulse, like a sleeping heart. *(glyph)*
- ⬜ `items/resource/dew_grass` — **Morning Dew Grass**: Wild grass beaded at dawn with Qi-rich dew. *(glyph)*
- ⬜ `items/resource/cloud_mushroom` — **Cloudcap Mushroom**: A soft white cap that grows where cloud mist settles on bamboo. *(glyph)*
- ⬜ `items/resource/spirit_ginseng` — **Cliff Spirit Ginseng**: Hundred-year ginseng clinging to sheer cliff ledges. *(glyph)*
- ⬜ `items/resource/frost_lotus` — **Frost Lotus**: A pale blue lotus that blooms only under ice. *(glyph)*
- ⬜ `items/resource/flame_lily` — **Crater Flame Lily**: A crater lily with petals of living fire. *(glyph)*
- ⬜ `items/resource/snow_lotus` — **Peak Snow Lotus**: A sacred white lotus from above the cloud sea. *(glyph)*
- ⬜ `items/resource/bloodvine` — **Nether Bloodvine**: A red vine that drinks blood-Qi from old battlefields. *(glyph)*
- ⬜ `items/resource/dao_fruit` — **Dao Fruit**: A golden fruit holding a sliver of the Great Dao. *(glyph)*
- ⬜ `items/resource/ancient_lingzhi` — **Ten-Thousand-Year Lingzhi**: Rare find: the king of mushrooms, older than most sects. *(glyph)*
- ⬜ `items/resource/silver_minnow` — **Silver Spirit Minnow**: A darting little fish that shimmers with Qi. *(glyph)*
- ⬜ `items/resource/river_pearl` — **River Pearl**: A pearl from a spirit mussel, always cool to the touch. *(glyph)*
- ⬜ `items/resource/jade_carp` — **Jade Carp**: Green-scaled carp from the old sect pond. *(glyph)*
- ⬜ `items/resource/mist_eel` — **Mist Lake Eel**: A slippery eel that breathes mist instead of water. *(glyph)*
- ⬜ `items/resource/jade_shell` — **Jade Clam Shell**: A clam shell layered like polished jade. *(glyph)*
- ⬜ `items/resource/thunder_sturgeon` — **Thunder Sturgeon**: A huge fish that swims up lightning-struck rapids. *(glyph)*
- ⬜ `items/resource/frostfin` — **Frostfin**: An ice-cold fish from a lake that never thaws. *(glyph)*
- ⬜ `items/resource/dragon_koi` — **Dragon-Gate Koi**: A koi one leap away from becoming a dragon. *(glyph)*
- ⬜ `items/resource/star_ray` — **Starlit Ray**: A ray whose back mirrors a night sky no one has charted. *(glyph)*
- ⬜ `items/resource/moon_pearl` — **Moonlight Pearl**: A pearl that glows like the full moon, even at noon. *(glyph)*
- ⬜ `items/resource/void_angler` — **Void Angler**: A fish that hunts in the gaps between realms. *(glyph)*
- ⬜ `items/resource/turtle_shell` — **Ancient Turtle Shell**: Rare find: a shell that heaven itself carved with omens. *(glyph)*
- ⬜ `items/resource/game_meat` — **Spirit Game Meat**: Lean, Qi-rich meat from spirit beasts. *(glyph)*
- ⬜ `items/resource/frost_wolf_pelt` — **Frost Wolf Pelt**: A thick white pelt that never thaws. *(glyph)*
- ⬜ `items/resource/wyrm_meat` — **Wyrm Haunch**: Fiery wyrm meat that warms the dantian. *(glyph)*
- ⬜ `items/resource/roc_feather` — **Thunder Roc Feather**: A storm-blue feather crackling with thunder Qi. *(glyph)*
- ⬜ `items/resource/qilin_horn` — **Qilin Horn**: The auspicious horn of a highland qilin. *(glyph)*
- ⬜ `items/resource/dragon_bone` — **Ancient Dragon Bone**: Bone from the graveyard where true dragons go to die. *(glyph)*
- ⬜ `items/resource/beast_egg` — **Spirit Beast Egg**: Rare find: a spirit beast egg, warm to the touch; something inside stirs. *(glyph)*
- ⬜ `items/resource/nether_silver` — **Nether Silver**: Silver that grows like frost in the dark below the Velvet Abyss. *(glyph)*
- ⬜ `items/resource/storm_iron` — **Storm Iron**: Iron from a crag the rocs strike nightly. *(glyph)*
- ⬜ `items/resource/skystone` — **Cloud-Sea Skystone**: Pale reef-stone that floats on cloud. *(glyph)*
- ⬜ `items/resource/astral_gold` — **Starfall Astral Gold**: Cold gold from the craters of fallen stars. *(glyph)*
- ⬜ `items/resource/profound_iron` — **Nine-Heavens Profound Iron**: Black iron that once anchored a pagoda to the earth. *(glyph)*
- ⬜ `items/resource/origin_stone` — **Unwritten Origin Stone**: Raw stone from where the Heavenly Script stops. *(glyph)*
- ⬜ `items/resource/nether_cypress` — **Nether Cypress**: Cypress that grows downward toward an absent sky. *(glyph)*
- ⬜ `items/resource/storm_pine` — **Storm Pine Heartwood**: Pine heartwood ringed with lightning scars, one for every storm it outlived. *(glyph)*
- ⬜ `items/resource/cloudwood` — **Floating Cloudwood**: Timber from groves that root in drifting cloud. *(glyph)*
- ⬜ `items/resource/moon_osmanthus` — **Moon Osmanthus Bough**: A bough of the osmanthus planted to scent the moon. *(glyph)*
- ⬜ `items/resource/fusang_wood` — **Fusang Sunwood**: Wood from the tree where the ten suns rested. *(glyph)*
- ⬜ `items/resource/jianmu_wood` — **Jianmu Ladder-Wood**: Wood from the ladder-tree the gods climbed between worlds. *(glyph)*
- ⬜ `items/resource/dreamshade` — **Velvet Dreamshade**: A violet leaf that shows each forager a different garden. *(glyph)*
- ⬜ `items/resource/thunder_moss` — **Thunder Moss**: Moss that grows only where lightning has struck twice. *(glyph)*
- ⬜ `items/resource/cloud_fern` — **Cloud-Sea Fern**: A fern rooted in cloud that drinks the dew of heaven. *(glyph)*
- ⬜ `items/resource/star_grass` — **Seven-Star Grass**: Each blade holds seven pale stars at its tip. *(glyph)*
- ⬜ `items/resource/nine_leaf_grass` — **Nine-Leaf Immortal Grass**: An immortal's herb gone wild in a ruined garden. *(glyph)*
- ⬜ `items/resource/blank_blossom` — **Unwritten Blossom**: A flower with no colour yet. *(glyph)*
- ⬜ `items/resource/lanternfish` — **Abyss Lanternfish**: A small black fish with a light on its brow. *(glyph)*
- ⬜ `items/resource/storm_salmon` — **Storm-Leap Salmon**: A salmon that leaps waterfalls through lightning and comes down shining. *(glyph)*
- ⬜ `items/resource/cloud_jelly` — **Cloud-Sea Jellyfish**: A drifting jelly of cloud and Qi. *(glyph)*
- ⬜ `items/resource/star_carp` — **Heavenly River Star Carp**: A carp from the river of stars. *(glyph)*
- ⬜ `items/resource/kun_fry` — **Kun Fry**: A fish of the Northern Dark. *(glyph)*
- ⬜ `items/resource/ink_koi` — **Unwritten Ink Koi**: A koi of living ink that swam out of a half-written page. *(glyph)*
- ⬜ `items/resource/nether_hide` — **Nether Panther Hide**: Hide of a shadow panther. *(glyph)*
- ⬜ `items/resource/kui_hide` — **Thunder Kui Hide**: Hide of the one-legged Kui. *(glyph)*
- ⬜ `items/resource/cloud_ambergris` — **Cloud-Whale Ambergris**: What the cloud whales leave behind. *(glyph)*
- ⬜ `items/resource/astral_horn` — **Constellation Beast Horn**: A horn shed by a beast that stepped down from the star charts. *(glyph)*
- ⬜ `items/resource/pixiu_claw` — **Pixiu Treasure-Claw**: A claw of the beast that eats gold and gives nothing back. *(glyph)*
- ⬜ `items/resource/hundun_heart` — **Hundun Heart**: The heart of a faceless chaos beast. *(glyph)*
- ⬜ `items/resource/thunder_haunch` — **Thunder-Beast Haunch**: Dense meat that crackles on the grill. *(glyph)*
- ⬜ `items/resource/celestial_venison` — **Celestial Venison**: Meat of a star-born beast, rich enough to feed an immortal's banquet. *(glyph)*

### Pills and elixirs
- 🖼️ `items/pill/qiPill` — **Spirit Qi Pill**: Condensed spirit grass.
- 🖼️ `items/pill/breakPill` — **Jade Breakthrough Elixir**: A jade-green elixir that steadies the dantian.
- 🖼️ `items/pill/demonPill` — **Blood-Marrow Pill**: Bone marrow and blood orchid boiled black.
- 🖼️ `items/pill/meridianPill` — **Nine-Star Meridian Pill**: Nine star-points of medicine that force the channels open.
- 🖼️ `items/pill/lotusIncense` — **Velvet Lotus Incense**: Smoke of jade lotus and blood orchid.
- 🖼️ `items/pill/tribulationPill` — **Heaven-Defying Pill**: Brewed to defy heaven's lightning.
- ✅ `items/pill/gatheringPill` — **Dew Qi-Gathering Powder**: Dawn dew ground with spirit grass.
- ✅ `items/pill/clarityPill` — **Cloudcap Clarity Pill**: Cloudcap spores that clear a fogged mind.
- ✅ `items/pill/ginsengPill` — **Thousand-Year Ginseng Pill**: A thousand years of ginseng in one pill.
- ✅ `items/pill/frostMarrowPill` — **Frost Lotus Marrow Pill**: Frost lotus and eel marrow, cold as a glacier.
- ✅ `items/pill/flameCorePill` — **Flame-Lily Core Pill**: A lily-fire core that burns in the blood.
- ✅ `items/pill/foundationPill` — **Snow-Lotus Foundation Pill**: Snow lotus folded around a spirit-crystal seed.
- ✅ `items/pill/bloodvineElixir` — **Nether Bloodvine Elixir**: Bloodvine and a fiend's core, drunk hot.
- ✅ `items/pill/daoFruitPill` — **Dao Fruit Ascension Pill**: A Dao Fruit sealed in snow lotus and moonlight.
- ✅ `items/pill/purifyPill` — **Clear-Spring Purification Pill**: Clear spring water and a river pearl.
- ✅ `items/pill/ginsengVigorPill` — **Golden Ginseng Vigour Pill**: Dragon ginseng rolled around a beast core.
- ✅ `items/pill/furyPill` — **Flameberry Fury Pill**: Flameberry and blood orchid, bitter and burning.
- ✅ `items/pill/bastionPill` — **Frost-Plum Bastion Pill**: Ice plum and frost lotus set hard as a city wall.
- ✅ `items/pill/treasureHoundPill` — **Ash-Pepper Treasure-Hound Pill**: Battlefield pepper and a fiend's core sharpen the nose for loot.
- ✅ `items/pill/dreamPill` — **Velvet Dreamshade Pill**: Night lotus and dreamshade: you learn in your sleep.
- ✅ `items/pill/thunderWarPill` — **Thunder-Marrow War Pill**: Storm bamboo, thunder moss and a roc's talon.
- ✅ `items/pill/cloudGatherPill` — **Cloud-Ambergris Gathering Pill**: Cloud rice and whale ambergris: the Upper Realm's gathering powder.
- ✅ `items/pill/starPurifyPill` — **Star-Chrysanthemum Clearwater Pill**: Starfall chrysanthemum washed in moonlight.
- ✅ `items/pill/pantaoPill` — **Peach of Immortality Pill**: A peach of immortality folded around Kun fry and nine-leaf grass.
- ✅ `items/pill/chaosLotusPill` — **Chaos Lotus Primordial Pill**: A seed of the Chaos Green Lotus and a Hundun heart.

### Talismans and scrolls
- 🖼️ `items/scroll/shieldTalisman` — **Jade Bell Shield Talisman**: A bell-seal whose chime hardens the air.
- 🖼️ `items/scroll/lightningScroll` — **Nine-Lightning Sword Scroll**: Nine sword-lightnings folded into one sheet of paper.
- 🖼️ `items/scroll/bloodSeal` — **Abyssal Blood-Siphon Seal**: An abyssal seal that drinks what it wounds.
- 🖼️ `items/scroll/breakTalisman` — **Heaven-Stabilising Ward**: A ward that pins heaven's pressure in place.
- 🖼️ `items/scroll/spiritArrayScroll` — **Spirit-Gathering Array Scroll**: A pocket array on ironwood rods.
- 🖼️ `items/scroll/companionManual` — **Dao-Heart Cultivation Manual**: A cultivation manual annotated in your own hand.
- ✅ `items/scroll/gatherWard` — **Swift-Harvest Talisman**: A resin-and-ink charm tied to a tool handle.
- ✅ `items/scroll/insightScroll` — **Epiphany Scroll**: Ghost-willow paper that shows one line of the Dao, then fades.
- ✅ `items/scroll/meditationScroll` — **Still-Water Mandala**: A mandala lacquered on jade shell that stills the mind.
- ✅ `items/scroll/thunderWard` — **Thunder-Warding Seal**: Roc feathers and cinnabar bound around peachwood; lightning slides off it.
- ✅ `items/scroll/phoenixScroll` — **Phoenix Rebirth Scroll**: A phoenix feather burned on wutong paper.
- ✅ `items/scroll/worldTreeScroll` — **World-Tree Covenant**: A pact sealed in World-Tree bark and dragon bone.
- ✅ `items/scroll/huntersMark` — **Hunter's Mark Talisman**: A vermilion mark painted on hide and pinned to the bowstring.
- ✅ `items/scroll/ironBellWard` — **Iron-Bell Body Ward**: An ironwood bell-seal worn over the heart.
- ✅ `items/scroll/bountySeal` — **Golden Bounty Seal**: A cinnabar seal around a river pearl that draws a little fortune from every kill.
- ✅ `items/scroll/ashenBanner` — **Ashen War-Banner Talisman**: A banner-seal of an army that died in the Ashen Wastes, still marching.
- ✅ `items/scroll/nightVeilTalisman` — **Nether-Cypress Veil**: Cypress smoke sealed in panther hide; blows lose you in the dark.
- ✅ `items/scroll/thunderDrumTalisman` — **Thunder-Kui Drum Talisman**: A drum-skin talisman on a storm-pine frame.
- ✅ `items/scroll/cloudIncense` — **Cloud-Ambergris Focus Incense**: Ambergris incense in a skystone burner.
- ✅ `items/scroll/starCompass` — **Astral-Gold Star Compass**: A gold seal inked with seven-star grass that always points to the richest vein.
- ✅ `items/scroll/pixiuSeal` — **Pixiu Treasure-Devouring Seal**: Written in ink-koi ink with a pixiu claw.
- ✅ `items/scroll/jianmuLadder` — **Jianmu Heaven-Ladder Scroll**: A ladder drawn on ladder-wood, rung by rung, into the unwritten.
- ✅ `items/scroll/unwrittenEdict` — **Edict of the Unwritten Page**: An edict written where the Script has not reached.

### Dishes
- ⬜ `items/dish/grilled_minnow` — **Grilled Spirit Minnow**: Crisp minnows on a bamboo skewer. *(glyph)*
- ⬜ `items/dish/herb_wrapped_game` — **Spirit-Grass Wrapped Game**: Game bound in spirit grass and baked in the coals. *(glyph)*
- ⬜ `items/dish/dew_porridge` — **Dew-Grass Porridge**: The light breakfast of monks before morning meditation. *(glyph)*
- ⬜ `items/dish/cleansing_broth` — **Cleansing Lotus Broth**: A bitter broth that leaches pill poison: −25 toxicity, and it fades faster for an hour. *(glyph)*
- ⬜ `items/dish/ginseng_broth` — **Golden Ginseng Hunter's Broth**: Dragon ginseng simmered with game and carp until the broth turns gold. *(glyph)*
- ⬜ `items/dish/roast_game` — **Roasted Spirit Game**: Hearty spit-roast for hunters and duellists. *(glyph)*
- ⬜ `items/dish/jade_carp_soup` — **Jade Carp Soup**: Clear soup that sharpens hands and eyes. *(glyph)*
- ⬜ `items/dish/dewflower_cakes` — **Moon-Dewflower Mist Cakes**: Steamed at night so the dewflowers stay open. *(glyph)*
- ⬜ `items/dish/still_heart_tea` — **Still-Heart Tea**: Drink before a breakthrough: +12% to overcome a Heart Demon for an hour. *(glyph)*
- ⬜ `items/dish/cloudcap_skewers` — **Cloudcap Skewers**: Cloudcaps and game meat grilled over bamboo coals. *(glyph)*
- ⬜ `items/dish/flameberry_ribs` — **Flameberry-Glazed Wyrm Ribs**: Sticky, scorching, glazed twice. *(glyph)*
- ⬜ `items/dish/sturgeon_lotus_rolls` — **Jade-Lotus Sturgeon Rolls**: Thunder sturgeon rolled in lotus leaves around a frost-lotus heart. *(glyph)*
- ⬜ `items/dish/millet_congee` — **Frostfin Golden Millet Congee**: Thick golden congee under slices of ice-cold frostfin. *(glyph)*
- ⬜ `items/dish/mist_eel_rice` — **Mist Eel Rice**: Glazed eel on ginseng rice. *(glyph)*
- ⬜ `items/dish/millet_cakes` — **Flame-Lily Millet Cakes**: Crisp cakes of golden millet and fire-lily petals. *(glyph)*
- ⬜ `items/dish/frostplum_stew` — **Frost-Plum Wyrm Stew**: Sour ice plums cut the fire of wyrm meat. *(glyph)*
- ⬜ `items/dish/peach_dumplings` — **Thunder-Peach Dumplings**: Sweet dumplings that crackle on the tongue. *(glyph)*
- ⬜ `items/dish/ashpepper_jerky` — **Ash-Pepper Wyrm Jerky**: Wyrm meat cured in battlefield-ash pepper. *(glyph)*
- ⬜ `items/dish/sturgeon_hotpot` — **Thunder Sturgeon Hotpot**: A fiery pot for war councils. *(glyph)*
- ⬜ `items/dish/ember_heart_roast` — **Ember-Heart Wyrmfruit Roast**: Roasted slowly over a trench wyrm's ember-heart, which never quite stops burning. *(glyph)*
- ⬜ `items/dish/frostfin_sashimi` — **Frostfin Sashimi**: Ice-cold slices laid on snow-lotus petals. *(glyph)*
- ⬜ `items/dish/lantern_congee` — **Lanternfish Night Congee**: Small lights still glow in the bowl. *(glyph)*
- ⬜ `items/dish/abyss_hotpot` — **Velvet Abyss Hunter's Hotpot**: A black broth that bubbles into faces. *(glyph)*
- ⬜ `items/dish/thunder_haunch_roast` — **Thunder-Haunch Bamboo Roast**: Thunder-beast haunch stuffed with storm bamboo and moss. *(glyph)*
- ⬜ `items/dish/koi_banquet` — **Dragon-Koi Banquet**: A feast fit for a sect master's birthday. *(glyph)*
- ⬜ `items/dish/storm_salmon_rice` — **Storm-Pine Smoked Salmon Rice**: Salmon smoked over lightning-scarred pine, laid on bamboo-shoot rice. *(glyph)*
- ⬜ `items/dish/cloud_jelly_salad` — **Cloud-Jelly and Fern Salad**: Cold as a mountain morning. *(glyph)*
- ⬜ `items/dish/cloudrice_banquet` — **Cloud-Rice Hunters' Banquet**: Laid out on the cloud sea before a great hunt. *(glyph)*
- ⬜ `items/dish/star_ray_broth` — **Starlit Ray Broth**: A dark broth that tastes like starlight. *(glyph)*
- ⬜ `items/dish/star_carp_wine` — **Star-Carp in Osmanthus Wine**: Poached in moon-osmanthus wine with a chrysanthemum on top. *(glyph)*
- ⬜ `items/dish/venison_skewers` — **Constellation Venison Skewers**: Star-beast venison dusted with seven-star grass. *(glyph)*
- ⬜ `items/dish/kun_longevity_soup` — **Kun-Fry Longevity Soup**: A fish that would have become a Peng, an immortal's herb and a peach of longevity. *(glyph)*
- ⬜ `items/dish/immortal_tart` — **Immortal Peach Tart**: Flaky pastry around peaches of immortality. *(glyph)*
- ⬜ `items/dish/void_feast` — **Void Angler Feast**: A meal that feeds body, soul and Dao. *(glyph)*
- ⬜ `items/dish/ink_koi_sashimi` — **Ink-Koi Sashimi**: Slices of living ink on jade rice. *(glyph)*
- ⬜ `items/dish/unwritten_banquet` — **Banquet at the Edge of the Script**: Seasoned with the ash of unfinished pages. *(glyph)*

### Tools
- ⬜ `items/tool/tool_mining_1` — **Copper Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_mining_2` — **Cold Iron Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_mining_3` — **Starsteel Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_mining_4` — **Heaven Jade Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_mining_5` — **Void Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_mining_6` — **Chaos Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_mining_7` — **Nether Silver Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_mining_8` — **Skystone Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_mining_9` — **Profound Iron Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_mining_10` — **Origin Pickaxe** *(glyph)*
- ⬜ `items/tool/tool_logging_1` — **Copper Hatchet** *(glyph)*
- ⬜ `items/tool/tool_logging_2` — **Cold Iron Hatchet** *(glyph)*
- ⬜ `items/tool/tool_logging_3` — **Starsteel Hatchet** *(glyph)*
- ⬜ `items/tool/tool_logging_4` — **Heaven Jade Hatchet** *(glyph)*
- ⬜ `items/tool/tool_logging_5` — **Void Hatchet** *(glyph)*
- ⬜ `items/tool/tool_logging_6` — **Chaos Hatchet** *(glyph)*
- ⬜ `items/tool/tool_logging_7` — **Nether Silver Hatchet** *(glyph)*
- ⬜ `items/tool/tool_logging_8` — **Skystone Hatchet** *(glyph)*
- ⬜ `items/tool/tool_logging_9` — **Profound Iron Hatchet** *(glyph)*
- ⬜ `items/tool/tool_logging_10` — **Origin Hatchet** *(glyph)*
- ⬜ `items/tool/tool_foraging_1` — **Copper Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_foraging_2` — **Cold Iron Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_foraging_3` — **Starsteel Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_foraging_4` — **Heaven Jade Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_foraging_5` — **Void Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_foraging_6` — **Chaos Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_foraging_7` — **Nether Silver Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_foraging_8` — **Skystone Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_foraging_9` — **Profound Iron Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_foraging_10` — **Origin Herb Sickle** *(glyph)*
- ⬜ `items/tool/tool_fishing_1` — **Copper Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_fishing_2` — **Cold Iron Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_fishing_3` — **Starsteel Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_fishing_4` — **Heaven Jade Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_fishing_5` — **Void Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_fishing_6` — **Chaos Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_fishing_7` — **Nether Silver Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_fishing_8` — **Skystone Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_fishing_9` — **Profound Iron Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_fishing_10` — **Origin Spirit Rod** *(glyph)*
- ⬜ `items/tool/tool_hunting_1` — **Copper Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_hunting_2` — **Cold Iron Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_hunting_3` — **Starsteel Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_hunting_4` — **Heaven Jade Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_hunting_5` — **Void Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_hunting_6` — **Chaos Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_hunting_7` — **Nether Silver Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_hunting_8` — **Skystone Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_hunting_9` — **Profound Iron Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_hunting_10` — **Origin Hunting Bow** *(glyph)*
- ⬜ `items/tool/tool_farming_1` — **Copper Spirit Hoe** *(glyph)*
- ⬜ `items/tool/tool_farming_2` — **Cold Iron Spirit Hoe** *(glyph)*
- ⬜ `items/tool/tool_farming_3` — **Starsteel Spirit Hoe** *(glyph)*
- ⬜ `items/tool/tool_farming_4` — **Heaven Jade Spirit Hoe** *(glyph)*
- ⬜ `items/tool/tool_farming_5` — **Void Spirit Hoe** *(glyph)*
- ⬜ `items/tool/tool_farming_6` — **Chaos Spirit Hoe** *(glyph)*
- ⬜ `items/tool/tool_farming_7` — **Nether Silver Spirit Hoe** *(glyph)*
- ⬜ `items/tool/tool_farming_8` — **Skystone Spirit Hoe** *(glyph)*
- ⬜ `items/tool/tool_farming_9` — **Profound Iron Spirit Hoe** *(glyph)*
- ⬜ `items/tool/tool_farming_10` — **Origin Spirit Hoe** *(glyph)*

### Crops and herbs
- 🖼️ `items/crop/grass` — **Spirit Grass**: Hardy Qi-bearing grass, the base of nearly every pill.
- 🖼️ `items/crop/lotus` — **Jade Lotus**: A pure jade-white lotus for breakthrough elixirs.
- 🖼️ `items/crop/orchid` — **Blood Orchid**: A crimson bloom for demonic pills and lotus incense.
- ✅ `items/crop/ginseng` — **Golden Dragon Ginseng**: A gold-skinned root coiled like a sleeping dragon.
- ✅ `items/crop/dewflower` — **Moonlight Dewflower**: Opens only under the moon and closes at dawn around a single drop of night dew.
- ✅ `items/crop/flameberry` — **Phoenix Flameberry**: A crimson berry that bursts hot on the tongue.
- ✅ `items/crop/goldmillet` — **Golden Spirit Millet**: Heavy golden grain that has fed sects through sieges.
- ✅ `items/crop/frostplum` — **Frostveil Ice Plum**: Plums that ripen under snow, sour and cold enough to steady a shaking sword hand.
- ✅ `items/crop/ashpepper` — **Ash-Ember Pepper**: A pepper grown in battlefield ash.
- ✅ `items/crop/wyrmfruit` — **Wyrm-Scale Dragonfruit**: Scaled like a wyrm and sweet as a summer night.
- ✅ `items/crop/nightlotus` — **Velvet Night Lotus**: A black lotus of the Velvet Abyss that opens only in the dark.
- ✅ `items/crop/thundershoot` — **Thunder-Shoot Bamboo**: Bamboo shoots that spring up after storms, still crackling with stray lightning.
- ✅ `items/crop/cloudrice` — **Cloud-Sea Jade Rice**: Rice grown in paddies of cloud.
- ✅ `items/crop/chrysanthemum` — **Starfall Chrysanthemum**: Silver-gold blooms from the Starfall Court's gardens.
- ✅ `items/crop/pantao` — **Peach of Immortality**: A cutting from the Queen Mother's orchard.
- ✅ `items/crop/chaoslotus` — **Chaos Green Lotus**: The lotus that bloomed before heaven and earth parted.

### Spirit pets
- ✅ `items/pet/pet_meditation` — **Lotus Toad**: Croaks once per breath cycle.
- ✅ `items/pet/pet_tempering` — **Iron Mantis**: Shadow-boxes beside you at dawn.
- ✅ `items/pet/pet_rites` — **Incense Fox**: Sits by the shrine and sniffs the smoke.
- ✅ `items/pet/pet_mining` — **Ore Pangolin**: Rolls into a ball when the cave shakes.
- ✅ `items/pet/pet_logging` — **Bamboo Panda Cub**: Eats more bamboo than you cut.
- ✅ `items/pet/pet_foraging` — **Ginseng Sprite**: A ginseng root that got up and walked.
- ✅ `items/pet/pet_fishing` — **Pearl Otter**: Steals one fish in ten.
- ✅ `items/pet/pet_hunting` — **Thunder Falcon**: Dives faster than a flying sword.
- ✅ `items/pet/pet_farming` — **Jade Rabbit**: Pounds herbs in a tiny mortar by moonlight.
- ✅ `items/pet/pet_alchemy` — **Cauldron Salamander**: Sleeps in the furnace ashes.
- ✅ `items/pet/pet_forging` — **Anvil Tortoise**: Its shell rings like a bell when struck.
- ✅ `items/pet/pet_scribing` — **Ink Carp**: Swims through the inkstone.
- ✅ `items/pet/pet_cooking` — **Dumpling Piglet**: Guards the larder.

### Seeds (one per crop; without one the crop art is shown smaller)
- ✅ `items/seed/grass` — **Spirit Grass seed**: Hardy Qi-bearing grass, the base of nearly every pill.
- ✅ `items/seed/lotus` — **Jade Lotus seed**: A pure jade-white lotus for breakthrough elixirs.
- ✅ `items/seed/orchid` — **Blood Orchid seed**: A crimson bloom for demonic pills and lotus incense.
- ✅ `items/seed/ginseng` — **Golden Dragon Ginseng seed**: A gold-skinned root coiled like a sleeping dragon.
- ✅ `items/seed/dewflower` — **Moonlight Dewflower seed**: Opens only under the moon and closes at dawn around a single drop of night dew.
- ✅ `items/seed/flameberry` — **Phoenix Flameberry seed**: A crimson berry that bursts hot on the tongue.
- ✅ `items/seed/goldmillet` — **Golden Spirit Millet seed**: Heavy golden grain that has fed sects through sieges.
- ✅ `items/seed/frostplum` — **Frostveil Ice Plum seed**: Plums that ripen under snow, sour and cold enough to steady a shaking sword hand.
- ✅ `items/seed/ashpepper` — **Ash-Ember Pepper seed**: A pepper grown in battlefield ash.
- ✅ `items/seed/wyrmfruit` — **Wyrm-Scale Dragonfruit seed**: Scaled like a wyrm and sweet as a summer night.
- ✅ `items/seed/nightlotus` — **Velvet Night Lotus seed**: A black lotus of the Velvet Abyss that opens only in the dark.
- ✅ `items/seed/thundershoot` — **Thunder-Shoot Bamboo seed**: Bamboo shoots that spring up after storms, still crackling with stray lightning.
- ✅ `items/seed/cloudrice` — **Cloud-Sea Jade Rice seed**: Rice grown in paddies of cloud.
- ✅ `items/seed/chrysanthemum` — **Starfall Chrysanthemum seed**: Silver-gold blooms from the Starfall Court's gardens.
- ✅ `items/seed/pantao` — **Peach of Immortality seed**: A cutting from the Queen Mother's orchard.
- ✅ `items/seed/chaoslotus` — **Chaos Green Lotus seed**: The lotus that bloomed before heaven and earth parted.

## 8. Icons

Small square emblems shown at 26–44 px in lists, so one bold, simple subject with lots of empty space. Same house style. Until a file exists the game shows an ink seal with a glyph.

### Life skills (0/17)
- ⬜ `skills/blade` — **Blade Arts**: Sword, saber and spear.
- ⬜ `skills/flyingsword` — **Flying Sword**: Swords guided by intent, striking from afar.
- ⬜ `skills/spellcraft` — **Spellcraft**: Talismans, seals and spells.
- ⬜ `skills/ironbody` — **Iron Body**: Every blow you take while hunting hardens you.
- ⬜ `skills/meditation` — **Meditation**: Grows on its own while you cultivate.
- ⬜ `skills/tempering` — **Body Tempering**: Temper flesh and bone with hides, ores and cores.
- ⬜ `skills/rites` — **Dao Rites**: Offer items at the Ancestral Shrine for Devotion, which keeps your chosen Blessings burning.
- ⬜ `skills/mining` — **Mining**: Ores, spirit crystals and raw Spirit Stones from mountain veins.
- ⬜ `skills/logging` — **Woodcutting**: Spirit timber, resin, feathers and rare fruit from sacred groves.
- ⬜ `skills/foraging` — **Herb Foraging**: Wild herbs and mushrooms for pills and dishes.
- ⬜ `skills/fishing` — **Spirit Fishing**: Spirit fish for cooking and pills, plus pearls and shells.
- ⬜ `skills/hunting` — **Beast Hunting**: Hides, cores, meat, feathers, horns and scales from spirit beasts.
- ⬜ `skills/farming` — **Farming**: Grow spirit herbs on the Herb Terraces.
- ⬜ `skills/alchemy` — **Alchemy**: Brew pills for Qi, breakthroughs and timed buffs.
- ⬜ `skills/forging` — **Forging**: Forge weapons, robes, treasures and gathering tools.
- ⬜ `skills/scribing` — **Scribing**: Scribe talismans for battle, breakthroughs, seclusion and timed buffs.
- ⬜ `skills/cooking` — **Cooking**: Spirit dishes that heal in combat and give timed buffs.

### Cultivation arts (0/21)
- ⬜ `techniques/basic_breath` — **Primordial Breath Scripture (Earth)**: Cloudpeak's first lesson: slow, even breaths that gather Qi without strain.
- ⬜ `techniques/azure_sword_sutra` — **Azure Sword Heart Sutra (Metal)**: The orthodox sword-heart art of Azure Peak.
- ⬜ `techniques/nine_nether_art` — **Nine-Nether Devouring Art (Water)**: A forbidden vortex in the dantian that devours Qi greedily.
- ⬜ `techniques/myriad_illusion` — **Myriad Illusion Sovereign Mask (Fire)**: Saintly radiance outside, demonic Qi within: the Fated Villain's own art.
- ⬜ `techniques/taiyi_harmony` — **Taiyi Dual-Harmony Method (Wood)**: Cultivates through your bonds: each point of total companion Affection adds +0.4% idle Qi (in place of the Inner Pavilion aura).
- ⬜ `techniques/qingyun_cloud_step` — **Qingyun Mist-Step Art (Wood)**: Footwork and breath taught in the Qingyun Border Market.
- ⬜ `techniques/golden_abacus_sutra` — **Golden Abacus Star-Sutra (Metal)**: A merchant lord's inner art from Jade Metropolis Harbour: every breath counted like coin.
- ⬜ `techniques/vermilion_cauldron_sutra` — **Vermilion Furnace Heart Sutra (Fire)**: Taught in Cinnabar Pill Valley: the dantian refines Qi like a roaring cauldron.
- ⬜ `techniques/astral_void_mirror` — **Astral Void-Mirror Canon (Water)**: A secret Starfall Citadel scripture that turns the dantian into a mirror of the night sky.
- ⬜ `techniques/mountain_bulwark` — **Mountain-Bearing Bulwark Canon (Earth)**: The Righteous Alliance's foundation art: slow, heavy breaths that make the body a mountain.
- ⬜ `techniques/clear_lake_mirror` — **Clear-Lake Mirror Heart (Water)**: Still the heart like a lake at dawn and heaven's Qi reflects into you.
- ⬜ `techniques/evergreen_spring` — **Evergreen Spring Sutra (Wood)**: Qi rises through you like spring sap, gentle on the meridians.
- ⬜ `techniques/poison_peony` — **Poison Peony Smiling Art (Wood)**: A gentle smile over a venomous heart; the art feeds on the trust of those around you.
- ⬜ `techniques/corpse_earth` — **Corpse-Earth Burial Art (Earth)**: Sinks your breath into graveyard soil and devours the Qi of the long dead.
- ⬜ `techniques/blood_furnace` — **Nine-Hells Blood Furnace (Fire)**: Turns the dantian into a furnace fed with blood essence.
- ⬜ `techniques/blade_devouring` — **Ten-Thousand Blade Devouring (Metal)**: Swallow the intent of every blade you break and make it your Qi.
- ⬜ `techniques/frost_mirror_deceit` — **Frost-Mirror Heart Deceit (Ice)**: A rare Ice art: show the world a mirror while your true heart stays frozen and hidden.
- ⬜ `techniques/purple_thunder` — **Purple Thunder Heaven Canon (Thunder)**: The orthodox Thunder art.
- ⬜ `techniques/calamity_thunder` — **Calamity Thunder Devourer (Thunder)**: Swallow heaven's lightning whole.
- ⬜ `techniques/moonfrost_lotus` — **Moonfrost Lotus Scripture (Ice)**: A lotus blooms on a frozen lake under the moon: clarity without end.
- ⬜ `techniques/phoenix_nirvana` — **Phoenix Nirvana Scripture (Fire)**: Burn the old self to ash and rise again, a little closer to immortality each time.

### Meditation spots (0/13)
- ⬜ `spots/quiet_cave` — **Quiet Cave**: Your old meditation cave behind the sect.
- ⬜ `spots/sect_vein` — **Sect Spirit Vein**: Sit directly on the dragon vein beneath Cloudpeak.
- ⬜ `spots/misty_waterfall` — **Misty Waterfall**: The roar of water drowns out distraction.
- ⬜ `spots/pine_grove` — **Whispering Pine Grove**: Burn pine resin to wake the grove's old spirit.
- ⬜ `spots/moon_peak` — **Moon-Gazing Peak**: Moonlight polishes your understanding of your art.
- ⬜ `spots/azure_spring` — **Azure Mist Spring**: A hidden spring in the valley you claimed.
- ⬜ `spots/thunder_cliff` — **Thunder-Struck Cliff**: Lightning tempers the will before tribulation.
- ⬜ `spots/frost_cave` — **Frostveil Glacier Cave**: Inside the glacier, thought itself slows and sharpens.
- ⬜ `spots/ashen_pit` — **Ashen Forge-Pit**: Sit at the lip of a molten pit where ancient blades were born.
- ⬜ `spots/starlit_void` — **Starlit Void Terrace**: Between the stars, the Dao whispers.
- ⬜ `spots/phoenix_roost` — **Phoenix Wutong Roost**: Offer a phoenix feather on the old wutong tree and the roost accepts you.
- ⬜ `spots/starfall_court` — **Starfall Observatory**: The celestial court's observatory, now yours.
- ⬜ `spots/dao_heart` — **Heart of the Dao**: Where heaven and earth meet in your own chest.

### Spirit roots (0/7)
- ⬜ `roots/metal` — **Metal root**: Sharp and unyielding.
- ⬜ `roots/wood` — **Wood root**: Living Qi that heals and grows.
- ⬜ `roots/water` — **Water root**: Patient and deep.
- ⬜ `roots/fire` — **Fire root**: Fierce and refining.
- ⬜ `roots/earth` — **Earth root**: Steady as the mountain.
- ⬜ `roots/thunder` — **Thunder root**: A rare mutated root.
- ⬜ `roots/ice` — **Ice root**: A rare mutated root.

### Dao Rites blessings (0/9)
- ⬜ `blessings/ancestor_breath` — **Ancestors' Breath**: +4% idle Qi
- ⬜ `blessings/diligent_hands` — **Diligent Hands**: +10% gathering speed
- ⬜ `blessings/iron_skin` — **Iron Skin**: +8% combat power
- ⬜ `blessings/clear_mind` — **Clear Mind**: +6% all skill XP
- ⬜ `blessings/purifying_rite` — **Purifying Rite**: Pill toxicity fades 150% faster
- ⬜ `blessings/heaven_favour` — **Heaven's Favour**: +8% breakthrough chance · +5% against Heart Demons
- ⬜ `blessings/bountiful_earth` — **Bountiful Earth**: +8% double gathering drops
- ⬜ `blessings/thunder_ward` — **Thunder Ward**: +12% breakthrough · injuries 20% shorter
- ⬜ `blessings/sovereign_mandate` — **Sovereign's Mandate**: +12% idle Qi · +10% combat power
