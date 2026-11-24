# Gemini brief: item icons (dishes, tools, materials, talismans)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”. There are **138 icons**; they can come over several batches
(suggested order: Part A, Part B, Part C, Part D).

> Generated from the game data by `scripts/items-brief.ts`; ids and names are exact. Items that already have a picture are not listed.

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

## Part A: cooked dishes (36)
Each is a finished dish, served: a bowl, plate, skewer, pot or basket, as the name says, with its ingredients
recognisable. Steam or a little glow for the rarer ones.

| File | Dish | Rarity | Description | Made from |
|---|---|---|---|---|
| `items/dish/grilled_minnow.webp` | Grilled Spirit Minnow | Common | Crisp minnows on a bamboo skewer. Simple and warming. | Silver Spirit Minnow |
| `items/dish/herb_wrapped_game.webp` | Spirit-Grass Wrapped Game | Common | Game bound in spirit grass and baked in the coals. A hunter's first meal of the day. | Spirit Game Meat, Spirit Grass |
| `items/dish/dew_porridge.webp` | Dew-Grass Porridge | Common | The light breakfast of monks before morning meditation. | Morning Dew Grass |
| `items/dish/cleansing_broth.webp` | Cleansing Lotus Broth | Common | A bitter broth that leaches pill poison: −25 toxicity, and it fades faster for an hour. | Morning Dew Grass, Silver Spirit Minnow |
| `items/dish/ginseng_broth.webp` | Golden Ginseng Hunter's Broth | Common | Dragon ginseng simmered with game and carp until the broth turns gold. | Spirit Game Meat, Jade Carp, Golden Dragon Ginseng |
| `items/dish/roast_game.webp` | Roasted Spirit Game | Common | Hearty spit-roast for hunters and duellists. | Spirit Game Meat |
| `items/dish/jade_carp_soup.webp` | Jade Carp Soup | Common | Clear soup that sharpens hands and eyes. | Jade Carp, Morning Dew Grass |
| `items/dish/dewflower_cakes.webp` | Moon-Dewflower Mist Cakes | Common | Steamed at night so the dewflowers stay open. Light hands, lucky finds. | Cloudcap Mushroom, Morning Dew Grass, Moonlight Dewflower |
| `items/dish/still_heart_tea.webp` | Still-Heart Tea | Common | Drink before a breakthrough: +12% to overcome a Heart Demon for an hour. | Cloudcap Mushroom, Morning Dew Grass, River Pearl |
| `items/dish/cloudcap_skewers.webp` | Cloudcap Skewers | Spirit | Cloudcaps and game meat grilled over bamboo coals. | Cloudcap Mushroom, Spirit Game Meat |
| `items/dish/flameberry_ribs.webp` | Flameberry-Glazed Wyrm Ribs | Spirit | Sticky, scorching, glazed twice. Hunters lick their fingers and go looking for a fight. | Wyrm Haunch, Cliff Spirit Ginseng, Phoenix Flameberry |
| `items/dish/sturgeon_lotus_rolls.webp` | Jade-Lotus Sturgeon Rolls | Spirit | Thunder sturgeon rolled in lotus leaves around a frost-lotus heart. It steadies a guard. | Thunder Sturgeon, Frost Lotus, Jade Lotus |
| `items/dish/millet_congee.webp` | Frostfin Golden Millet Congee | Spirit | Thick golden congee under slices of ice-cold frostfin. It fills a hunter for a night in the caverns. | Frostfin, Golden Spirit Millet |
| `items/dish/mist_eel_rice.webp` | Mist Eel Rice | Spirit | Glazed eel on ginseng rice. Qi flows easier after. | Mist Lake Eel, Cliff Spirit Ginseng |
| `items/dish/millet_cakes.webp` | Flame-Lily Millet Cakes | Spirit | Crisp cakes of golden millet and fire-lily petals. Miners eat them by the dozen. | Crater Flame Lily, Spirit Game Meat, Golden Spirit Millet |
| `items/dish/frostplum_stew.webp` | Frost-Plum Wyrm Stew | Spirit | Sour ice plums cut the fire of wyrm meat. Eat it and blows land softer. | Wyrm Haunch, Peak Snow Lotus, Frostveil Ice Plum |
| `items/dish/peach_dumplings.webp` | Thunder-Peach Dumplings | Spirit | Sweet dumplings that crackle on the tongue. | Thunder Spirit Peach, Morning Dew Grass |
| `items/dish/ashpepper_jerky.webp` | Ash-Pepper Wyrm Jerky | Earth | Wyrm meat cured in battlefield-ash pepper. Chew it on the march and smell treasure on the wind. | Wyrm Haunch, Nether Bloodvine, Ash-Ember Pepper |
| `items/dish/sturgeon_hotpot.webp` | Thunder Sturgeon Hotpot | Spirit | A fiery pot for war councils. | Thunder Sturgeon, Wyrm Haunch, Crater Flame Lily |
| `items/dish/ember_heart_roast.webp` | Ember-Heart Wyrmfruit Roast | Earth | Roasted slowly over a trench wyrm's ember-heart, which never quite stops burning. | Void Angler, Wyrm Haunch, Wyrm Ember-Heart, Wyrm-Scale Dragonfruit |
| `items/dish/frostfin_sashimi.webp` | Frostfin Sashimi | Earth | Ice-cold slices laid on snow-lotus petals. | Frostfin, Peak Snow Lotus |
| `items/dish/lantern_congee.webp` | Lanternfish Night Congee | Earth | Small lights still glow in the bowl. Eat it in the dark and the mind opens. | Abyss Lanternfish, Velvet Dreamshade, Velvet Night Lotus |
| `items/dish/abyss_hotpot.webp` | Velvet Abyss Hunter's Hotpot | Earth | A black broth that bubbles into faces. Whatever you hunt after it, you bring home more of. | Abyss Lanternfish, Wyrm Haunch, Ash-Ember Pepper, Velvet Night Lotus |
| `items/dish/thunder_haunch_roast.webp` | Thunder-Haunch Bamboo Roast | Heaven | Thunder-beast haunch stuffed with storm bamboo and moss. Every bite crackles. | Thunder-Beast Haunch, Thunder Moss, Thunder-Shoot Bamboo |
| `items/dish/koi_banquet.webp` | Dragon-Koi Banquet | Earth | A feast fit for a sect master's birthday. | Dragon-Gate Koi, Thunder Spirit Peach, Peak Snow Lotus |
| `items/dish/storm_salmon_rice.webp` | Storm-Pine Smoked Salmon Rice | Heaven | Salmon smoked over lightning-scarred pine, laid on bamboo-shoot rice. Quick hands for a long day. | Storm-Leap Salmon, Storm Pine Heartwood, Thunder-Shoot Bamboo |
| `items/dish/cloud_jelly_salad.webp` | Cloud-Jelly and Fern Salad | Heaven | Cold as a mountain morning. Alchemists swear their hands are steadier after. | Cloud-Sea Jellyfish, Cloud-Sea Fern |
| `items/dish/cloudrice_banquet.webp` | Cloud-Rice Hunters' Banquet | Immortal | Laid out on the cloud sea before a great hunt. No one leaves the table hungry or afraid. | Thunder-Beast Haunch, Storm-Leap Salmon, Cloud-Sea Fern, Cloud-Sea Jade Rice |
| `items/dish/star_ray_broth.webp` | Starlit Ray Broth | Earth | A dark broth that tastes like starlight. | Starlit Ray, Nether Bloodvine, Cloudcap Mushroom |
| `items/dish/star_carp_wine.webp` | Star-Carp in Osmanthus Wine | Immortal | Poached in moon-osmanthus wine with a chrysanthemum on top. The Starfall Court's favourite indulgence. | Heavenly River Star Carp, Moon Osmanthus Bough, Starfall Chrysanthemum |
| `items/dish/venison_skewers.webp` | Constellation Venison Skewers | Immortal | Star-beast venison dusted with seven-star grass. The skewers point the way to the next kill. | Celestial Venison, Seven-Star Grass, Starfall Chrysanthemum |
| `items/dish/kun_longevity_soup.webp` | Kun-Fry Longevity Soup | Legendary | A fish that would have become a Peng, an immortal's herb and a peach of longevity. Very hard to kill after. | Kun Fry, Nine-Leaf Immortal Grass, Peach of Immortality |
| `items/dish/immortal_tart.webp` | Immortal Peach Tart | Legendary | Flaky pastry around peaches of immortality. The Queen Mother would not approve of the butter. | Moon Osmanthus Bough, Peach of Immortality, Cloud-Sea Jade Rice |
| `items/dish/void_feast.webp` | Void Angler Feast | Heaven | A meal that feeds body, soul and Dao. | Void Angler, Dao Fruit, Wyrm Haunch |
| `items/dish/ink_koi_sashimi.webp` | Ink-Koi Sashimi | Legendary | Slices of living ink on jade rice. Words you never learned settle on the tongue. | Unwritten Ink Koi, Unwritten Blossom, Cloud-Sea Jade Rice |
| `items/dish/unwritten_banquet.webp` | Banquet at the Edge of the Script | Legendary | Seasoned with the ash of unfinished pages. Fate has no line written for whoever eats it. | Celestial Venison, Unwritten Ink Koi, Ash of Unwritten Pages, Chaos Green Lotus |

