# Art and design brief for Gemini (playtest of 22 November 2026)

*Sovereign of the Fated Dao* is a xianxia idle game with dating-sim stories. You don't need the
code: **you make pictures and written answers, put them in a zip, and Claude wires them into the
game.** The file name and folder decide where each picture appears, so please follow them exactly.

## How to deliver

1. Make the pictures in the batches below. One batch per zip is ideal (`gemini-batch-1.zip`, …).
2. Inside the zip, copy the folder paths below exactly, for example:
   ```
   gemini-batch-1.zip
   ├── maps/world.png
   ├── gear/type/brush.png
   ├── items/resource/copper_ore.png
   └── ANSWERS.md          (the written answers, part C; only in the batch where you answer them)
   ```
3. **PNG or WebP**, at least the size given, any file size: Claude compresses and converts them.
4. Lowercase file names exactly as given (the id before the extension). Leave out anything you
   are unsure of rather than guessing a name.
5. Don't send code. If you think something in the game should change, write it in `ANSWERS.md`.

## House style (every picture)

- Chinese ink-wash painting (*shuimo*) touched by xianxia magic, like a Song-dynasty scroll.
- Mostly black ink in 3–4 greys, confident brush strokes, dry-brush texture.
- Two sparse accents: vermilion `#b4322a` and gold `#c9a227`. Jade `#3f7d63` only for jade and plants.
- Elegant, a little eerie, never cartoonish; no photo or 3D look.
- **No text, letters, seals, signatures, frames or borders** (the game adds its own lettering).
- Icons: one clear subject, centred, about 8% padding, readable at 34 px, **transparent background**.

Prompt skeleton for icons:
```
Chinese ink-wash painting on a transparent background, black ink in a few greys with sparse
vermilion and gold accents, confident brush strokes, dry-brush texture, elegant xianxia mood,
strong silhouette, no text, no frame. Square 1:1, subject centred.
Subject: <the line from the table>
```

## A. Pictures, in order of impact

### Batch 1: the two maps (attach the two guide images to your prompt)

The game draws the place buttons, roads, hall pictures and the travelling hero **on top of** these
paintings, at fixed positions. The guide images show exactly where; paint the landscape to fit.

**`maps/world.png`**: exactly **1000 × 2600 px** (portrait). Guide: `world_map_guide.png`.
- **Green circles**: 15 places. Paint each landmark (a city, a sect, a citadel, a gorge) centred on its dot, about 120 px wide. The name plaque goes just below the dot, so keep that spot calm.
- **Red dashed lines**: the 16 roads the hero walks. Paint roads, paths or rivers along them.
- **Gold box, top left**: the compass is drawn there by the game; leave it empty.
- North (top) is the Crimson Eclipse, a black abyss; south (bottom) is Cloudpeak, the player's sect. Between them, from bottom to top: border market, harbour, cinnabar valley, a starfall citadel, misty valley, crimson lotus gorge, jade merchant city, bamboo sanctuary, frost steppe, ashen blade wastes, a velvet abyss citadel, an immortal citadel, a celestial court in the clouds.
- Rice-paper ground, mist between regions, mountains and water in ink. Quality: like the sect building paintings, not a diagram.
- The game now animates drifting clouds, stardust and rising sparks over both maps, so don't paint sparkles.

