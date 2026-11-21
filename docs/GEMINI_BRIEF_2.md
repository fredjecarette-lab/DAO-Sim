# Art brief 2 for Gemini: *Sovereign of the Fated Dao*

Thank you for the first batch: it is all in the game now. This brief lists what is still missing. Same as last time: **render the images and send them back as one ZIP**. No code, no git.

## How to deliver
- **One ZIP** whose folders mirror the game exactly. The paths below are written from the repository root, for example `src/art/gemini/skills/mining.webp`.
- **Only new or redrawn files.** Do not include pictures that were in the last ZIP.
- **File names:** lowercase, exactly the id given in the list, then `.webp`. The game finds each picture by its name alone, so a wrong name means it never shows.
- **Format and size:**
  - WebP at about quality 72;
  - icons and items: 512×512 (256×256 is fine);
  - creatures: 512×512 with a **transparent** background, like the creatures already in the game;
  - portraits: 3:4, longest side at most 900 px.
- **Backgrounds:**
  - icons and items: square, full-bleed, on warm rice paper, like the seed and pill icons from the last batch;
  - creatures: transparent.
- You do not need to do everything at once. Part A first, then B, then C as you have time.

## House style (use it in every prompt)
- **Look:** Chinese ink-wash painting (shuimo) on warm white rice paper.
- **Colours:**
  - mostly black ink in 3–4 greys, with confident brush strokes and dry-brush texture;
  - **vermilion** `#b4322a` and **gold** `#c9a227` as sparing accents;
  - jade `#3f7d63` only for jade or plant life.
- **Mood:** elegant, a little eerie, never cartoonish. A Song-dynasty scroll touched by xianxia magic.
- **Composition:** one clear subject with a strong silhouette, plenty of empty space, edges fading into the paper.
- **Never include:**
  - text, letters, seals or signatures;
  - frames or borders;
  - photographic or 3D rendering.

### Prompt template
```
Chinese ink-wash painting on warm rice paper, black ink in a few greys with sparse vermilion and gold accents,
confident brush strokes, dry-brush texture, elegant xianxia mood, one bold simple subject, no text, no frame.
Subject: <the line from the list>
Square 1:1, subject centred with generous empty space.
```

---

## Part A: icons (new, top priority, 67 files)

These are shown small (26–44 px) in lists, so each one must be a single bold emblem that still reads as a thumbnail. Until a file exists, the game shows an ink seal with a character, so each picture appears as soon as it is added.

**Folders:** every path below goes under `src/art/gemini/`, for example `skills/blade` → `src/art/gemini/skills/blade.webp`.

**What to draw for each kind:**
- **Life skills:** an emblem of the craft, such as its tool, a gesture or its product (a pickaxe in ore, a cauldron with flame, a fishing line over spirit water). Not a person.
- **Cultivation arts:** an emblem of the technique: a half-unrolled scroll, a sutra symbol or a swirl of Qi in the element’s mood (Metal: steel and gold; Wood: green growth; Water: deep blue currents; Fire: vermilion flame; Earth: ochre stone).
- **Meditation spots:** a tiny landscape vignette of the place, readable as a thumbnail.
- **Spirit roots:** the element as a glowing root or seed of energy.
- **Dao Rites blessings:** a votive object, such as incense, a talisman, a shrine lamp or an ancestral tablet with no writing.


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

---

## Part B: redraws (lingerie portraits)

Two women’s new lingerie sets came out with the wrong hair colour. Please redraw **the same pose and outfit idea** with her canon look, and keep the **same file names** so they replace the current ones:

| Files (`src/assets/images/`) | Problem | Fix |
|---|---|---|
| `qingxue_lingerie_alt4.webp`, `qingxue_lingerie_v2.webp` | black hair | **Su Qingxue has long silver-white hair** (see `char_qingxue_base_1794906492930.webp`) |
| `liuqing_lingerie_alt4.webp`, `liuqing_lingerie_v2.webp` | black hair | **Liuqing has red-auburn hair** (see `char_liuqing_courtesan_1794843149745.webp`) |
| *(optional)* `zhaolinyu_lingerie_alt4.webp`, `zhaolinyu_lingerie_v2.webp` | hair a little dark | Zhao Linyu’s hair is **golden-brown** (see `char_zhaolinyu_heiress_1794843147891.webp`) |

Same rules as before: 3:4, same face and painted ink style as her base portrait, adult, non-explicit, longest side at most 900 px.