## Part B: gathering tools (60)
Six tool lines, ten tiers each. A tool is shown alone, diagonally across the canvas, head up. The tier's
name (in brackets) is its grade of make: copper and iron tools are plain and worn, the high tiers are spirit
metals, jade, star-iron and beyond, glowing faintly at the top.

| File | Tool | Rarity | What it is |
|---|---|---|---|
| `items/tool/tool_mining_1.webp` | Copper Pickaxe | Common | Tier 1 (Copper): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_mining_2.webp` | Cold Iron Pickaxe | Common | Tier 2 (Cold Iron): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_mining_3.webp` | Starsteel Pickaxe | Spirit | Tier 3 (Starsteel): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_mining_4.webp` | Heaven Jade Pickaxe | Spirit | Tier 4 (Heaven Jade): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_mining_5.webp` | Void Pickaxe | Earth | Tier 5 (Void): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_mining_6.webp` | Chaos Pickaxe | Earth | Tier 6 (Chaos): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_mining_7.webp` | Nether Silver Pickaxe | Heaven | Tier 7 (Nether Silver): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_mining_8.webp` | Skystone Pickaxe | Heaven | Tier 8 (Skystone): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_mining_9.webp` | Profound Iron Pickaxe | Immortal | Tier 9 (Profound Iron): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_mining_10.webp` | Origin Pickaxe | Legendary | Tier 10 (Origin): a pickaxe: a two-pointed head on a wooden haft |
| `items/tool/tool_logging_1.webp` | Copper Hatchet | Common | Tier 1 (Copper): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_logging_2.webp` | Cold Iron Hatchet | Common | Tier 2 (Cold Iron): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_logging_3.webp` | Starsteel Hatchet | Spirit | Tier 3 (Starsteel): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_logging_4.webp` | Heaven Jade Hatchet | Spirit | Tier 4 (Heaven Jade): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_logging_5.webp` | Void Hatchet | Earth | Tier 5 (Void): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_logging_6.webp` | Chaos Hatchet | Earth | Tier 6 (Chaos): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_logging_7.webp` | Nether Silver Hatchet | Heaven | Tier 7 (Nether Silver): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_logging_8.webp` | Skystone Hatchet | Heaven | Tier 8 (Skystone): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_logging_9.webp` | Profound Iron Hatchet | Immortal | Tier 9 (Profound Iron): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_logging_10.webp` | Origin Hatchet | Legendary | Tier 10 (Origin): a hatchet: a broad single-bladed axe head on a short haft |
| `items/tool/tool_foraging_1.webp` | Copper Herb Sickle | Common | Tier 1 (Copper): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_foraging_2.webp` | Cold Iron Herb Sickle | Common | Tier 2 (Cold Iron): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_foraging_3.webp` | Starsteel Herb Sickle | Spirit | Tier 3 (Starsteel): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_foraging_4.webp` | Heaven Jade Herb Sickle | Spirit | Tier 4 (Heaven Jade): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_foraging_5.webp` | Void Herb Sickle | Earth | Tier 5 (Void): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_foraging_6.webp` | Chaos Herb Sickle | Earth | Tier 6 (Chaos): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_foraging_7.webp` | Nether Silver Herb Sickle | Heaven | Tier 7 (Nether Silver): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_foraging_8.webp` | Skystone Herb Sickle | Heaven | Tier 8 (Skystone): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_foraging_9.webp` | Profound Iron Herb Sickle | Immortal | Tier 9 (Profound Iron): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_foraging_10.webp` | Origin Herb Sickle | Legendary | Tier 10 (Origin): a herb sickle: a small curved blade on a short handle, for cutting herbs |
| `items/tool/tool_fishing_1.webp` | Copper Spirit Rod | Common | Tier 1 (Copper): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_fishing_2.webp` | Cold Iron Spirit Rod | Common | Tier 2 (Cold Iron): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_fishing_3.webp` | Starsteel Spirit Rod | Spirit | Tier 3 (Starsteel): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_fishing_4.webp` | Heaven Jade Spirit Rod | Spirit | Tier 4 (Heaven Jade): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_fishing_5.webp` | Void Spirit Rod | Earth | Tier 5 (Void): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_fishing_6.webp` | Chaos Spirit Rod | Earth | Tier 6 (Chaos): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_fishing_7.webp` | Nether Silver Spirit Rod | Heaven | Tier 7 (Nether Silver): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_fishing_8.webp` | Skystone Spirit Rod | Heaven | Tier 8 (Skystone): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_fishing_9.webp` | Profound Iron Spirit Rod | Immortal | Tier 9 (Profound Iron): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_fishing_10.webp` | Origin Spirit Rod | Legendary | Tier 10 (Origin): a spirit fishing rod: a long jointed rod with line and a small float, coiled |
| `items/tool/tool_hunting_1.webp` | Copper Hunting Bow | Common | Tier 1 (Copper): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_hunting_2.webp` | Cold Iron Hunting Bow | Common | Tier 2 (Cold Iron): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_hunting_3.webp` | Starsteel Hunting Bow | Spirit | Tier 3 (Starsteel): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_hunting_4.webp` | Heaven Jade Hunting Bow | Spirit | Tier 4 (Heaven Jade): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_hunting_5.webp` | Void Hunting Bow | Earth | Tier 5 (Void): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_hunting_6.webp` | Chaos Hunting Bow | Earth | Tier 6 (Chaos): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_hunting_7.webp` | Nether Silver Hunting Bow | Heaven | Tier 7 (Nether Silver): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_hunting_8.webp` | Skystone Hunting Bow | Heaven | Tier 8 (Skystone): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_hunting_9.webp` | Profound Iron Hunting Bow | Immortal | Tier 9 (Profound Iron): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_hunting_10.webp` | Origin Hunting Bow | Legendary | Tier 10 (Origin): a hunting bow: a recurve bow with its string, perhaps an arrow beside it |
| `items/tool/tool_farming_1.webp` | Copper Spirit Hoe | Common | Tier 1 (Copper): a spirit hoe: a flat blade set at a right angle on a long handle |
| `items/tool/tool_farming_2.webp` | Cold Iron Spirit Hoe | Common | Tier 2 (Cold Iron): a spirit hoe: a flat blade set at a right angle on a long handle |
| `items/tool/tool_farming_3.webp` | Starsteel Spirit Hoe | Spirit | Tier 3 (Starsteel): a spirit hoe: a flat blade set at a right angle on a long handle |
| `items/tool/tool_farming_4.webp` | Heaven Jade Spirit Hoe | Spirit | Tier 4 (Heaven Jade): a spirit hoe: a flat blade set at a right angle on a long handle |
| `items/tool/tool_farming_5.webp` | Void Spirit Hoe | Earth | Tier 5 (Void): a spirit hoe: a flat blade set at a right angle on a long handle |
| `items/tool/tool_farming_6.webp` | Chaos Spirit Hoe | Earth | Tier 6 (Chaos): a spirit hoe: a flat blade set at a right angle on a long handle |
| `items/tool/tool_farming_7.webp` | Nether Silver Spirit Hoe | Heaven | Tier 7 (Nether Silver): a spirit hoe: a flat blade set at a right angle on a long handle |
| `items/tool/tool_farming_8.webp` | Skystone Spirit Hoe | Heaven | Tier 8 (Skystone): a spirit hoe: a flat blade set at a right angle on a long handle |
| `items/tool/tool_farming_9.webp` | Profound Iron Spirit Hoe | Immortal | Tier 9 (Profound Iron): a spirit hoe: a flat blade set at a right angle on a long handle |
| `items/tool/tool_farming_10.webp` | Origin Spirit Hoe | Legendary | Tier 10 (Origin): a spirit hoe: a flat blade set at a right angle on a long handle |

## Part C: materials (28)
Raw materials: ores, woods, beast parts, herbs, fish, treasures. Show the thing itself, not a container.

| File | Material | Rarity | Kind | Description |
|---|---|---|---|---|
| `items/resource/mistfox_fang.webp` | Mist-Fox Fang | Common | Monster | A curved fang that leaves a curl of mist where it bites. |
| `items/resource/jade_stag_antler.webp` | Jade Stag Antler | Common | Monster | Translucent antler shed by the stags of the valley fog. |
| `items/resource/ironback_plate.webp` | Ironback Hide-Plate | Common | Monster | A plate of hide so dense it turns a novice's sword. |
| `items/resource/bloodcrow_plume.webp` | Blood-Lotus Crow Plume | Common | Monster | A crimson feather that smells faintly of lotus and rot. |
| `items/resource/golem_heartstone.webp` | Golem Heartstone | Spirit | Monster | The cold, humming core that kept a stone guardian walking. |
| `items/resource/frostfang_ivory.webp` | Frostfang Ivory | Spirit | Monster | Ivory from the steppe's great frost wolves; it never warms. |
| `items/resource/ashsteel_shard.webp` | Ash-Steel Shard | Earth | Monster | A splinter of a blade from the old wars, quenched in ash. |
| `items/resource/wyrm_ember_heart.webp` | Wyrm Ember-Heart | Earth | Monster | A coal that once beat inside a trench wyrm. Still warm. |
| `items/resource/abyssal_silk.webp` | Abyssal Silk | Earth | Monster | Night-black silk spun by things that live below the Velvet Abyss. |
| `items/resource/storm_talon.webp` | Storm Talon | Heaven | Monster | A roc talon that crackles when the weather turns. |
| `items/resource/cloudsea_scale.webp` | Cloud-Sea Scale | Heaven | Monster | A pale scale from the creatures that swim the sea of clouds. |
| `items/resource/fallen_star_core.webp` | Fallen-Star Core | Immortal | Monster | A shard of a star that fell with the Starfall Court. |
| `items/resource/pagoda_relic_shard.webp` | Pagoda Relic Shard | Legendary | Monster | A fragment of the Nine-Heavens pagoda, inscribed with lost law. |
| `items/resource/script_ash.webp` | Ash of Unwritten Pages | Legendary | Monster | Grey ash from pages the Heavenly Script burned rather than finish. |
| `items/resource/earth_marrow.webp` | Earth Marrow Gem | Heaven | Treasure | Rare find: the golden marrow of a mountain, struck once in many thousand swings. |
| `items/resource/spirit_peach.webp` | Thunder Spirit Peach | Earth | Herb | A peach ripened by lightning. Sweet, and it crackles on the tongue. |
| `items/resource/phoenix_feather.webp` | Phoenix Tail Feather | Immortal | Treasure | A feather still warm with rebirth flame. It never quite goes out. |
| `items/resource/heartwood_seed.webp` | Heartwood Seed | Heaven | Treasure | Rare find: a seed with a slow green pulse, like a sleeping heart. |
| `items/resource/ancient_lingzhi.webp` | Ten-Thousand-Year Lingzhi | Heaven | Treasure | Rare find: the king of mushrooms, older than most sects. |
| `items/resource/river_pearl.webp` | River Pearl | Spirit | Treasure | A pearl from a spirit mussel, always cool to the touch. |
| `items/resource/jade_shell.webp` | Jade Clam Shell | Spirit | Treasure | A clam shell layered like polished jade. |
| `items/resource/moon_pearl.webp` | Moonlight Pearl | Immortal | Treasure | A pearl that glows like the full moon, even at noon. |
| `items/resource/turtle_shell.webp` | Ancient Turtle Shell | Heaven | Treasure | Rare find: a shell that heaven itself carved with omens. |
| `items/resource/game_meat.webp` | Spirit Game Meat | Common | Meat | Lean, Qi-rich meat from spirit beasts. |
| `items/resource/wyrm_meat.webp` | Wyrm Haunch | Earth | Meat | Fiery wyrm meat that warms the dantian. |
| `items/resource/beast_egg.webp` | Spirit Beast Egg | Heaven | Treasure | Rare find: a spirit beast egg, warm to the touch; something inside stirs. |
| `items/resource/thunder_haunch.webp` | Thunder-Beast Haunch | Heaven | Meat | Dense meat that crackles on the grill. Hunters say it makes the arm stronger for a day. |
| `items/resource/celestial_venison.webp` | Celestial Venison | Immortal | Meat | Meat of a star-born beast, rich enough to feed an immortal's banquet. |

## Part D: talismans (14)
Paper talismans (yellow or red paper with vermilion script), seals or small scrolls, as the description says.

| File | Talisman | Rarity | Description |
|---|---|---|---|
| `items/scroll/spec_bamboo_hollows.webp` | Mist-Fox Bamboo Charm | Common | The Bamboo Hollows specialty. Bamboo paper inked with copper and dew, tied with a fox's fang. The hollows open their paths to whoever carries it. +20% gathering speed, +10% double drops for 60 minutes; the first one you write also gives +2% gathering speed for good. |
| `items/scroll/spec_misty_thickets.webp` | Stag-Antler Fog Ward | Spirit | The Misty Thickets specialty. Antler dust and ironwood ash pressed into a ward. The fog of the thickets will not let anything hurt its bearer twice. +15% hunting defence, +15% hunting health for 60 minutes; the first one you write also gives +2% hunting health for good. |
| `items/scroll/spec_ironback_ravine.webp` | Ironback Amber Seal | Spirit | Ironback Ravine specialty. Resin amber poured over a shard of ironback plate. The seal strikes like a charging boar. +20% hunting attack, +10% hunting spoils for 60 minutes; the first one you write also gives +2% hunting attack for good. |
| `items/scroll/spec_lotus_marshes.webp` | Blood-Lotus Crow Talisman | Spirit | The Blood-Lotus Marshes specialty. Frost lotus and a blood-crow plume on peach-wood paper. The marsh's stillness settles in the chest. +25% Meditation XP, +10% idle Qi for 60 minutes; the first one you write also gives +1% idle Qi for good. |
| `items/scroll/spec_coldiron_caverns.webp` | Golem-Heart Forge Seal | Earth | The Cold-Iron Caverns specialty. Cinnabar and ghost willow wound around a golem's heartstone. Every hand that works near it works quicker. +25% crafting speed, +10% skill XP for 60 minutes; the first one you write also gives +2% crafting speed for good. |
| `items/scroll/spec_frostveil_steppe.webp` | Frostfang Snow-Lotus Ward | Earth | The Frostveil Steppe specialty. Snow lotus and frostfang ivory in a ward of white jade. It keeps the heart cold when Heaven tests it. +8% breakthrough chance, +15% against Heart Demons for 60 minutes; the first one you write also gives +1% breakthrough chance for good. |
| `items/scroll/spec_ashen_wastes.webp` | Ashsteel Battle Edict | Heaven | The Ashen Blade Wastes specialty. An old war edict copied in bloodvine ink onto wutong paper, weighted with ashsteel. The dead armies still answer it. +15% power, +15% hunting attack for 60 minutes; the first one you write also gives +2% power for good. |
| `items/scroll/spec_wyrm_trench.webp` | Wyrm-Ember Dao Seal | Heaven | Crimson Wyrm Trench specialty. A Dao fruit sealed in world-tree bark over a wyrm's ember heart. Lessons come quickly in its warmth. +20% skill XP, +15% gathering speed for 60 minutes; the first one you write also gives +2% skill XP for good. |
| `items/scroll/spec_abyss_underways.webp` | Abyssal Silk Dream Lantern | Heaven | The Abyss Underways specialty. Dreamshade and lanternfish oil behind a screen of abyssal silk. Poisons fade and the mind sinks deep. +50% toxicity decay, +20% Meditation XP, +10% idle Qi for 60 minutes; the first one you write also gives +1% idle Qi for good. |
| `items/scroll/spec_roc_peaks.webp` | Storm-Talon Thunder Drum | Immortal | Thunder Roc Peaks specialty. A charm drum of kui hide and storm-pine, struck with a roc's talon. Beasts drop more when it sounds. +25% hunting spoils, +15% double drops for 60 minutes; the first one you write also gives +2% hunting spoils for good. |
| `items/scroll/spec_cloud_sea.webp` | Cloud-Whale Ambergris Censer | Immortal | The Sea of Clouds specialty. Ambergris burned on cloudwood over skystone. The smoke carries Qi the way the cloud sea carries whales. +15% idle Qi, +25% meditation Qi for 60 minutes; the first one you write also gives +1% idle Qi for good. |
| `items/scroll/spec_starfall_ruins.webp` | Fallen-Star Osmanthus Chart | Immortal | Ruins of the Starfall Court specialty. A star chart drawn in osmanthus ink around a fallen star's core. It shows the gap in Heaven's guard. +10% breakthrough chance, +15% against Heart Demons for 60 minutes; the first one you write also gives +1% breakthrough chance for good. |
| `items/scroll/spec_relic_ruins.webp` | Pagoda-Relic Fusang Seal | Legendary | Nine-Heavens Relic Ruins specialty. Fusang wood and a pagoda relic shard bound with immortal herbs. Old masters seem to guide every hand. +20% gathering speed, +20% crafting speed for 60 minutes; the first one you write also gives +2% gathering speed, +2% crafting speed for good. |
| `items/scroll/spec_unwritten_edge.webp` | Script-Ash Unwritten Edict | Legendary | The Unwritten Edge specialty. An edict written in the ash of the Heavenly Script on jianmu paper. For an hour, nothing is written for you. +15% idle Qi, +15% power, +15% skill XP for 60 minutes; the first one you write also gives +2% idle Qi, +2% power for good. |

## What to deliver
```
items-batch-N.zip
  items/dish/<id>.webp        (Part A)
  items/tool/<id>.webp        (Part B)
  items/resource/<id>.webp    (Part C)
  items/scroll/<id>.webp      (Part D)
```
File names must be exactly the ids above (lowercase as written, no spaces). Square, transparent or plain paper.

## Thank you
If an icon would sit happily next to the ones in `references/`, it's right.