**`maps/sect.png`**: exactly **1000 × 1560 px**. Guide: `sect_map_guide.png`.
- One mountain with the sect's halls on terraces.
- **Gold circles**: the 11 hall medallions (the game puts each hall's picture inside). Paint a terrace or plateau under each and leave the circle quiet, with no building inside it.
- **Green circles**: where companions stroll. Put stairs or paths there.
- Stone stairs link the terraces from the gate (bottom centre) to the scripture tower (top centre).
- Optional: one version per sect style, `maps/sect_inkwash.png`, `sect_azure.png` (cool blue mist), `sect_crimson.png` (red maples and lanterns), `sect_imperial.png` (gold and vermilion).

### Batch 2: weapon types (7 icons, 512 × 512, transparent)

Fifty-eight weapons share these seven pictures (today every one shows the same sword).
| File | Subject |
|---|---|
| `gear/type/sword.png` | a straight jian with a red tassel |
| `gear/type/flyingsword.png` | a slim sword in flight, point first, trailing a ribbon of light |
| `gear/type/brush.png` | a talisman calligraphy brush, its tip glowing with vermilion ink, talisman paper curling around it |
| `gear/type/fan.png` | a scholar's folding fan, bamboo ribs with razor-thin steel edges, half open |
| `gear/type/saber.png` | a broad curved dao sabre |
| `gear/type/halberd.png` | a crescent-bladed halberd |
| `gear/type/glaive.png` | a long glaive with a storm-etched blade |

Also the three equipment slots that have no picture: `gear/slot/weapon.png` (a cultivator's
unadorned sword), `gear/slot/armor.png` (a cultivator's robe), `gear/slot/treasure.png` (a jade pendant).

### Batch 3: gathered materials (57 icons, 512 × 512, transparent)

These are what Mining, Woodcutting, Foraging, Fishing and Trapping give. They are now shown by
name, but most of them still show a placeholder. File: `items/resource/<id>.png`. Do the first ten
first (a new player sees them in the first hour): `copper_ore cold_iron spirit_bamboo ironwood
dew_grass cloud_mushroom silver_minnow jade_carp beast_hide beast_core`. (Thirteen of these already have
older art; redo them only if you want the set to match.)

| Id | Name | Subject |
|---|---|---|
| `copper_ore` | Spirit Copper Ore | Soft, Qi-warm copper from shallow mountain seams; the first metal a sect smith learns on. |
| `cold_iron` | Cold Iron Ore | Ore that stays frost-cold even in the furnace, prized for flying swords. |
| `spirit_crystal` | Spirit Crystal | Spirit Stone essence pressed into clear crystal by the weight of the mountain. |
| `starsteel` | Astral Starsteel | Meteoric metal still humming with starlight Qi. |
| `cinnabar_ore` | Cinnabar Ore | Blood-red ore from tunnels where the earth-fire runs close. |
| `heaven_jade` | Nine-Heavens Jade | Jade that crystallised for ages inside a dragon vein. |
| `void_essence` | Void Crystal Essence | Glittering dust from places where space has cracked. |
| `chaos_ore` | Primordial Chaos Ore | Grey-violet ore from before heaven and earth parted, far heavier than it looks. |
| `nether_silver` | Nether Silver | Silver that grows like frost in the dark below the Velvet Abyss. |
| `storm_iron` | Storm Iron | Iron from a crag the rocs strike nightly. |
| `skystone` | Cloud-Sea Skystone | Pale reef-stone that floats on cloud. |
| `astral_gold` | Starfall Astral Gold | Cold gold from the craters of fallen stars. |
| `profound_iron` | Nine-Heavens Profound Iron | Black iron that once anchored a pagoda to the earth. |
| `origin_stone` | Unwritten Origin Stone | Raw stone from where the Heavenly Script stops. |
| `spirit_bamboo` | Cloudpeak Bamboo | Springy green bamboo from Cloudpeak's own slopes. |
| `ironwood` | Black Ironwood | Dark timber hard enough to carry sword Qi. |
| `pine_resin` | Resin-Pine Amber | Fragrant golden amber that binds talisman ink and opens the pores in steam. |
| `thunder_wood` | Thunder-Peach Wood | Peach heartwood split by tribulation lightning, still crackling with yang Qi. |
| `ghost_willow` | Ghost Willow Bough | Pale willow that sways without wind and whispers to the dead. |
| `immortal_wood` | Immortal Mulberry | Golden-veined mulberry that has outlived empires. |
| `wutong_wood` | Phoenix Wutong Wood | Red-grained wood from the only tree a phoenix will rest upon. |
| `world_tree_bark` | World-Tree Bark | Bark from a sapling of the tree said to hold up heaven. |
| `nether_cypress` | Nether Cypress | Cypress that grows downward toward an absent sky. |
| `storm_pine` | Storm Pine Heartwood | Pine heartwood ringed with lightning scars, one for every storm it outlived. |
| `cloudwood` | Floating Cloudwood | Timber from groves that root in drifting cloud. |
| `moon_osmanthus` | Moon Osmanthus Bough | A bough of the osmanthus planted to scent the moon. |
| `fusang_wood` | Fusang Sunwood | Wood from the tree where the ten suns rested. |
| `jianmu_wood` | Jianmu Ladder-Wood | Wood from the ladder-tree the gods climbed between worlds. |
| `dew_grass` | Morning Dew Grass | Wild grass beaded at dawn with Qi-rich dew. |
| `cloud_mushroom` | Cloudcap Mushroom | A soft white cap that grows where cloud mist settles on bamboo. |
| `spirit_ginseng` | Cliff Spirit Ginseng | Hundred-year ginseng clinging to sheer cliff ledges. |
| `frost_lotus` | Frost Lotus | A pale blue lotus that blooms only under ice. |
| `flame_lily` | Crater Flame Lily | A crater lily with petals of living fire. |
| `snow_lotus` | Peak Snow Lotus | A sacred white lotus from above the cloud sea. |
| `bloodvine` | Nether Bloodvine | A red vine that drinks blood-Qi from old battlefields. |
| `dao_fruit` | Dao Fruit | A golden fruit holding a sliver of the Great Dao. |
| `dreamshade` | Velvet Dreamshade | A violet leaf that shows each forager a different garden. |
| `thunder_moss` | Thunder Moss | Moss that grows only where lightning has struck twice. |
| `cloud_fern` | Cloud-Sea Fern | A fern rooted in cloud that drinks the dew of heaven. |
| `star_grass` | Seven-Star Grass | Each blade holds seven pale stars at its tip. |
| `nine_leaf_grass` | Nine-Leaf Immortal Grass | An immortal's herb gone wild in a ruined garden. |
| `blank_blossom` | Unwritten Blossom | A flower with no colour yet. |
| `silver_minnow` | Silver Spirit Minnow | A darting little fish that shimmers with Qi. |
| `jade_carp` | Jade Carp | Green-scaled carp from the old sect pond. |
| `mist_eel` | Mist Lake Eel | A slippery eel that breathes mist instead of water. |
| `thunder_sturgeon` | Thunder Sturgeon | A huge fish that swims up lightning-struck rapids. |
| `frostfin` | Frostfin | An ice-cold fish from a lake that never thaws. |
| `dragon_koi` | Dragon-Gate Koi | A koi one leap away from becoming a dragon. |
| `star_ray` | Starlit Ray | A ray whose back mirrors a night sky no one has charted. |
| `void_angler` | Void Angler | A fish that hunts in the gaps between realms. |
| `lanternfish` | Abyss Lanternfish | A small black fish with a light on its brow. |
| `storm_salmon` | Storm-Leap Salmon | A salmon that leaps waterfalls through lightning and comes down shining. |
| `cloud_jelly` | Cloud-Sea Jellyfish | A drifting jelly of cloud and Qi. |
| `star_carp` | Heavenly River Star Carp | A carp from the river of stars. |
| `kun_fry` | Kun Fry | A fish of the Northern Dark. |
| `ink_koi` | Unwritten Ink Koi | A koi of living ink that swam out of a half-written page. |
| `beast_hide` | Spirit Beast Hide | Tough hide from Qi-fed beasts. |
| `beast_core` | Demon-Beast Core | The hard Qi pearl that grows in a spirit beast's chest. |
| `frost_wolf_pelt` | Frost Wolf Pelt | A thick white pelt that never thaws. |
| `dragon_scale` | Crimson Wyrm Scale | A scale from the flame wyrms of the deep fissures; mortal blades cannot scratch it. |
| `roc_feather` | Thunder Roc Feather | A storm-blue feather crackling with thunder Qi. |
| `qilin_horn` | Qilin Horn | The auspicious horn of a highland qilin. |
| `demon_core` | Abyssal Fiend Core | A core torn from a rift fiend, still pulsing with demonic Qi. |
| `dragon_bone` | Ancient Dragon Bone | Bone from the graveyard where true dragons go to die. |
| `nether_hide` | Nether Panther Hide | Hide of a shadow panther. |
| `kui_hide` | Thunder Kui Hide | Hide of the one-legged Kui. |
| `cloud_ambergris` | Cloud-Whale Ambergris | What the cloud whales leave behind. |
| `astral_horn` | Constellation Beast Horn | A horn shed by a beast that stepped down from the star charts. |
| `pixiu_claw` | Pixiu Treasure-Claw | A claw of the beast that eats gold and gives nothing back. |
| `hundun_heart` | Hundun Heart | The heart of a faceless chaos beast. |

### Batch 4: minigame backdrops (14, portrait 900 × 1200)

Shown at about 40% behind each minigame, so keep them **dark and quiet** (night tones, little
detail in the middle where the game's pieces sit). File: `minigames/<id>.png`.
| Id | Scene |
|---|---|
| `cultivate` | a meditation cave, a lotus cushion, a thread of qi rising |
| `breath` | a cliff ledge at dawn over a sea of clouds |
| `comprehend` | a scripture hall at night, scrolls and floating characters of light |
| `craft` | an alchemy room, a bronze cauldron over spirit fire |
| `garden` | herb terraces at night, lanterns, dew |
| `build` | sect scaffolding on a mountain terrace, ropes and timber |
| `mine` | a mountain quarry, a glowing ore seam |
| `chop` | a bamboo and ironwood grove |
| `forage` | a misty meadow with mushrooms and herbs |
| `fish` | a lotus pond seen from above, moonlight on the water |
| `hunt` | a forest clearing with snares and tracks |
| `tribulation` | a storm sky with a coiling lightning dragon |
| `tribFire` | a sky of falling fire |
| `tribWind` | a gale tearing through a mountain pass |

### Batch 6: the Spirit Walk scene (Cultivate › Walk), painted like the maps

The walk is a side-scrolling landscape: the hero walks along a stone path while four layers slide
past at different speeds (far peaks slowest, foreground rocks fastest). Each layer is a strip that
**repeats left to right**, so its right edge must continue seamlessly into its left edge.
Attach the reference images (in `docs/art-guides/`): they show what each layer holds today. Repaint
them in the style of the new maps; keep roughly the same shapes and heights.

| File | Size (px) | Background | Holds | Reference |
|---|---|---|---|---|
| `walk/sky.png` | 2400 × 560 | opaque | sky, moon, faint distant haze (does not move) | — |
| `walk/far.png` | 1920 × 560 | transparent above and below the peaks | distant peaks, a small pagoda, birds | `walk_far_reference.png` |
| `walk/mid.png` | 1600 × 560 | transparent above | mid cliffs with pines, a waterfall, mist | `walk_mid_reference.png` |
| `walk/near.png` | 1200 × 560 | transparent above the ridge | the near ridge with the **stone path** and a few pines | `walk_near_reference.png`, `walk_near_path_guide.png` |
| `walk/fore.png` | 1680 × 560 | transparent except the bottom | low foreground rocks and grass, bottom ~15% only (the hero walks behind it) | `walk_fore_reference.png` |

- **The near layer's path must follow the red line** in `walk_near_path_guide.png`: the hero's feet are placed on that curve.
- Keep the upper half of the near and fore layers empty (the hero and the sky show there).
- Soft ink, not busy: the game adds its own drifting mist and stardust on top.

### Batch 5 (ongoing): milestone event pictures

Keep working through the 16:9 milestone pictures in your existing illustration plan
(`milestones/<milestoneId>.png`). They now open full screen when tapped, so quality shows.

## B. Optional, if you have ideas

Painted sprites for the planting minigame pieces (a weed, dry soil, a ripe spirit fruit, a
healthy plant), 256 × 256 each, transparent, in `minigames/garden/`: `weed.png`, `dry.png`,
`ripe.png`, `done.png`.

## C. Questions to answer (write the answers in `ANSWERS.md`)

Short, decisive answers with numbers are best. Claude applies the changes you recommend.

**C1. Farming pace.** Crops used to grow in 45 s to 90 min; the playtester said that was too fast.
They now grow in: Spirit Grass 8 min · Jade Lotus 15 min · Blood Orchid 20 min · Ginseng 30 min ·
Dewflower 45 min · Flameberry 1 h · Millet 1 h 20 · Ice Plum 1 h 40 · Pepper 2 h · Dragonfruit 2 h 30 ·
Night Lotus 3 h · Thunder Bamboo 3 h 30 · Jade Rice 4 h · Chrysanthemum 5 h · Peach 6 h · Chaos Lotus 8 h.
- Harvests give 2 / 3 / 4 / 6 herbs by care grade (Common / Fine / Superior / Perfect). They used to give 1 / 2 / 2 / 3.
- Plots: 4 at the start, +1 per Herb Terrace level, 9 at level 5.
- Speed-ups: tending minigame ÷1.5 grow time, Herb Terrace −6% per level, the Spirit Hoe up to −45%, a companion assigned as Garden Steward, who replants on their own at ×0.7 time.
- Demand: most pills and dishes need 1–3 herbs, a few need 6–35; the second breakthrough needs 2 Spirit Grass.

Does this feel right for an idle game where players check in 2–4 times a day? Recommend times
and yields, and whether tending should give more.

**C2. Realm pace.** Simulated idle player: Qi Condensation I at 90 s, II at 13 min, III at 34 min,
Foundation at 76 min, Golden Core at 3.8 h, Nascent Soul at 14 h, Soul Transformation at 3.4 days,
Void Tribulation 10 days, Dao Sovereign 22 days, Mahayana 44 days, Half-Step Immortal 78 days,
True Immortal 134 days, Eternal Dao Monarch 217 days. The playtester broke through four times in the
first evening. Is the first-day ramp too fast, too slow or right? Where would you put the first
"wall"? Answer in realm names and hours.

**C3. Trapping vs hunting.** There are two ways to hunt:
- **Beast Trapping** is an idle gathering skill: pick a spot, get hides, cores and feathers over time.
- **World › Hunt** is combat hunting grounds: fights against creatures with your weapon style. It gives combat XP and gear drops, including some of the same beast materials.
Both use the one idle-activity slot. Keep both, or fold trapping into the Hunt screen (for example, "Set snares here" on each hunting ground)? Recommend one, and say why from the player's view.

**C4. Words that sound like a developer.** The playtester disliked UI text that reads like
developer speech. Reply with a list of rewrites in the form "current text → better text". For
example, "Play live" became "Take up the axe" and "View scene" became "Share the moment". (If you
only have screenshots, use those.)