---

## Part C: still missing from the first brief (294 files, lower priority)

These show placeholders today. The folder is in each path, under `src/art/gemini/`.

### Creatures · 1. The Bamboo Hollows (Mortal Body) (6)
- ⬜ `creatures/bamboo_hollows_silver_kit` — **Silver-Plumed Bamboo Kit**, *Thief of Shiny Stones*.
- ⬜ `creatures/bamboo_hollows_jade_ring_viper` — **Jade-Ring Bamboo Viper**, *The Green Lash*.
- ⬜ `creatures/bamboo_hollows_hollow_wisp` — **Hollow-Stalk Wisp**, *Breath in the Bamboo*.
- ⬜ `creatures/bamboo_hollows_ink_paw_bear` — **Ink-Pawed Bamboo Bear**, *Glutton of the Shoots*.
- ⬜ `creatures/bamboo_hollows_husk_sentinel` — **Bamboo-Husk Sentinel**, *Sparring Puppet of a Dead Sect*.
- ⬜ `creatures/bamboo_hollows_greytail_fox` — **Grey-Tail Mist Fox**, *Hunter in the Fog*.

### Creatures · 2. The Misty Thickets (Qi Condensation I) (8)
- ⬜ `creatures/misty_thickets_fog_hare` — **Fog-Hopper Hare**, *Gone Before the Grass Bends*.
- ⬜ `creatures/misty_thickets_dew_sprite` — **Dewdrop Mist Sprite**, *Giggle in the Fog*.
- ⬜ `creatures/misty_thickets_quill_hog` — **Needle-Quill Thicket Hog**, *Bristle of the Undergrowth*.
- ⬜ `creatures/misty_thickets_fog_kite` — **Grey Fog Kite**, *Shadow on the Mist*.
- ⬜ `creatures/misty_thickets_greenscarf_bandit` — **Green-Scarf Bandit**, *Toll-Taker of the Valley Road*.
- ⬜ `creatures/misty_thickets_weeping_banyan` — **Weeping Fog Banyan**, *The Tree That Swallows Travellers*.
- ⬜ `creatures/misty_thickets_sword_washer` — **Disgraced Sword-Washer**, *Outcast of Azure Peak*.
- ⬜ `creatures/misty_thickets_jade_stag` — **Jade-Antlered Mist Stag**, *Crown of Green Light*.

### Creatures · 3. Ironback Ravine (Qi Condensation II) (8)
- ⬜ `creatures/ironback_ravine_pebble_skink` — **Pebble-Back Skink**, *Stone That Bites*.
- ⬜ `creatures/ironback_ravine_razorwing_swift` — **Razorwing Swift**, *Sparks on the Cliff*.
- ⬜ `creatures/ironback_ravine_rattle_pangolin` — **Rattle-Scale Pangolin**, *The Rolling Fortress*.
- ⬜ `creatures/ironback_ravine_rockslide_echo` — **Rockslide Echo**, *Voice Under the Scree*.
- ⬜ `creatures/ironback_ravine_broken_sabre` — **Broken-Sabre Rogue**, *Body-Tempering Renegade*.
- ⬜ `creatures/ironback_ravine_slag_monitor` — **Slag-Tongue Rock Monitor**, *Basker on the Hot Stones*.
- ⬜ `creatures/ironback_ravine_quarry_ox` — **Rusted Quarry Ox**, *Hauler of a Dead Mine*.
- ⬜ `creatures/ironback_ravine_ironback_boar` — **Ironback Boar**, *Bull of the Gravel*.

### Creatures · 4. The Blood-Lotus Marshes (Qi Condensation III) (8)
- ⬜ `creatures/lotus_marshes_steam_toad` — **Scalding Steam Toad**, *Bellows of the Shallows*.
- ⬜ `creatures/lotus_marshes_blood_crow` — **Three-Eyed Blood-Lotus Crow**, *Carrion Omen*.
- ⬜ `creatures/lotus_marshes_will_lantern` — **Marsh Will-o'-Lantern**, *Light That Leads Astray*.
- ⬜ `creatures/lotus_marshes_mire_leech` — **Red-Mud Mire Leech**, *Two Where There Was One*.
- ⬜ `creatures/lotus_marshes_drowned_ferryman` — **Drowned Lantern-Bearer**, *Walker of the Sunken Causeway*.
- ⬜ `creatures/lotus_marshes_peach_acolyte` — **Peach-Blossom Acolyte**, *Heir to a Borrowed Legacy*.
- ⬜ `creatures/lotus_marshes_bloodcrest_heron` — **Blood-Crest Marsh Heron**, *Spear of the Reeds*.
- ⬜ `creatures/lotus_marshes_rotjaw_crocodile` — **Rot-Jaw Mud Crocodile**, *The Log That Wasn't*.

