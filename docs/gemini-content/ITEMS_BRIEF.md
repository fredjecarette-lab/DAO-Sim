# Gemini brief: item icons (dishes, tools, materials, talismans, pills)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”. There are **70 icons**; they can come over several batches
(suggested order: the parts in order; empty parts are already done).

> Generated from the game data by `scripts/items-brief.ts`; ids and names are exact. Items that already have a picture of their own are not listed.

## What they are for
Every item in the game shows as a small square icon: in the bag, in shops and recipes, and flying out of a
cooking pot, an anvil or a gathering spot to the reward box. The game draws a **rarity frame** around each icon
(plain, jade, blue, violet, crimson, gold), so the picture itself needs no frame.

## Style (all parts)
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the icons in `references/`: confident
  ink lines, soft washes, a touch of gold. Not pixel art, not 3D, not flat vector.
- **One object, centred, filling about 80% of the canvas**, three-quarter view, soft shadow underneath at most.
- **Transparent background** (PNG or WebP with alpha). A plain pale paper background is also fine (the game
  cuts it out), but **no scenery, no frame, no text, no seals, no border**.
- Shown small (40–60 px on a phone): **a clear silhouette and strong colour**; fine detail matters less.
- **Rarity** (column in each table): rarer items look richer. Common and Spirit are plain and earthy;
  Earth and Heaven get finer materials and a faint glow; Immortal and Legendary shine, with gold, light or
  spirit flame. Within one tool line the metal climbs with the tier.

## The canvas
**1024 × 1024 px**, square.

## Part A: cooked dishes (0)
Each is a finished dish, served: a bowl, plate, skewer, pot or basket, as the name says, with its ingredients
recognisable. Steam or a little glow for the rarer ones.

_All done._

## Part B: gathering tools (0)
Six tool lines, ten tiers each. A tool is shown alone, diagonally across the canvas, head up. The tier's
name (in brackets) is its grade of make: copper and iron tools are plain and worn, the high tiers are spirit
metals, jade, star-iron and beyond, glowing faintly at the top.

_All done._

## Part C: materials (70)
Raw materials: ores, woods, beast parts, herbs, fish, treasures. Show the thing itself, not a container.

