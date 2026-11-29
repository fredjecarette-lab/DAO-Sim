# Gemini brief: painted props for the gathering and crafting scenes (87 pictures)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”. They can come over several batches (suggested: the craft stations
and the first region's props first, then region by region).

> Generated from the game data by `scripts/props-brief.ts`; ids are exact. Pictures that already exist are not listed.

## What they are for
While you mine, chop, forage or craft, the game shows a small living scene: the region's ink-wash painting behind
(`references/regions/`), **the Sovereign** cut out on the left at work (`references/figures/`), and on the right
**what he works on**: the rock, the tree, the herb patch, the snare, or the cauldron, stove, anvil or desk. Today that
object is a simple drawing (`references/current/`) and it looks flat next to the paintings. Each picture here
replaces one of them. The game animates it itself (it shakes when struck, sways, cracks of light open in a rock,
picked buds glow, the fire and the brew pulse), so each picture is **one still object, cut out**.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the regions, the figures and the creature
  cut-outs in `references/figures/`: confident ink outlines, soft layered washes, texture strokes on stone and bark,
  a touch of gold. Not pixel art, not 3D, not flat vector shapes.
- **Rich but readable**: it is shown about 120–160 px tall on a phone beside a figure of the same height, so a clear
  silhouette and strong light-and-shade matter most; texture and detail inside.
- Light from the upper left, like the figures. A soft contact shadow under the object is welcome; nothing else.
- **Transparent background** (PNG or WebP with alpha). No ground plane, no scenery, no frame, no text, no seals, no people.
- Each material should look like itself and like its icon (`references/icons/`): copper glows orange in its seams,
  spirit crystal grows clear blue prisms, Fusang Sunwood wears a red-gold crown, and so on.

## The canvas
Each kind has its own canvas (see `references/canvas_<kind>.png`): the object sits **on the base line**, centred,
filling the box without being cut off.
- **Rocks (mining):** 1400 × 1000 px; base 40 px above the bottom; about 80% of the width, up to 75% of the height.
- **Trees (woodcutting):** 1200 × 1600 px; the trunk's foot centred, 80 px above the bottom; the crown may fill the top. The axe bites a little left of centre, low on the trunk, so keep the lower trunk visible.
- **Herb patches (foraging):** 1250 × 1000 px; base 25 px above the bottom; the blooms, buds or caps in the upper half (they glow when picked).
- **The snare (trapping):** 1100 × 900 px; base 20 px above the bottom.
- **Craft stations:** the canvas given with each; standing on the bottom edge.

## Part A: the craft stations
### `props/craft/alchemy.webp` · The alchemy cauldron
- **Canvas:** 1160 × 1080 px, standing on the bottom edge
- **What:** A bronze three-legged ding cauldron on a low stone hearth, lid on, a little green-gold glow at the rim and charcoal beneath. Taoist sigils cast in its sides.

### `props/craft/cooking.webp` · The kitchen stove
- **Canvas:** 1260 × 1060 px, standing on the bottom edge
- **What:** A clay-and-brick stove with a black iron wok on the fire, a bamboo steamer stacked beside it, a few bowls and a ladle. Embers glowing in the firebox.

### `props/craft/forge.webp` · The forge
- **Canvas:** 1500 × 1160 px, standing on the bottom edge
- **What:** A dark iron anvil on a tree-stump block, a glowing ingot on it, tongs leaning against it; behind, the mouth of a stone furnace with fire.

### `props/craft/scribe.webp` · The talisman desk
- **Canvas:** 1220 × 1020 px, standing on the bottom edge
- **What:** A low lacquered writing desk with a sheet of yellow talisman paper half-written in red cinnabar, an inkstone, brushes on a rest and a small seal.

## Part B: the snare
### `props/gather/snare.webp` · A spring snare
- **What:** A bent green sapling held down by a trigger peg, a cord noose on the ground, a low leafy bush beside it. Rustic, hand-made.