### Creatures · 5. The Cold-Iron Caverns (Foundation Establishment) (8)
- ⬜ `creatures/coldiron_caverns_lantern_bat` — **Lantern-Eye Cave Bat**, *Blink in the Dark*.
- ⬜ `creatures/coldiron_caverns_quartzback_crawler` — **Quartzback Crawler**, *Crystal on Legs*.
- ⬜ `creatures/coldiron_caverns_ore_sprite` — **Wandering Ore Sprite**, *Spark in the Vein*.
- ⬜ `creatures/coldiron_caverns_cave_wyrmling` — **Pale Cave Wyrmling**, *Blind Child of the Deep*.
- ⬜ `creatures/coldiron_caverns_miner_revenant` — **Cold-Iron Miner's Revenant**, *Swings Until the Shift Ends*.
- ⬜ `creatures/coldiron_caverns_black_lamp` — **Black-Lamp Smuggler**, *Ore-Thief of the Jade Metropolis*.
- ⬜ `creatures/coldiron_caverns_spear_centipede` — **Hanging Spear Centipede**, *Stalactite That Strikes*.
- ⬜ `creatures/coldiron_caverns_sentry_golem` — **Cold-Iron Sentry Golem**, *Watcher of the Sealed Halls*.

### Creatures · 6. The Frostveil Steppe (Golden Core) (8)
- ⬜ `creatures/frostveil_steppe_rime_ptarmigan` — **Rime Ptarmigan**, *Snow That Takes Flight*.
- ⬜ `creatures/frostveil_steppe_frostfang_runner` — **Frostfang Runner**, *Young Wolf of the Pack*.
- ⬜ `creatures/frostveil_steppe_whiteout_wraith` — **Whiteout Wraith**, *Rider of the Blizzard*.
- ⬜ `creatures/frostveil_steppe_rimehorn_aurochs` — **Rime-Horn Aurochs**, *Thunder Across the Snow*.
- ⬜ `creatures/frostveil_steppe_deserter` — **Frostveil Deserter**, *Exile of the Purge*.
- ⬜ `creatures/frostveil_steppe_star_shard_icewalker` — **Star-Shard Icewalker**, *Fragment of a Broken Sky*.
- ⬜ `creatures/frostveil_steppe_blizzard_shrike` — **Blizzard Shrike**, *Butcher of the White Wind*.
- ⬜ `creatures/frostveil_steppe_greatfang_wolf` — **Greatfang Frost Wolf**, *Alpha of the White Pack*.

### Creatures · 7. The Ashen Blade Wastes (Nascent Soul) (8)
- ⬜ `creatures/ashen_wastes_ash_vulture` — **Grey-Crowned Ash Vulture**, *Patience of the Battlefield*.
- ⬜ `creatures/ashen_wastes_ash_ghoul` — **Ash Ghoul**, *Hunger of the Fallen*.
- ⬜ `creatures/ashen_wastes_orphaned_blade` — **Orphaned Blade Spirit**, *Sword Without a Hand*.
- ⬜ `creatures/ashen_wastes_ironmask_hound` — **Ironmask War-Hound**, *Bred for the Charge*.
- ⬜ `creatures/ashen_wastes_broken_banner` — **Broken-Banner Scavenger**, *Survivor of the Twelve Banners*.
- ⬜ `creatures/ashen_wastes_cinderscale_drake` — **Cinder-Scale War Drake**, *Mount of a Dead Cavalry*.
- ⬜ `creatures/ashen_wastes_siege_mantis` — **Bronze Siege Mantis**, *Engine of a Fallen Empire*.
- ⬜ `creatures/ashen_wastes_cinder_howl` — **Cinder-Howl Demon**, *Voice of the Burning Wind*.