| File | Material | Rarity | Kind | Description |
|---|---|---|---|---|
| `items/resource/mist_jade.webp` | River Mist Jade | Common | Ore | Pale green pebbles of jade the mountain streams wash out of the hollows. Cloudy, cheap and lucky. |
| `items/resource/purple_bamboo.webp` | Purple-Vein Bamboo | Common | Timber | Bamboo streaked with violet veins, springier than the common kind. Bows and wards love it. |
| `items/resource/fox_clover.webp` | Fox-Ear Clover | Common | Herb | Clover with leaves shaped like a fox’s ears. Foxes eat it to see through mist; cooks put it in porridge. |
| `items/resource/mud_loach.webp` | Mud Loach | Common | Fish | A whiskered loach that hides in the brook’s mud. Slippery to catch, sweet in a broth. |
| `items/resource/pheasant_plume.webp` | Silver Pheasant Plume | Common | Monster | A long tail plume from the hollows’ silver pheasants, prized for fletching and fine hems. |
| `items/resource/fog_agate.webp` | Fog Agate | Common | Ore | Banded agate grey as morning fog. Held to the light, its bands drift. |
| `items/resource/camphor_wood.webp` | Mistbark Camphor | Common | Timber | Camphor whose scent clears the head and keeps moths and lesser spirits out of chests. |
| `items/resource/mist_mint.webp` | Thicket Mint | Common | Herb | Cool mint that grows in the fog’s shadow. One leaf in the soup and the dantian feels rinsed. |
| `items/resource/thicket_crayfish.webp` | Thicket Crayfish | Common | Fish | A red crayfish from the shaded streams. It pinches like a disciple who has missed dinner. |
| `items/resource/fog_hare_fur.webp` | Fog Hare Fur | Common | Monster | Soft grey fur from the hares that vanish into the fog. Warm, light and hard to come by. |
| `items/resource/saltpetre.webp` | Ravine Saltpetre | Spirit | Ore | White crusts scraped from the ravine walls. Alchemists fear it; firework-makers adore it. |
| `items/resource/ravine_oak.webp` | Ironback Oak | Spirit | Timber | Gnarled oak that grows in the ravine’s teeth, its grain so tight it turns a boar’s tusk. |
| `items/resource/ravine_lichen.webp` | Goat’s-Beard Lichen | Spirit | Herb | Pale lichen hanging from the rocks like an old man’s beard. Steeped, it steadies the breath. |
| `items/resource/iron_catfish.webp` | Iron-Scale Catfish | Spirit | Fish | A catfish with scales like hammered iron, fat from the ravine’s deep pools. |
| `items/resource/boar_tusk.webp` | Ironback Boar Tusk | Spirit | Monster | A curved tusk from the ravine’s iron-backed boars, hard enough to scratch steel. |
| `items/resource/bog_iron.webp` | Marsh Bog Iron | Spirit | Ore | Rusty lumps of iron the marsh grows in its own mud. Ugly, but it takes a fine edge. |
| `items/resource/mangrove_wood.webp` | Bloodwood Mangrove | Spirit | Timber | Mangrove wood with red sap that sets like lacquer. It never rots, even underwater. |
| `items/resource/lotus_seedpod.webp` | Blood-Lotus Seedpod | Spirit | Herb | A dried seedpod of the marsh’s red lotus, rattling with bitter seeds that calm a racing heart. |
| `items/resource/marsh_snakehead.webp` | Marsh Snakehead | Spirit | Fish | A fierce fish that breathes air and crosses mud. Cooks say its fight goes into the broth. |
| `items/resource/heron_plume.webp` | Crimson Heron Plume | Spirit | Monster | A long red plume from the marsh herons, light as breath and stained with lotus. |
| `items/resource/cave_sulphur.webp` | Cave Sulphur | Earth | Ore | Yellow sulphur crystals from the caverns’ hot vents. It stinks, and it drives off damp spirits. |
| `items/resource/petrified_wood.webp` | Petrified Ironwood | Earth | Timber | Ironwood the caverns turned half to stone. Heavier than iron, it still shows its rings. |
| `items/resource/glowcap.webp` | Cave Glowcap | Earth | Herb | A mushroom that glows soft blue in the dark. Miners follow them home. |
| `items/resource/blind_cavefish.webp` | Blind Cavefish | Earth | Fish | A pale fish that has never seen light. It finds the hook by the hum of your Qi. |
| `items/resource/bat_leather.webp` | Frost-Bat Leather | Earth | Monster | Thin, cold leather from the cavern bats’ wings. It sheds water and frost alike. |
| `items/resource/frost_opal.webp` | Frost Opal | Earth | Ore | An opal with frost trapped inside, flashing blue and white. Always cold to the touch. |
| `items/resource/snow_birch.webp` | Snow Birch Bark | Earth | Timber | Paper-white bark from the steppe’s birches. Waterproof, it makes boxes, boots and talisman sheets. |
| `items/resource/frost_thyme.webp` | Frost Thyme | Earth | Herb | Low thyme that flowers under snow. Its smoke keeps the cold out of a traveller’s bones. |
| `items/resource/ice_whitefish.webp` | Ice-Hole Whitefish | Earth | Fish | A silver whitefish caught through holes in the ice. Its flesh is sweet and almost clear. |
| `items/resource/yak_wool.webp` | Steppe Yak Wool | Earth | Monster | Long, oily wool from the steppe’s wild yaks. A coat of it laughs at blizzards. |
| `items/resource/ash_obsidian.webp` | Ash Obsidian | Earth | Ore | Black glass born when the old wars burned the wastes. Its edges are sharper than any blade. |
| `items/resource/ash_charwood.webp` | Battlefield Charwood | Earth | Timber | Wood charred by sword-fire that never quite went out. Smiths want it for the hottest forges. |
| `items/resource/ember_thistle.webp` | Ember Thistle | Earth | Herb | A thistle with glowing red heads that grows from old sword-wounds in the earth. |
| `items/resource/cinder_crab.webp` | Cinder Crab | Earth | Fish | A crab from the wastes’ hot springs, its shell already red as if cooked. |
| `items/resource/vulture_quill.webp` | Ash Vulture Quill | Earth | Monster | A quill from the vultures that circle the old battlefields. Scribes say it writes of endings. |
| `items/resource/wyrm_ruby.webp` | Wyrmfire Ruby | Heaven | Ore | A ruby grown in the heat of a wyrm’s lair, a flame still turning in its heart. |
| `items/resource/dragonblood_resin.webp` | Dragonblood Resin | Heaven | Timber | Dark red resin bled from the trench’s dragon trees. It hardens like glass and heals like a salve. |
| `items/resource/dragon_whisker.webp` | Dragon-Whisker Fern | Heaven | Herb | A fern whose fronds curl like a dragon’s whiskers. It burns the tongue and wakes the blood. |
| `items/resource/magma_eel.webp` | Magma Eel | Heaven | Fish | An eel that swims in the trench’s molten pools. Cook it quickly, before it cooks you. |
| `items/resource/salamander_skin.webp` | Salamander Skin | Heaven | Monster | Fireproof skin shed by the trench’s salamanders. Wrap a hand in it and pick up a coal. |
| `items/resource/abyss_onyx.webp` | Abyssal Onyx | Heaven | Ore | Onyx so black it seems to swallow lamplight. Hold it and your shadow leans toward it. |
| `items/resource/shadow_bamboo.webp` | Shadow Bamboo | Heaven | Timber | Black bamboo that grows without light. Cut, it casts no shadow of its own. |
| `items/resource/ghost_lantern.webp` | Ghost Lantern Flower | Heaven | Herb | A flower like a paper lantern with a pale light inside. The dead are said to follow it home. |
| `items/resource/abyss_shrimp.webp` | Abyss Glass Shrimp | Heaven | Fish | A shrimp so clear you can see its heart beat. It lights up when it is afraid. |
| `items/resource/gloom_moth_wing.webp` | Gloom-Moth Wing | Heaven | Monster | A wing as wide as a hand from the moths of the Underways. Its dust dims any light nearby. |
| `items/resource/thunder_garnet.webp` | Thunder Garnet | Heaven | Ore | A dark garnet that crackles when rubbed. Lightning seems to look for it. |
| `items/resource/bolt_ash.webp` | Bolt-Struck Ash | Heaven | Timber | Ash wood from trees the storms have struck. Its grain runs in the shape of a lightning bolt. |
| `items/resource/edelweiss.webp` | Roc-Cliff Edelweiss | Heaven | Herb | A woolly white flower that grows only where rocs nest. Brave pickers only. |
| `items/resource/thunder_trout.webp` | Thunder Trout | Heaven | Fish | A trout that rises when thunder rolls. Its flesh has a faint, pleasant sting. |
| `items/resource/ibex_horn.webp` | Cliff Ibex Horn | Heaven | Monster | A ridged horn from the ibex that climb where rocs hunt. Each ridge is a year it survived. |
| `items/resource/cloud_crystal.webp` | Cloud Crystal | Immortal | Ore | Crystal grown from condensed cloud on the floating reefs. Nearly invisible, nearly weightless. |
| `items/resource/cloud_mulberry.webp` | Cloud Mulberry Bark | Immortal | Timber | Bark from the mulberries of the cloud isles; silkworms fed on their leaves spin thread like mist. |
| `items/resource/heaven_dew_lily.webp` | Heaven-Dew Lily | Immortal | Herb | A lily that opens only to catch dew falling from heaven. One drop of it is worth a day’s meditation. |
| `items/resource/cloud_manta.webp` | Cloud Manta | Immortal | Fish | A manta that glides through cloud instead of water. Fishermen catch it with kites. |
| `items/resource/crane_down.webp` | Cloud Crane Down | Immortal | Monster | Down from the cranes that nest on the floating isles. A pillow of it brings dreams of flight. |
| `items/resource/meteor_iron.webp` | Meteoric Iron | Immortal | Ore | Iron that fell from the sky with the Starfall Court, faintly patterned like frost on a window. |
| `items/resource/star_willow.webp` | Starwillow | Immortal | Timber | Willow whose catkins glow like stars at night. The court planted it to light its paths. |
| `items/resource/moonflower.webp` | Moonflower | Immortal | Herb | A white flower that blooms for one night under the full moon, then closes for a year. |
| `items/resource/star_squid.webp` | Starlight Squid | Immortal | Fish | A small squid with stars along its mantle. The court’s cooks served it in black ink sauce. |
| `items/resource/star_owl_feather.webp` | Star-Owl Feather | Immortal | Monster | A dark feather spotted with silver, from the owls that roost in the court’s broken towers. |
| `items/resource/seal_bronze.webp` | Heaven-Sealing Bronze | Legendary | Ore | Bronze from the ruins’ sealing bells, green with age and still humming a little. |
| `items/resource/relic_sandalwood.webp` | Ancient Sandalwood | Legendary | Timber | Sandalwood from the ruins’ temple groves, ten thousand years old. One shaving scents a hall. |
| `items/resource/lingxiao_vine.webp` | Lingxiao Trumpet Vine | Legendary | Herb | An orange trumpet vine that climbs the pagoda’s ruins toward heaven. Its flowers open the channels. |
| `items/resource/golden_arowana.webp` | Golden Arowana | Legendary | Fish | A golden fish from the ruins’ moats, said to bring fortune to any sect that keeps one. |
| `items/resource/luan_plume.webp` | Luan Bird Plume | Legendary | Monster | A five-coloured plume from the luan birds on the pagoda’s roofs. It sings when the wind passes. |
| `items/resource/blank_jade.webp` | Blank Jade | Legendary | Ore | Jade with no colour and no flaw, waiting to be told what it is. |
| `items/resource/script_reed.webp` | First-Brush Reed | Legendary | Timber | Reeds from the shore where the first brush was cut. Write with one and the ink stays. |
| `items/resource/inkwell_lily.webp` | Inkwell Lily | Legendary | Herb | A black lily whose cup fills with ink overnight. Alchemists drink it; scribes write with it. |
| `items/resource/paper_carp.webp` | Paper Carp | Legendary | Fish | A carp folded out of an unfinished page. It tastes of whatever you were going to write. |
| `items/resource/quill_feather.webp` | Quill-Beast Feather | Legendary | Monster | A feather from the beasts that live in the margins. Every one is already a perfect pen. |

## Part D: talismans (0)
Paper talismans (yellow or red paper with vermilion script), seals or small scrolls, as the description says.

_All done._

## Part E: pills and elixirs (0)
A pill or elixir as the name says: round pills in a small dish or gourd, an elixir in a small bottle, its
colour from the description. Rarer ones glow.

_All done._

## What to deliver
```
items-batch-N.zip
  items/dish/<id>.webp        (Part A)
  items/tool/<id>.webp        (Part B)
  items/resource/<id>.webp    (Part C)
  items/scroll/<id>.webp      (Part D)
  items/pill/<id>.webp        (Part E)
```
File names must be exactly the ids above (lowercase as written, no spaces). Square, transparent or plain paper.

## Thank you
If an icon would sit happily next to the ones in `references/`, it's right.