## Part C: rocks (mining)
### `props/gather/copper_ore.webp` · Spirit Copper Ore
- **Where:** Spirit Copper Seam, The Bamboo Hollows (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Soft, Qi-warm copper from shallow mountain seams; the first metal a sect smith learns on. For starter gear, tools and tempering.
- **Colours:** stone #857668–#2a221d, the material #cf7a3c (lights #f6b878)
- **Its icon:** references/icons/copper_ore.webp (the material should read the same)

### `props/gather/cold_iron.webp` · Cold Iron Ore
- **Where:** Frost-Mist Cold Iron Vein, The Misty Thickets (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Ore that stays frost-cold even in the furnace, prized for flying swords. For gear, Cold Iron tools and tempering baths.
- **Colours:** stone #77808c–#22262e, the material #94a8b8 (lights #e2eef6)
- **Its icon:** references/icons/cold_iron.webp (the material should read the same)

### `props/gather/spirit_crystal.webp` · Spirit Crystal
- **Where:** Spirit-Stone Vein, Ironback Ravine (mining)
- **What:** stone with clusters of crystal prisms growing out of it. Spirit Stone essence pressed into clear crystal by the weight of the mountain.
- **Colours:** stone #77808c–#22262e, the material #6fd0e0 (lights #e0fbff)
- **Its icon:** references/icons/spirit_crystal.webp (the material should read the same)

### `props/gather/saltpetre.webp` · Ravine Saltpetre
- **Where:** Saltpetre Ledges, Ironback Ravine (mining)
- **What:** stone with clusters of crystal prisms growing out of it. White crusts scraped from the ravine walls. Alchemists fear it; firework-makers adore it.
- **Colours:** stone #857668–#2a221d, the material #e6e0d0 (lights #ffffff)
- **Its icon:** references/icons/saltpetre.webp (the material should read the same)

### `props/gather/lodestone.webp` · Ironback Lodestone
- **Where:** Lodestone Wall, Ironback Ravine (mining)
- **What:** a boulder that is itself the material. Black stone that tugs at iron. Lay a needle on it and the needle points home.
- **Colours:** stone #7d7983–#24222a, the material #3a3a40 (lights #7a7a88)
- **Its icon:** references/icons/lodestone.webp (the material should read the same)

### `props/gather/starsteel.webp` · Astral Starsteel
- **Where:** Astral Starsteel Crater, The Blood-Lotus Marshes (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Meteoric metal still humming with starlight Qi. For mid-tier weapons, armour and Starsteel tools.
- **Colours:** stone #5c6280–#191c2c, the material #b9c4ec (lights #ffffff), glinting
- **Its icon:** references/icons/starsteel.webp (the material should read the same)

### `props/gather/cinnabar_ore.webp` · Cinnabar Ore
- **Where:** Cinnabar Deep, The Cold-Iron Caverns (mining)
- **What:** stone with clusters of crystal prisms growing out of it. Blood-red ore from tunnels where the earth-fire runs close.
- **Colours:** stone #857668–#2a221d, the material #d0382c (lights #ff8a66)
- **Its icon:** references/icons/cinnabar_ore.webp (the material should read the same)

### `props/gather/cave_sulphur.webp` · Cave Sulphur
- **Where:** Sulphur Vents, The Cold-Iron Caverns (mining)
- **What:** stone with clusters of crystal prisms growing out of it. Yellow sulphur crystals from the caverns’ hot vents. It stinks, and it drives off damp spirits.
- **Colours:** stone #7d7983–#24222a, the material #e0c84a (lights #fff4a8)
- **Its icon:** references/icons/cave_sulphur.webp (the material should read the same)

### `props/gather/galena.webp` · Silver-Lead Galena
- **Where:** Galena Grottoes, The Cold-Iron Caverns (mining)
- **What:** stone with clusters of crystal prisms growing out of it. Heavy grey cubes of lead ore laced with silver. The caverns grow them like salt.
- **Colours:** stone #77808c–#22262e, the material #8a8e98 (lights #e0e4ec)
- **Its icon:** references/icons/galena.webp (the material should read the same)

### `props/gather/heaven_jade.webp` · Nine-Heavens Jade
- **Where:** Nine-Heavens Dragon Vein, The Frostveil Steppe (mining)
- **What:** stone with the jade showing through, smooth where it breaks the surface. Jade that crystallised for ages inside a dragon vein. For high-tier gear, Heaven Jade tools and marrow-washing.
- **Colours:** stone #7d7983–#24222a, the material #4fae84 (lights #c2f4da)
- **Its icon:** references/icons/heaven_jade.webp (the material should read the same)

### `props/gather/frost_opal.webp` · Frost Opal
- **Where:** Opal Ice-Falls, The Frostveil Steppe (mining)
- **What:** stone with clusters of crystal prisms growing out of it. An opal with frost trapped inside, flashing blue and white. Always cold to the touch.
- **Colours:** stone #77808c–#22262e, the material #cfe6f2 (lights #ffffff), glinting
- **Its icon:** references/icons/frost_opal.webp (the material should read the same)

### `props/gather/void_essence.webp` · Void Crystal Essence
- **Where:** Void Crystal Rift, The Ashen Blade Wastes (mining)
- **What:** stone with clusters of crystal prisms growing out of it. Glittering dust from places where space has cracked. For void-tier gear, Void tools and void-pressure tempering.
- **Colours:** stone #6a6378–#1c1824, the material #8a64d8 (lights #e4d6ff)
- **Its icon:** references/icons/void_essence.webp (the material should read the same)

### `props/gather/ash_obsidian.webp` · Ash Obsidian
- **Where:** Obsidian Scars, The Ashen Blade Wastes (mining)
- **What:** a boulder that is itself the material. Black glass born when the old wars burned the wastes. Its edges are sharper than any blade.
- **Colours:** stone #8a8480–#2a2624, the material #2a2628 (lights #6a6268)
- **Its icon:** references/icons/ash_obsidian.webp (the material should read the same)

### `props/gather/blade_shard_relic.webp` · Fallen General’s Blade-Shard
- **Where:** Buried Armoury, The Ashen Blade Wastes (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. A shard of a general’s sword from the old wars. It still cuts the hand that holds it carelessly.
- **Colours:** stone #8a8480–#2a2624, the material #9a9aa2 (lights #ffffff), glinting
- **Its icon:** references/icons/blade_shard_relic.webp (the material should read the same)

### `props/gather/chaos_ore.webp` · Primordial Chaos Ore
- **Where:** Primordial Chaos Lode, Crimson Wyrm Trench (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Grey-violet ore from before heaven and earth parted, far heavier than it looks.
- **Colours:** stone #6a6378–#1c1824, the material #a452c8 (lights #f0b6ff), glinting
- **Its icon:** references/icons/chaos_ore.webp (the material should read the same)

### `props/gather/wyrm_ruby.webp` · Wyrmfire Ruby
- **Where:** Ruby Lair Walls, Crimson Wyrm Trench (mining)
- **What:** stone with clusters of crystal prisms growing out of it. A ruby grown in the heat of a wyrm’s lair, a flame still turning in its heart.
- **Colours:** stone #857668–#2a221d, the material #c41a2a (lights #ff7a6a), glinting
- **Its icon:** references/icons/wyrm_ruby.webp (the material should read the same)

### `props/gather/fire_agate.webp` · Fire Agate
- **Where:** Fire-Agate Seams, Crimson Wyrm Trench (mining)
- **What:** a boulder that is itself the material. Agate banded in orange and red, as if a flame had been frozen mid-flicker.
- **Colours:** stone #857668–#2a221d, the material #c8602a (lights #ffb07a)
- **Its icon:** references/icons/fire_agate.webp (the material should read the same)

### `props/gather/nether_silver.webp` · Nether Silver
- **Where:** Velvet Abyss Silver Seam, The Abyss Underways (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Silver that grows like frost in the dark below the Velvet Abyss. It never tarnishes, only deepens.
- **Colours:** stone #6a6378–#1c1824, the material #cdd0da (lights #ffffff)
- **Its icon:** references/icons/nether_silver.webp (the material should read the same)

### `props/gather/abyss_onyx.webp` · Abyssal Onyx
- **Where:** Onyx Galleries, The Abyss Underways (mining)
- **What:** a boulder that is itself the material. Onyx so black it seems to swallow lamplight. Hold it and your shadow leans toward it.
- **Colours:** stone #6a6378–#1c1824, the material #2a2430 (lights #6a5e78)
- **Its icon:** references/icons/abyss_onyx.webp (the material should read the same)

### `props/gather/storm_iron.webp` · Storm Iron
- **Where:** Thunderhead Storm-Iron Crag, Thunder Roc Peaks (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Iron from a crag the rocs strike nightly. Hammer it and it answers with a spark.
- **Colours:** stone #77808c–#22262e, the material #7a92b8 (lights #d8e8ff), glinting
- **Its icon:** references/icons/storm_iron.webp (the material should read the same)

### `props/gather/thunder_garnet.webp` · Thunder Garnet
- **Where:** Struck Garnet Crags, Thunder Roc Peaks (mining)
- **What:** stone with clusters of crystal prisms growing out of it. A dark garnet that crackles when rubbed. Lightning seems to look for it.
- **Colours:** stone #77808c–#22262e, the material #8a2a4a (lights #e07aa0), glinting
- **Its icon:** references/icons/thunder_garnet.webp (the material should read the same)

### `props/gather/skystone.webp` · Cloud-Sea Skystone
- **Where:** Cloud-Sea Skystone Reef, The Sea of Clouds (mining)
- **What:** a boulder that is itself the material. Pale reef-stone that floats on cloud. Lighter than wood, harder than jade.
- **Colours:** stone #c9d5e2–#5e6e82, the material #e4eef8 (lights #ffffff)
- **Its icon:** references/icons/skystone.webp (the material should read the same)

### `props/gather/astral_gold.webp` · Starfall Astral Gold
- **Where:** Starfall Meteor Field, Ruins of the Starfall Court (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Cold gold from the craters of fallen stars. It glows faintly when no one is looking.
- **Colours:** stone #857668–#2a221d, the material #e6b84e (lights #fff2b8), glinting
- **Its icon:** references/icons/astral_gold.webp (the material should read the same)

### `props/gather/meteor_iron.webp` · Meteoric Iron
- **Where:** Fallen-Star Shards, Ruins of the Starfall Court (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Iron that fell from the sky with the Starfall Court, faintly patterned like frost on a window.
- **Colours:** stone #6a6378–#1c1824, the material #6a7088 (lights #c8d0e8), glinting
- **Its icon:** references/icons/meteor_iron.webp (the material should read the same)

### `props/gather/star_sapphire.webp` · Star Sapphire
- **Where:** Shattered Observatory, Ruins of the Starfall Court (mining)
- **What:** stone with clusters of crystal prisms growing out of it. A blue stone with a six-rayed star inside. The court set them in its astrolabes.
- **Colours:** stone #6a6378–#1c1824, the material #3a4ab0 (lights #a8b8ff), glinting
- **Its icon:** references/icons/star_sapphire.webp (the material should read the same)

### `props/gather/profound_iron.webp` · Nine-Heavens Profound Iron
- **Where:** Nine-Heavens Profound Vein, Nine-Heavens Relic Ruins (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Black iron that once anchored a pagoda to the earth. A thumb-sized lump weighs as much as a man.
- **Colours:** stone #6a6e78–#1c1e24, the material #d9a53c (lights #ffe2a0)
- **Its icon:** references/icons/profound_iron.webp (the material should read the same)

### `props/gather/seal_bronze.webp` · Heaven-Sealing Bronze
- **Where:** Fallen Bell Field, Nine-Heavens Relic Ruins (mining)
- **What:** weathered mountain stone with the ore showing in its seams and a few nuggets breaking the surface. Bronze from the ruins’ sealing bells, green with age and still humming a little.
- **Colours:** stone #7d7983–#24222a, the material #a8783a (lights #e8c07a)
- **Its icon:** references/icons/seal_bronze.webp (the material should read the same)

### `props/gather/origin_stone.webp` · Unwritten Origin Stone
- **Where:** Unwritten Origin Quarry, The Unwritten Edge (mining)
- **What:** a boulder that is itself the material. Raw stone from where the Heavenly Script stops. Nothing has been decided about it yet.
- **Colours:** stone #e8e2d4–#8a8274, the material #2a2620 (lights #5a544a)
- **Its icon:** references/icons/origin_stone.webp (the material should read the same)

### `props/gather/blank_jade.webp` · Blank Jade
- **Where:** Uncarved Jade Bed, The Unwritten Edge (mining)
- **What:** stone with the jade showing through, smooth where it breaks the surface. Jade with no colour and no flaw, waiting to be told what it is. The only thing at the Edge written in full.
- **Colours:** stone #e8e2d4–#8a8274, the material #f4f0e8 (lights #ffffff)
- **Its icon:** references/icons/blank_jade.webp (the material should read the same)

## Part D: trees (woodcutting)
### `props/gather/spirit_bamboo.webp` · Cloudpeak Bamboo
- **Where:** Cloudpeak Bamboo Grove, The Bamboo Hollows (woodcutting)
- **What:** a clump of tall bamboo stalks with leaves. Springy green bamboo from Cloudpeak's own slopes. Becomes scroll rods, starter blades, fishing rods and garden beds.
- **Colours:** bark #5f9a6e, leaves #4f8a5e, accent #b8e0b0 (blossom, fruit or glow)
- **Its icon:** references/icons/spirit_bamboo.webp (the material should read the same)

### `props/gather/purple_bamboo.webp` · Purple-Vein Bamboo
- **Where:** Violet Bamboo Thicket, The Bamboo Hollows (woodcutting)
- **What:** a clump of tall bamboo stalks with leaves. Bamboo streaked with violet veins, springier than the common kind. Bows and wards love it.
- **Colours:** bark #7a5a8a, leaves #5a7a5e, accent #c8a8e0 (blossom, fruit or glow)
- **Its icon:** references/icons/purple_bamboo.webp (the material should read the same)

### `props/gather/bamboo_core.webp` · Thousand-Year Bamboo Core
- **Where:** Ancestral Bamboo Stand, The Bamboo Hollows (woodcutting)
- **What:** a clump of tall bamboo stalks with leaves. The golden heartwood of a bamboo older than the sect, hard as horn and still faintly green inside.
- **Colours:** bark #b8a050, leaves #5a8a5a, accent #f0e08a (blossom, fruit or glow)
- **Its icon:** references/icons/bamboo_core.webp (the material should read the same)

### `props/gather/ironwood.webp` · Black Ironwood
- **Where:** Black Ironwood Ridge, The Misty Thickets (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Dark timber hard enough to carry sword Qi. For hafts, array scrolls, Cold Iron tools and garden beds.
- **Colours:** bark #24201e, leaves #3a4840
- **Its icon:** references/icons/ironwood.webp (the material should read the same)

### `props/gather/camphor_wood.webp` · Mistbark Camphor
- **Where:** Camphor Hollow, The Misty Thickets (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Camphor whose scent clears the head and keeps moths and lesser spirits out of chests.
- **Colours:** bark #5a4a3a, leaves #4a6a4e, accent #c8e0b8 (blossom, fruit or glow)
- **Its icon:** references/icons/camphor_wood.webp (the material should read the same)

### `props/gather/pine_resin.webp` · Resin-Pine Amber
- **Where:** Resin-Pine Slope, Ironback Ravine (woodcutting)
- **What:** a pine or cypress, layered and tall. Fragrant golden amber that binds talisman ink and opens the pores in steam.
- **Colours:** bark #5a3e2a, leaves #3d5a44, accent #e8a840 (blossom, fruit or glow)
- **Its icon:** references/icons/pine_resin.webp (the material should read the same)

### `props/gather/ravine_oak.webp` · Ironback Oak
- **Where:** Gnarled Oak Ledge, Ironback Ravine (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Gnarled oak that grows in the ravine’s teeth, its grain so tight it turns a boar’s tusk.
- **Colours:** bark #4a3a2a, leaves #4a5a3a
- **Its icon:** references/icons/ravine_oak.webp (the material should read the same)

### `props/gather/thunder_wood.webp` · Thunder-Peach Wood
- **Where:** Thunder-Peach Sanctuary, The Blood-Lotus Marshes (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Peach heartwood split by tribulation lightning, still crackling with yang Qi. For thunder gear, manuals and tools.
- **Colours:** bark #4a3a30, leaves #58705a, accent #ef9ab4 (blossom, fruit or glow)
- **Its icon:** references/icons/thunder_wood.webp (the material should read the same)

### `props/gather/mangrove_wood.webp` · Bloodwood Mangrove
- **Where:** Bloodwood Mangroves, The Blood-Lotus Marshes (woodcutting)
- **What:** a willow with long trailing strands. Mangrove wood with red sap that sets like lacquer. It never rots, even underwater.
- **Colours:** bark #7a2a26, leaves #3e5a40, accent #c44a3a (blossom, fruit or glow)
- **Its icon:** references/icons/mangrove_wood.webp (the material should read the same)

### `props/gather/ghost_willow.webp` · Ghost Willow Bough
- **Where:** Ghost Willow Marsh, The Cold-Iron Caverns (woodcutting)
- **What:** a willow with long trailing strands. Pale willow that sways without wind and whispers to the dead.
- **Colours:** bark #6e6e76, leaves #b4c6c0, accent #e8f0ff (blossom, fruit or glow)
- **Its icon:** references/icons/ghost_willow.webp (the material should read the same)

### `props/gather/immortal_wood.webp` · Immortal Mulberry
- **Where:** Immortal Mulberry Canopy, The Frostveil Steppe (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Golden-veined mulberry that has outlived empires. For celestial regalia, feather robes and Heaven Jade tools.
- **Colours:** bark #5a4632, leaves #41704a, accent #7a2a62 (blossom, fruit or glow)
- **Its icon:** references/icons/immortal_wood.webp (the material should read the same)

### `props/gather/wutong_wood.webp` · Phoenix Wutong Wood
- **Where:** Phoenix Wutong Grove, The Ashen Blade Wastes (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Red-grained wood from the only tree a phoenix will rest upon.
- **Colours:** bark #6a5a3a, leaves #5e8e5a, accent #e8703a (blossom, fruit or glow)
- **Its icon:** references/icons/wutong_wood.webp (the material should read the same)

### `props/gather/world_tree_bark.webp` · World-Tree Bark
- **Where:** World-Tree Sapling, Crimson Wyrm Trench (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Bark from a sapling of the tree said to hold up heaven.
- **Colours:** bark #4a3c2c, leaves #30603c, accent #e0bc5e (blossom, fruit or glow)
- **Its icon:** references/icons/world_tree_bark.webp (the material should read the same)

### `props/gather/dragonblood_resin.webp` · Dragonblood Resin
- **Where:** Dragonblood Trees, Crimson Wyrm Trench (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Dark red resin bled from the trench’s dragon trees. It hardens like glass and heals like a salve.
- **Colours:** bark #5a4a3a, leaves #3a5a3a, accent #a81a1a (blossom, fruit or glow)
- **Its icon:** references/icons/dragonblood_resin.webp (the material should read the same)

### `props/gather/nether_cypress.webp` · Nether Cypress
- **Where:** Velvet Abyss Cypress Hollow, The Abyss Underways (woodcutting)
- **What:** a pine or cypress, layered and tall. Cypress that grows downward toward an absent sky. Its smoke hides the living from the dead.
- **Colours:** bark #2a2030, leaves #2e2840, accent #9a6ad8 (blossom, fruit or glow)
- **Its icon:** references/icons/nether_cypress.webp (the material should read the same)

### `props/gather/storm_pine.webp` · Storm Pine Heartwood
- **Where:** Roc-Peak Storm Pines, Thunder Roc Peaks (woodcutting)
- **What:** a pine or cypress, layered and tall. Pine heartwood ringed with lightning scars, one for every storm it outlived.
- **Colours:** bark #4a4a52, leaves #3a4c5e, accent #d8e8ff (blossom, fruit or glow)
- **Its icon:** references/icons/storm_pine.webp (the material should read the same)

### `props/gather/bolt_ash.webp` · Bolt-Struck Ash
- **Where:** Lightning-Ash Saddle, Thunder Roc Peaks (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Ash wood from trees the storms have struck. Its grain runs in the shape of a lightning bolt.
- **Colours:** bark #6a6458, leaves #4e6050, accent #d8e8ff (blossom, fruit or glow)
- **Its icon:** references/icons/bolt_ash.webp (the material should read the same)

### `props/gather/cloudwood.webp` · Floating Cloudwood
- **Where:** Floating Cloudwood Isles, The Sea of Clouds (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Timber from groves that root in drifting cloud. It weighs less than its own shadow.
- **Colours:** bark #a8a090, leaves #cfd8d6, accent #ffffff (blossom, fruit or glow)
- **Its icon:** references/icons/cloudwood.webp (the material should read the same)

### `props/gather/cloud_mulberry.webp` · Cloud Mulberry Bark
- **Where:** Mulberry Isle, The Sea of Clouds (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Bark from the mulberries of the cloud isles; silkworms fed on their leaves spin thread like mist.
- **Colours:** bark #a8a090, leaves #7a9a7a, accent #ffffff (blossom, fruit or glow)
- **Its icon:** references/icons/cloud_mulberry.webp (the material should read the same)

### `props/gather/moon_osmanthus.webp` · Moon Osmanthus Bough
- **Where:** Moon-Osmanthus Terrace, Ruins of the Starfall Court (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. A bough of the osmanthus planted to scent the moon. Its golden blossoms flavour wine and ink alike.
- **Colours:** bark #5a4a3a, leaves #3f5c4a, accent #f4d470 (blossom, fruit or glow)
- **Its icon:** references/icons/moon_osmanthus.webp (the material should read the same)

### `props/gather/star_willow.webp` · Starwillow
- **Where:** Starwillow Walk, Ruins of the Starfall Court (woodcutting)
- **What:** a willow with long trailing strands. Willow whose catkins glow like stars at night. The court planted it to light its paths.
- **Colours:** bark #6a6e7a, leaves #a8b8c8, accent #f0f4ff (blossom, fruit or glow)
- **Its icon:** references/icons/star_willow.webp (the material should read the same)

### `props/gather/fusang_wood.webp` · Fusang Sunwood
- **Where:** Fusang Sun-Tree Grove, Nine-Heavens Relic Ruins (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Wood from the tree where the ten suns rested. Warm at midnight, hot at noon.
- **Colours:** bark #6a3426, leaves #c0542c, accent #ffd25e (blossom, fruit or glow)
- **Its icon:** references/icons/fusang_wood.webp (the material should read the same)

### `props/gather/relic_sandalwood.webp` · Ancient Sandalwood
- **Where:** Temple Sandalwood Grove, Nine-Heavens Relic Ruins (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Sandalwood from the ruins’ temple groves, ten thousand years old. One shaving scents a hall.
- **Colours:** bark #6a4a32, leaves #4a5e3e, accent #e0b870 (blossom, fruit or glow)
- **Its icon:** references/icons/relic_sandalwood.webp (the material should read the same)

### `props/gather/pagoda_heartbeam.webp` · Pagoda Heart-Beam
- **Where:** The Fallen Heart-Beam, Nine-Heavens Relic Ruins (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Wood from the central beam that held the Nine-Heavens pagoda up. It hums with the weight it carried.
- **Colours:** bark #6a3e22, leaves #4a5a3a, accent #e0b060 (blossom, fruit or glow)
- **Its icon:** references/icons/pagoda_heartbeam.webp (the material should read the same)

### `props/gather/jianmu_wood.webp` · Jianmu Ladder-Wood
- **Where:** Jianmu Heaven-Ladder, The Unwritten Edge (woodcutting)
- **What:** a broad-leaved tree with a gnarled trunk and a full crown. Wood from the ladder-tree the gods climbed between worlds. It still points up.
- **Colours:** bark #7a6a40, leaves #8e8c3c, accent #f0c850 (blossom, fruit or glow)
- **Its icon:** references/icons/jianmu_wood.webp (the material should read the same)

## Part E: herb patches (foraging)
### `props/gather/dew_grass.webp` · Morning Dew Grass
- **Where:** Misty Meadow, The Bamboo Hollows (foraging)
- **What:** a clump of long spirit grass. Wild grass beaded at dawn with Qi-rich dew. The first herb a forager learns.
- **Colours:** leaves #4a7a5a, the herb #cfeeff (lights #ffffff)
- **Its icon:** references/icons/dew_grass.webp (the material should read the same)

### `props/gather/fox_clover.webp` · Fox-Ear Clover
- **Where:** Fox-Run Clearing, The Bamboo Hollows (foraging)
- **What:** broad-leaved herbs. Clover with leaves shaped like a fox’s ears. Foxes eat it to see through mist; cooks put it in porridge.
- **Colours:** leaves #4a8a4a, the herb #e8e0c8 (lights #ffffff)
- **Its icon:** references/icons/fox_clover.webp (the material should read the same)

### `props/gather/cloud_mushroom.webp` · Cloudcap Mushroom
- **Where:** Bamboo Shade Hollow, The Misty Thickets (foraging)
- **What:** a cluster of mushrooms or lingzhi. A soft white cap that grows where cloud mist settles on bamboo.
- **Colours:** leaves #5a6a52, the herb #ebe4d2 (lights #ffffff)
- **Its icon:** references/icons/cloud_mushroom.webp (the material should read the same)

### `props/gather/mist_mint.webp` · Thicket Mint
- **Where:** Dripping Mint Banks, The Misty Thickets (foraging)
- **What:** broad-leaved herbs. Cool mint that grows in the fog’s shadow. One leaf in the soup and the dantian feels rinsed.
- **Colours:** leaves #5aa080, the herb #d8f4e8 (lights #ffffff)
- **Its icon:** references/icons/mist_mint.webp (the material should read the same)

### `props/gather/bellflower_root.webp` · Shade Bellflower Root
- **Where:** Bellflower Shade, The Misty Thickets (foraging)
- **What:** flowering stems. The pale root of a violet bellflower that grows only under the thickest fog. It opens the lungs and loosens stuck Qi.
- **Colours:** leaves #4a6a5a, the herb #b8a0d8 (lights #ece0ff)
- **Its icon:** references/icons/bellflower_root.webp (the material should read the same)

### `props/gather/spirit_ginseng.webp` · Cliff Spirit Ginseng
- **Where:** Cliffside Ginseng Ledge, Ironback Ravine (foraging)
- **What:** broad-leaved herbs. Hundred-year ginseng clinging to sheer cliff ledges.
- **Colours:** leaves #3f7a4e, the herb #d0382c (lights #ff8a6e)
- **Its icon:** references/icons/spirit_ginseng.webp (the material should read the same)

### `props/gather/ravine_lichen.webp` · Goat’s-Beard Lichen
- **Where:** Bearded Rock Face, Ironback Ravine (foraging)
- **What:** a cushion of moss on stone. Pale lichen hanging from the rocks like an old man’s beard. Steeped, it steadies the breath.
- **Colours:** leaves #8a9a72, the herb #d8dcc8 (lights #ffffff)
- **Its icon:** references/icons/ravine_lichen.webp (the material should read the same)

### `props/gather/frost_lotus.webp` · Frost Lotus
- **Where:** Frost Lotus Marsh, The Blood-Lotus Marshes (foraging)
- **What:** lotus pads and blooms in a little water. A pale blue lotus that blooms only under ice.
- **Colours:** leaves #4a7a72, the herb #d6e8fa (lights #ffffff)
- **Its icon:** references/icons/frost_lotus.webp (the material should read the same)

### `props/gather/lotus_seedpod.webp` · Blood-Lotus Seedpod
- **Where:** Seedpod Shallows, The Blood-Lotus Marshes (foraging)
- **What:** a low bush with fruit. A dried seedpod of the marsh’s red lotus, rattling with bitter seeds that calm a racing heart.
- **Colours:** leaves #5a6a4a, the herb #9a5a4a (lights #d89a7a)
- **Its icon:** references/icons/lotus_seedpod.webp (the material should read the same)

### `props/gather/blood_lotus_heart.webp` · Blood-Lotus Heart
- **Where:** The Lotus That Drank a River, The Blood-Lotus Marshes (foraging)
- **What:** lotus pads and blooms in a little water. The seed-heart of the lotus that drank a river of blood. It beats, slowly, if you hold it long enough.
- **Colours:** leaves #4a3a32, the herb #a81a2a (lights #ff6a6a)
- **Its icon:** references/icons/blood_lotus_heart.webp (the material should read the same)

### `props/gather/flame_lily.webp` · Crater Flame Lily
- **Where:** Flame Lily Crater, The Cold-Iron Caverns (foraging)
- **What:** flowering stems. A crater lily with petals of living fire.
- **Colours:** leaves #3f6a40, the herb #e8502a (lights #ffc04a)
- **Its icon:** references/icons/flame_lily.webp (the material should read the same)

### `props/gather/glowcap.webp` · Cave Glowcap
- **Where:** Glowcap Gallery, The Cold-Iron Caverns (foraging)
- **What:** a cluster of mushrooms or lingzhi. A mushroom that glows soft blue in the dark. Miners follow them home.
- **Colours:** leaves #3a4a4a, the herb #9ad0c0 (lights #e0fff8)
- **Its icon:** references/icons/glowcap.webp (the material should read the same)

### `props/gather/snow_lotus.webp` · Peak Snow Lotus
- **Where:** Snow Lotus Peak, The Frostveil Steppe (foraging)
- **What:** lotus pads and blooms in a little water. A sacred white lotus from above the cloud sea.
- **Colours:** leaves #5a7a70, the herb #f2f2ee (lights #ffffff)
- **Its icon:** references/icons/snow_lotus.webp (the material should read the same)

### `props/gather/bloodvine.webp` · Nether Bloodvine
- **Where:** Nether Bloodvine Gorge, The Ashen Blade Wastes (foraging)
- **What:** climbing vines on a stone or stump. A red vine that drinks blood-Qi from old battlefields.
- **Colours:** leaves #4a2a30, the herb #b0202e (lights #ff5a66)
- **Its icon:** references/icons/bloodvine.webp (the material should read the same)

### `props/gather/ember_thistle.webp` · Ember Thistle
- **Where:** Thistle Battlefield, The Ashen Blade Wastes (foraging)
- **What:** flowering stems. A thistle with glowing red heads that grows from old sword-wounds in the earth.
- **Colours:** leaves #4a5a3a, the herb #e0502a (lights #ffb04a)
- **Its icon:** references/icons/ember_thistle.webp (the material should read the same)

### `props/gather/dao_fruit.webp` · Dao Fruit
- **Where:** Dao Fruit Grove, Crimson Wyrm Trench (foraging)
- **What:** a low bush with fruit. A golden fruit holding a sliver of the Great Dao. Most cultivators never taste one.
- **Colours:** leaves #3f6a46, the herb #e8b444 (lights #fff0a8)
- **Its icon:** references/icons/dao_fruit.webp (the material should read the same)

### `props/gather/dreamshade.webp` · Velvet Dreamshade
- **Where:** Velvet Dreamshade Hollow, The Abyss Underways (foraging)
- **What:** flowering stems. A violet leaf that shows each forager a different garden. Bitter, and full of visions.
- **Colours:** leaves #4a5a58, the herb #9466d4 (lights #e6d4ff)
- **Its icon:** references/icons/dreamshade.webp (the material should read the same)

### `props/gather/ghost_lantern.webp` · Ghost Lantern Flower
- **Where:** Lantern Meadow, The Abyss Underways (foraging)
- **What:** flowering stems. A flower like a paper lantern with a pale light inside. The dead are said to follow it home.
- **Colours:** leaves #4a5048, the herb #e8d87a (lights #fff8c8)
- **Its icon:** references/icons/ghost_lantern.webp (the material should read the same)

### `props/gather/thunder_moss.webp` · Thunder Moss
- **Where:** Roc-Nest Thunder Moss, Thunder Roc Peaks (foraging)
- **What:** a cushion of moss on stone. Moss that grows only where lightning has struck twice. It tingles on the tongue.
- **Colours:** leaves #4a6a5a, the herb #cfe2ff (lights #ffffff)
- **Its icon:** references/icons/thunder_moss.webp (the material should read the same)

### `props/gather/edelweiss.webp` · Roc-Cliff Edelweiss
- **Where:** Roc-Nest Cliffs, Thunder Roc Peaks (foraging)
- **What:** flowering stems. A woolly white flower that grows only where rocs nest. Brave pickers only.
- **Colours:** leaves #7a8a7a, the herb #f2efe2 (lights #ffffff)
- **Its icon:** references/icons/edelweiss.webp (the material should read the same)

### `props/gather/cloud_fern.webp` · Cloud-Sea Fern
- **Where:** Cloud-Sea Fern Banks, The Sea of Clouds (foraging)
- **What:** broad-leaved herbs. A fern rooted in cloud that drinks the dew of heaven. Crisp, cool, faintly sweet.
- **Colours:** leaves #6a9a8a, the herb #e8f4f0 (lights #ffffff)
- **Its icon:** references/icons/cloud_fern.webp (the material should read the same)

### `props/gather/heaven_dew_lily.webp` · Heaven-Dew Lily
- **Where:** Dew-Lily Shelves, The Sea of Clouds (foraging)
- **What:** lotus pads and blooms in a little water. A lily that opens only to catch dew falling from heaven. One drop of it is worth a day’s meditation.
- **Colours:** leaves #6a8a7a, the herb #f4ecf4 (lights #ffffff)
- **Its icon:** references/icons/heaven_dew_lily.webp (the material should read the same)

### `props/gather/star_grass.webp` · Seven-Star Grass
- **Where:** Seven-Star Meadow, Ruins of the Starfall Court (foraging)
- **What:** a clump of long spirit grass. Each blade holds seven pale stars at its tip. Alchemists grind them; scribes mix them into ink.
- **Colours:** leaves #4a6a7a, the herb #ffe8a0 (lights #fffbe0)
- **Its icon:** references/icons/star_grass.webp (the material should read the same)

### `props/gather/moonflower.webp` · Moonflower
- **Where:** Moon Garden, Ruins of the Starfall Court (foraging)
- **What:** flowering stems. A white flower that blooms for one night under the full moon, then closes for a year.
- **Colours:** leaves #4a5a6a, the herb #eeeefa (lights #ffffff)
- **Its icon:** references/icons/moonflower.webp (the material should read the same)

### `props/gather/nine_leaf_grass.webp` · Nine-Leaf Immortal Grass
- **Where:** Ruined Immortal Herb Garden, Nine-Heavens Relic Ruins (foraging)
- **What:** broad-leaved herbs. An immortal's herb gone wild in a ruined garden. One leaf for each heaven.
- **Colours:** leaves #3f8a5a, the herb #e8c050 (lights #fff0b0)
- **Its icon:** references/icons/nine_leaf_grass.webp (the material should read the same)

### `props/gather/lingxiao_vine.webp` · Lingxiao Trumpet Vine
- **Where:** Vine-Grown Pagoda Steps, Nine-Heavens Relic Ruins (foraging)
- **What:** climbing vines on a stone or stump. An orange trumpet vine that climbs the pagoda’s ruins toward heaven. Its flowers open the channels.
- **Colours:** leaves #3f6a3a, the herb #e87a3a (lights #ffc08a)
- **Its icon:** references/icons/lingxiao_vine.webp (the material should read the same)

### `props/gather/immortal_matsutake.webp` · Immortal Pine Mushroom
- **Where:** Immortal Pine Needles, Nine-Heavens Relic Ruins (foraging)
- **What:** a cluster of mushrooms or lingzhi. A pine mushroom from an immortal’s grove, its scent alone enough to steady a wandering mind.
- **Colours:** leaves #4a5a3a, the herb #c89a6a (lights #f4dcb8)
- **Its icon:** references/icons/immortal_matsutake.webp (the material should read the same)

### `props/gather/blank_blossom.webp` · Unwritten Blossom
- **Where:** Unwritten Blossom Field, The Unwritten Edge (foraging)
- **What:** flowering stems. A flower with no colour yet. Whatever you brew or write with it becomes a little more true.
- **Colours:** leaves #5a5a54, the herb #f4efe2 (lights #ffffff)
- **Its icon:** references/icons/blank_blossom.webp (the material should read the same)

## What to deliver
```
props-batch-N.zip
  props/craft/<station>.webp
  props/gather/<item id>.webp      (the file names above, exactly)
```

## Thank you
If a prop would sit happily in its region painting next to the Sovereign's figure, it's right.