### Creatures · 8. Crimson Wyrm Trench (Soul Transformation) (8)
- ⬜ `creatures/wyrm_trench_cinder_salamander` — **Cinder Salamander**, *Ledge-Crawler*.
- ⬜ `creatures/wyrm_trench_slag_imp` — **Slag Imp**, *Furnace Thief*.
- ⬜ `creatures/wyrm_trench_magma_golem` — **Magma Golem**, *Walking Furnace*.
- ⬜ `creatures/wyrm_trench_ember_wyrmling` — **Ember Wyrmling**, *Hatchling of the Deep Fissure*.
- ⬜ `creatures/wyrm_trench_cinder_wraith` — **Cinder Wraith**, *Ghost of the Lower Shafts*.
- ⬜ `creatures/wyrm_trench_lava_drake` — **Lava Drake**, *Rider of the Rising Heat*.
- ⬜ `creatures/wyrm_trench_heart_eater` — **Heart-Eater Renegade**, *Swallower of Embers*.
- ⬜ `creatures/wyrm_trench_pyre_fiend` — **Pyre Fiend**, *Smelter of Souls*.

### Creatures · 9. The Abyss Underways (Void Tribulation) (8)
- ⬜ `creatures/abyss_underways_silk_crawler` — **Velvet Silk-Crawler**, *Spinner of the Upper Galleries*.
- ⬜ `creatures/abyss_underways_lantern_moth` — **Ghost-Lantern Moth**, *Drifter of the Dark Market*.
- ⬜ `creatures/abyss_underways_fox_phantasm` — **Foxfire Phantasm**, *Illusion Without a Fox*.
- ⬜ `creatures/abyss_underways_nether_hound` — **Nether Hound**, *Sniffer of Blood-Debts*.
- ⬜ `creatures/abyss_underways_altar_husk` — **Blood-Altar Husk**, *Leftover of the Cardinal's Work*.
- ⬜ `creatures/abyss_underways_widow_spinner` — **Widow-Queen Spinner**, *Weaver of the Hanging Halls*.
- ⬜ `creatures/abyss_underways_velvet_assassin` — **Exiled Velvet Assassin**, *Knife from the Feast of Unmasking*.
- ⬜ `creatures/abyss_underways_nether_marquis` — **Nether Marquis**, *Fiend of the Lower Courts*.

### Creatures · 10. Thunder Roc Peaks (Dao Sovereign) (8)
- ⬜ `creatures/roc_peaks_thunderhorn_ibex` — **Thunderhorn Ibex**, *Cliff-Leaper*.
- ⬜ `creatures/roc_peaks_squall_sprite` — **Squall Sprite**, *Spark in the Wind*.
- ⬜ `creatures/roc_peaks_roc_fledgling` — **Thunder Roc Fledgling**, *Nestling of the Black Crags*.
- ⬜ `creatures/roc_peaks_rod_sentinel` — **Lightning-Rod Sentinel**, *Tribunal Marker-Stone*.
- ⬜ `creatures/roc_peaks_stormcaller_ascetic` — **Stormcaller Ascetic**, *Pilgrim of the Ninth Thunder*.
- ⬜ `creatures/roc_peaks_lightning_qilin` — **Lightning Qilin**, *Auspice of the High Pass*.
- ⬜ `creatures/roc_peaks_tribulation_remnant` — **Tribulation Remnant**, *Leftover Lightning*.
- ⬜ `creatures/roc_peaks_thunder_roc` — **Thunder Roc**, *Wing Over the Peaks*.

### Creatures · 11. The Sea of Clouds (Mahayana Ascension) (8)
- ⬜ `creatures/cloud_sea_cloud_skate` — **Cloud Skate**, *Glider of the Lower Billows*.
- ⬜ `creatures/cloud_sea_heavenly_hound` — **Heavenly Hound**, *Bayer at Trespassers*.
- ⬜ `creatures/cloud_sea_verdict_sentinel` — **Verdict Sentinel**, *Jade Judge of the Stair*.
- ⬜ `creatures/cloud_sea_drowned_petitioner` — **Cloud-Drowned Petitioner**, *Ghost of the Unanswered Appeal*.
- ⬜ `creatures/cloud_sea_sky_heron` — **Crowned Sky-Heron**, *Wader of the Upper Billows*.
- ⬜ `creatures/cloud_sea_silver_mask` — **Silver-Mask Enforcer**, *Hand of the Cardinal*.
- ⬜ `creatures/cloud_sea_cloud_serpent` — **Cloud Serpent**, *Coil Beneath the Citadel*.
- ⬜ `creatures/cloud_sea_cloud_wall_celestial` — **Cloud-Wall Celestial**, *Rampart of the Upper Realm*.

