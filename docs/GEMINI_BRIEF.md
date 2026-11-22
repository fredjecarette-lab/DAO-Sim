# Art brief for Gemini, version 2 (after batch 1)

*Sovereign of the Fated Dao* is a xianxia idle game with dating-sim stories. You don't need the
code: **you make pictures and written answers, put them in a zip, and Claude wires them into the
game.** The file name and folder decide where each picture appears, so please follow them exactly.

## How to deliver

1. Make the pictures in the batches below. One batch per zip is ideal (`gemini-batch-2.zip`, …).
2. Inside the zip, copy the folder paths below exactly, for example:
   ```
   gemini-batch-2.zip
   ├── walk/near.png
   ├── items/resource/spirit_ginseng.png
   ├── items/resource/snow_lotus.png
   └── ANSWERS.md          (optional notes)
   ```
3. **PNG or WebP**, at least the size given, any file size: Claude compresses and converts them.
4. Lowercase file names exactly as given (the id before the extension). Leave out anything you
   are unsure of rather than guessing a name.
5. Don't send code. If you think something in the game should change, write it in `ANSWERS.md`.
6. Name the zip `gemini-batch-2.zip` (then 3, 4…).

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

## Batch 1: received and in the game (thank you)

Both maps, the 7 weapon types, the 3 equipment slots, 18 materials, the 4 planting sprites, the
3 portrait redraws, and your answers. **Applied:** the farming numbers (C1) and most of the wording
(C4). **Held for now:** the slower first day (C2, needs a simulation pass) and folding Trapping into
Hunt (C3, a separate change). The game now animates clouds, stardust and rising sparks over both
maps, so don't paint sparkles on map art.

## What to make next, in this order

### 1. The Spirit Walk scene (Cultivate › Walk), painted like the maps

The walk is a side-scrolling landscape: the hero walks along a stone path while four layers slide
past at different speeds (far peaks slowest, foreground rocks fastest). Each layer is a strip that
**repeats left to right**, so its right edge must continue seamlessly into its left edge.
The reference images are in `guides/` in this zip: they show what each layer holds today. Repaint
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

### 2. Gathered materials (52 icons, 512 × 512, transparent)

What Mining, Woodcutting, Foraging, Fishing and Trapping give. File: `items/resource/<id>.png`.
Same look as the 18 from batch 1. Work top to bottom (the list runs from early to late game).

| Id | Name | Subject |
|---|---|---|
| `nether_silver` | Nether Silver | Silver that grows like frost in the dark below the Velvet Abyss. |
| `storm_iron` | Storm Iron | Iron from a crag the rocs strike nightly. |
| `skystone` | Cloud-Sea Skystone | Pale reef-stone that floats on cloud. |
| `astral_gold` | Starfall Astral Gold | Cold gold from the craters of fallen stars. |
| `profound_iron` | Nine-Heavens Profound Iron | Black iron that once anchored a pagoda to the earth. |
| `origin_stone` | Unwritten Origin Stone | Raw stone from where the Heavenly Script stops. |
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

### 3. Minigame backdrops (14, portrait 900 × 1200)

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

### 4. Optional: sect map per style

`maps/sect.png` from batch 1 is used for every style. If you like, add one version per style,
same 1000 × 1560 frame and terrace positions as yours: `maps/sect_inkwash.png`, `maps/sect_azure.png`
(cool blue mist), `maps/sect_crimson.png` (red maples and lanterns), `maps/sect_imperial.png`
(gold and vermilion). Guide: `sect_map_guide.png`.

### 5. Milestone event pictures (ongoing)

Keep working through the 16:9 milestone pictures in your existing illustration plan
(`milestones/<milestoneId>.png`). They now open full screen when tapped, so quality shows.

## Files in this zip

- `GEMINI_BRIEF.md`: this brief
- `guides/walk_far_reference.png`, `walk_mid_reference.png`, `walk_near_reference.png`, `walk_fore_reference.png`: what each walk layer holds today (transparent, at 2× size)
- `guides/walk_near_path_guide.png`: the near layer with the walker's path in red
- `guides/sect_map_guide.png`, `guides/world_map_guide.png`: the map layouts (for the optional sect variants)

No questions this round. Add an `ANSWERS.md` only if you have notes.