### Creatures · 12. Ruins of the Starfall Court (Half-Step Immortal) (8)
- ⬜ `creatures/starfall_ruins_comet_hare` — **Comet Hare**, *Streak Across the Terraces*.
- ⬜ `creatures/starfall_ruins_astrolabe_drone` — **Astrolabe Drone**, *Turning Brass*.
- ⬜ `creatures/starfall_ruins_star_boar` — **Crater Star-Boar**, *Rooter of Fallen Stars*.
- ⬜ `creatures/starfall_ruins_fallen_astrologer` — **Fallen Astrologer**, *Reader of Dark Charts*.
- ⬜ `creatures/starfall_ruins_nebula_wisp` — **Nebula Wisp**, *Breath of an Unborn Star*.
- ⬜ `creatures/starfall_ruins_seven_star_crane` — **Seven-Star Crane**, *Messenger of the Mandate*.
- ⬜ `creatures/starfall_ruins_constellation_archer` — **Archer of the Mandate Charts**, *Constellation Construct*.
- ⬜ `creatures/starfall_ruins_leviathan_ray` — **Starlit Leviathan Ray**, *Swimmer of the Uncharted Night*.

### Creatures · 13. Nine-Heavens Relic Ruins (True Immortal) (8)
- ⬜ `creatures/relic_ruins_bell_spirit` — **Bronze-Bell Spirit**, *Ringer of the Nine Floors*.
- ⬜ `creatures/relic_ruins_ossuary_wyrmling` — **Ossuary Wyrmling**, *Bone-Coil of the Lower Stair*.
- ⬜ `creatures/relic_ruins_guardian_lion` — **Guardian Lion of the Ninth Step**, *Stone Warden*.
- ⬜ `creatures/relic_ruins_immortal_echo` — **Echo of a Nameless Immortal**, *Shade of the Seventh Floor*.
- ⬜ `creatures/relic_ruins_phoenix_remnant` — **Cinder-Plume Phoenix Remnant**, *Ash That Will Not Rise*.
- ⬜ `creatures/relic_ruins_tomb_guard` — **Monarch's Tomb-Guard**, *Sentinel of a Drifting Tomb*.
- ⬜ `creatures/relic_ruins_war_god_echo` — **Echo of the War-God**, *Ashfall Revenant*.
- ⬜ `creatures/relic_ruins_remnant_dragon` — **Remnant True Dragon**, *Coil of the Dragon Graveyard*.

### Creatures · 14. The Unwritten Edge (Eternal Dao Monarch) (8)
- ⬜ `creatures/unwritten_edge_ink_blot` — **Ink Blot**, *A Mistake Heaven Made*.
- ⬜ `creatures/unwritten_edge_margin_crawler` — **Margin Crawler**, *Thing from the Edge of the Page*.
- ⬜ `creatures/unwritten_edge_wanderer_echo` — **Echo of the Peach-Blossom Wanderer**, *A Charm Without a Man*.
- ⬜ `creatures/unwritten_edge_correction_warden` — **Correction Warden**, *Red-Lacquered Enforcer*.
- ⬜ `creatures/unwritten_edge_half_written_beast` — **Half-Written Beast**, *Abandoned Mid-Sentence*.
- ⬜ `creatures/unwritten_edge_saint_son_echo` — **Echo of the Saint-Son**, *Heaven's Final Hero, Again*.
- ⬜ `creatures/unwritten_edge_erasure_moth` — **Erasure Moth**, *Eater of Names*.
- ⬜ `creatures/unwritten_edge_discarded_villain` — **Discarded Villain**, *A Draft of You*.

### Gear · Slots (generic, used by every piece of that kind) (3)
- ⬜ `gear/slot/weapon` — a cultivator's **weapon**, unadorned, spirit-touched.
- ⬜ `gear/slot/armor` — a cultivator's **robe**, unadorned, spirit-touched.
- ⬜ `gear/slot/treasure` — a cultivator's **pendant**, unadorned, spirit-touched.

### Materials (85)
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

### Dishes (36)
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

### Tools (60)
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

---

## Before sending: checklist
- [ ] The folder paths in the ZIP match the ones above exactly (`src/art/gemini/...` or `src/assets/images/...`).
- [ ] The file names are exactly the ids, in lowercase, ending in `.webp`.
- [ ] There is no text, no frame and no signature in any picture.
- [ ] Creatures have a transparent background; icons and items are on rice paper.
- [ ] There are no files from the previous ZIP.
