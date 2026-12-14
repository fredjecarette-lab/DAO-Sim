# Gemini brief: the Spirit Walk's roads (28 pictures)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by `scripts/walk-brief.ts`. Pictures that already exist are not listed.

## What they are for
On the Spirit Walk the Sovereign walks, with a companion at their side, along a road to one of the world's fourteen
regions. The walk is a side-scrolling ink landscape; on the way they pass two waypoints and find old steles, and
the longer a companion walks with you, the more you share: at 100, 300 and 1,000 li together there is a scene, and
at 1,000 li they give you a keepsake to mark the road. Every picture here belongs to that road.

Five kinds, in order of importance:

1. **Region strips** (28): the walk scene's layers repainted for each region, so the player sees the land change as they travel. **Sky, far and mid matter most**; near and fore are welcome but optional (without them the common ones stay).
2. **Together paintings** (0): the companion and the Sovereign on the road.
3. **Keepsakes** (0): the gift at 1,000 li, as an icon.
4. **Waypoints** (0): the two landmarks on each road.
5. **Steles** (0): the carved stones found on each road.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the region paintings in `references/regions/`
  and the walk strip in `references/walk/`. Confident ink, soft washes, a touch of gold.
- Companions must look **exactly** like their references (face, hair, colours, outfit).
- No text, no frame, no seals or signatures in any picture. Stele inscriptions are **not** written out: the game
  prints the words beside the painting; carve suggestive, illegible characters.

---

## 1. Region strips: `walk/<region>_<layer>.webp`

The walk scene is `280 px` tall on the phone and drawn at 2×. Each layer is a strip that **repeats left to right**:
its right edge must continue seamlessly into its left edge. The layers slide past at different speeds (far slowest,
fore fastest). Paint each region's strips with **the same shapes and heights as the common strip** in
`references/walk/` (`walk_*_reference.png` show what each layer holds, at 2× size), but filled with that region's
land, colours, plants and weather, as in its painting (`references/regions/<region>.webp`).

| Layer | Size (px) | Background | Holds |
|---|---|---|---|
| `sky` | 2400 × 560 | opaque | the region's sky and weather, the farthest haze (does not move) |
| `far` | 1920 × 560 | transparent above and below the shapes | the region's distant skyline: peaks, mesas, towers, isles |
| `mid` | 1600 × 560 | transparent above | the region's middle distance: its trees, cliffs, water, ruins |
| `near` | 1200 × 560 | transparent above the ground | the ground the hero walks on, with the path on the red line |
| `fore` | 1680 × 560 | transparent except the bottom ~15% | the region's low foreground: grass, reeds, stones, ice, ash |

- **The near layer's path must follow the red line** in `references/walk/walk_near_path_guide.png`: the hero's feet are
  placed on that curve, in every region (a bamboo track, a frozen trail, a causeway of black glass… but on that line).
  The line only marks the place: never paint it red, and never copy the guide's sketched trees.
- No dark bars or borders at the left and right ends; nothing solid below the far shapes; fore has no pale or dark
  blocks, only low growth along its bottom strip.
- Keep the upper half of the near and fore layers empty (the hero, the companion and the sky show there).
- Soft ink, not busy: the game adds its own drifting mist and stardust on top.
- Exact sizes, please: the game tiles them.

### The Bamboo Hollows (`bamboo_hollows`)
- **Still needed:** `walk/bamboo_hollows_near.webp`, `walk/bamboo_hollows_fore.webp`
- **The land:** Below the burned terraces of Cloudpeak, a sea of bamboo has grown over ten thousand years of silence. Fog pools in its hollows like milk in a bowl, and the mist foxes who rule it shed fangs the way trees shed leaves; everything that dies here has one caught in its fur or its pockets. Every hunter Cloudpeak ever trained took their first blood in these hollows.
- **The road there (The Stair of Green Shadow):** The stair ends and the bamboo closes over your head like water. Down here the light turns green and slow, and fog pools in the hollows so thick you could wade it. Stalks older than any living sect creak against each other, and somewhere a wisp whistles through a hollow cane in a rhythm that sounds almost like breathing. Fox tracks cross the mud in threes. Silver pheasants burst from the undergrowth; an ink-pawed bear pauses in its feast of shoots to watch you pass, unimpressed. Between the roots, broken roof tiles glint from the terraces above. Then the fog thickens on three sides at once, and you count three grey foxes waiting in it. Two of them, the hunters say, are not really there.

### The Misty Thickets (`misty_thickets`)
- **Still needed:** `walk/misty_thickets_near.webp`, `walk/misty_thickets_fore.webp`
- **The land:** Past the bamboo sea the land falls into a valley of thorn, cedar and endless fog: the old road to Azure Mist Spirit Valley. The jade stags shed their antlers here each autumn, and everything in the thickets gnaws them for the Qi locked inside. Bandits, sprites and disgraced swordsmen hunt the same trails, and the fog hides them all.
- **The road there (The Old Azure Mist Road):** On the valley floor the fog does not lift; it simply grows rooms. Cedars stand in it like the pillars of a hall without walls, their crowns lost in grey, and every bough drips. Violet bellflowers nod in the shade. Shed jade antlers lie in long lines on the moss, every one of them pointing the same way, and dew sprites giggle as they drag the smaller ones off. Somewhere ahead, something large moves between the trees with the slow grace of a crowned thing; antler knocks against cedar, and the whole thicket goes quiet to listen. A kite cries above the fog. Then a twig snaps close behind you, and when you turn there is only a green scarf caught on a thorn, still swaying.

### Ironback Ravine (`ironback_ravine`)
- **Still needed:** `walk/ironback_ravine_near.webp`, `walk/ironback_ravine_fore.webp`
- **The land:** A wound in the hills where cold-iron veins break the surface and everything that lives there grows armour to match. Ironback boars plough the gravel, rock lizards bask on rust-red stone, and rogue disciples temper their bodies by fighting whatever the ravine produces. Every hunter leaves with hide-plates in the pack and bruises to the bone.
- **The road there (The Iron Carters’ Track):** The ravine opens beneath you like a sword-cut: walls too straight for water to have made, red with rust and black with cold-iron seams that glitter where the light strikes. Gravel crunches like broken pottery. Skinks bask in rows on the warm ledges and do not move as you pass; one of them is a stone, and one of the stones is a skink. Pale lichen sways in the updraught. On the ravine floor a rogue disciple is beating his own forearms with an iron rod, grunting with every blow, and he does not stop to look at you. Then the gravel at your feet begins to tremble, and the swifts overhead fall suddenly, completely silent.

### The Blood-Lotus Marshes (`lotus_marshes`)
- **Still needed:** `walk/lotus_marshes_near.webp`, `walk/lotus_marshes_fore.webp`
- **The land:** Below the hot springs of Crimson Lotus Gorge the water runs warm, red and shallow, and blood-lotus grows in carpets that smell of honey and rot. Three-eyed crows nest in the reeds and shed their crimson plumes over everything that dies, and the drowned do not always stay drowned. Travellers to the Gorge come here for herbs and pearls, and learn to fear the lanterns at dusk.
- **The road there (The Red-Water Causeway):** The marsh opens wide and red. Blood-lotus grows in carpets to the edge of sight, its petals thick as tongues, and the warm water between the stems runs the colour of weak tea and old wine. Steam drifts in low banks. Toads the size of dogs squat in the hot shallows and vent their throats with a hiss like kettles. Crimson herons stand on one leg, perfectly still; three-eyed crows quarrel in the dead trees, and every third eye among them turns to follow you. Somewhere a mussel shell clicks shut. The sun sinks behind the steam, and one by one, out over the deepest water, small paper lanterns begin to glow.

### The Cold-Iron Caverns (`coldiron_caverns`)
- **Still needed:** `walk/coldiron_caverns_near.webp`, `walk/coldiron_caverns_fore.webp`
- **The land:** Under the mountains between Cloudpeak and the Jade Metropolis runs a maze of frozen quarries, cut ten thousand years ago and never closed. Cold-iron veins glitter in the dark, ore spirits drift through solid stone, and golems raised by a forgotten order still guard halls nobody visits. Every guardian here was built around a heartstone, and every smuggler in the Metropolis wants one.
- **The road there (The Quarrymen’s Descent):** The galleries go down in great square steps, cut by tools that left no chisel marks, and the cold rises to meet you like a held breath. Cold-iron veins glitter in the walls. Blue glowcaps light a long gallery as faintly as moonlight in a closed room; far below, water drips into a black lake, each drop answered by an echo a little too late. Lantern-eyed bats hang from the frost in their thousands. A dead miner in a leather apron swings his pick against the stone, steady as a water clock, and does not turn his head. Deep in the dark, something long and pale shifts in the water, and the whole lake sighs.

### The Frostveil Steppe (`frostveil_steppe`)
- **Still needed:** `walk/frostveil_steppe_near.webp`, `walk/frostveil_steppe_fore.webp`
- **The land:** North of the passes the land opens into a white steppe under the broken sky of the Frostveil Shattered Star Domain, where star-fragments lie half-buried in the snow. Frost wolves run the plains in packs, ice wraiths ride the blizzards, and deserters from the Snow Queen's purges hide in the drifts. The cold here is a living thing, and it is patient.
- **The road there (The Broken-Star Road):** The plain opens to every horizon at once: white grass bowing under the wind, snow drifting in long smoking ribbons, and here and there a fallen star-fragment half buried in a drift, faintly glowing, warm enough to melt a ring around itself. Yak herds cross the distance in slow black lines. Ptarmigan burst from the snow at your feet and spiral up and away. Under the cracked sky the cold is a presence, patient and attentive, pressing at your meridians to learn what you are made of. Then, far off, a single long howl rises, and from every direction at once, the snow answers it.

### The Ashen Blade Wastes (`ashen_wastes`)
- **Still needed:** `walk/ashen_wastes_near.webp`, `walk/ashen_wastes_fore.webp`
- **The land:** A grey plain where ash falls instead of snow and every hill is a burial mound. Blades from a hundred wars lie half-buried in the dust, some still whispering, and the war-beasts of dead armies roam where their legions fell. The War-Queen's banners march along its edge, and somewhere in the ash a reborn war-god is waiting to remember himself.
- **The road there (The Road of Grey Banners):** Under one grey sky the plain runs to the end of sight, every hill a burial mound and every mound bristling with half-buried blades. Ash falls without wind. Long black scars of obsidian mark where the sword-fire burned hottest, and the dust between them whispers as you walk: steel under the surface, turning in its sleep. Vultures wheel in slow rings, as if counting, and never land. Along the far horizon the War-Queen’s banners move like a red line drawn across the world. At dusk the mounds begin, very gently, to stir, and every grey figure that climbs out of them turns its face toward the north.

### Crimson Wyrm Trench (`wyrm_trench`)
- **Still needed:** `walk/wyrm_trench_near.webp`, `walk/wyrm_trench_fore.webp`
- **The land:** South of the Ashen Blade Wastes the earth splits open into a fissure so deep its floor glows like a furnace door. War-Queen Feng Ling's legions cut wyrm scale from the upper ledges and sell the hearts to the forges; nothing that climbs lower comes back unburned. At the bottom, something enormous breathes, slow as a bellows.
- **The road there (The Black-Sand Forge Road):** The road ends at a lip of black glass, and below it the earth simply opens. Ledges step down the trench walls in red terraces, hung with legion rope-ladders and the bright tents of the scale-cutters, while dragonblood trees on the rim weep resin like slow wounds. Lower down the walls turn orange, then yellow, then a white no eye can hold, and the heat rises in waves that make the far side swim. Drakes ride the updraft in long, lazy spirals. At the bottom something breathes, slow as a bellows, and every breath lifts the hair on your arms. The cutters work in the pauses between. When the breathing stops for longer than it should, everyone on the ledges stops too, and waits.

### The Abyss Underways (`abyss_underways`)
- **Still needed:** `walk/abyss_underways_near.webp`, `walk/abyss_underways_fore.webp`
- **The land:** Below the Velvet Abyss Citadel a second city hangs upside down in the dark, a maze of galleries strung with night-black silk. Fox-fire burns where no fox walks, the ghost lanterns of the Dark Market drift down from above, and Cardinal Yin's broken blood altars still drip into the lower halls. Empress Ye Mo calls it the cellar; her executioners call it the drain.
- **The road there (The Lantern-Fall Descent):** Then the river opens, and above you hangs a second city upside down: galleries and balconies strung from the underside of the Abyss on ropes of night-black silk, lit by fox-fire burning where no fox walks. Ghost lanterns drift down from the Dark Market overhead like slow snow. Webs span whole halls, beaded with dew that trembles at every word spoken above, and somewhere a broken altar drips, patient as a water clock. Shadow panthers cross the silk bridges without a sound. Threads brush your sleeves and the back of your neck, light as a tailor's measuring cord. Somewhere in the dark, something is taking your size.

### Thunder Roc Peaks (`roc_peaks`)
- **Still needed:** `walk/roc_peaks_near.webp`, `walk/roc_peaks_fore.webp`
- **The land:** A crown of black crags rises out of the Nine Provinces toward the Upper Realm, and every summit is a lightning rod. Thunder rocs nest on the peaks, storm-pilgrims climb the passes to be struck on purpose, and the Tribunal's sky-riders patrol the last ascent to the Citadel. The weather here is a gatekeeper, and it has opinions.
- **The road there (The Ninth-Thunder Pilgrim Stair):** The stair tops out on a high saddle between two peaks, and the whole range opens before you: black summits shouldering into a sky the colour of a bruise, each crowned with a nest the size of a temple roof. Thunder rocs wheel overhead, their feathers crackling blue. Ibex stand on ledges no boot could hold, all facing the highest peak, where the Tribunal's sky-riders patrol the last climb toward the floating Citadel. Every ash tree on the saddle bears a lightning scar, like tally marks on a gaol wall. The air tastes of copper and your hair begins to lift. Somewhere below, a pilgrim laughs as the storm finds him. The weather here, the drivers say, has opinions, and it has just noticed you.

### The Sea of Clouds (`cloud_sea`)
- **Still needed:** `walk/cloud_sea_near.webp`, `walk/cloud_sea_fore.webp`
- **The land:** Beneath the floating Citadel of the Upper Realm an ocean of cloud rolls from horizon to horizon, deep enough to drown a mountain. Cloud whales sound in its billows, celestial sentinels stand on islands of white jade, and the Heavenly Hounds bay at anyone who climbs the Verdict Stair without leave. Look down and you see the Nine Provinces; look up and you see the Tribunal's foundations, and the chains.
- **The road there (The Drifting-Isle Road):** The cloud opens into a sea, rolling white from horizon to horizon, deep enough to drown a mountain. Isles of white jade float on it, each with a sentinel on its shore, and cranes rise from the smaller ones in drifts of shed down. Far off a cloud whale surfaces, its back a range of pearl hills, and sounds a note you feel in your teeth. Look down through a tear in the billows and the Nine Provinces lie below like a painted map. Look up and the Citadel's foundations fill the sky, and from them hang chains of white jade, vast and taut, sunk into something moving beneath the cloud. Then, from the Stair, comes the baying of hounds.

### Ruins of the Starfall Court (`starfall_ruins`)
- **Still needed:** `walk/starfall_ruins_near.webp`, `walk/starfall_ruins_fore.webp`
- **The land:** On the Starfall Court's broken outer rings, terraces of pale crystal float among the wreckage of fallen stars and toppled astrolabes. For ten thousand years astrologers read Heaven's mandate here; now the charts are dark, the outer observatories abandoned, and the things that once served the Script wander the ruins without orders. Some of them are still reading.
- **The road there (The Broken-Ring Causeway):** The causeway ends among the outer rings of the Starfall Court, terraces of pale crystal drifting in a night that never lifts. Fallen stars lie in the courtyards, still faintly burning, and the craters around them are veined with cold gold. An avenue of willows glows at every catkin. The great observatory stands broken open, its floor glittering with sapphires shaken from the instruments, its charts dark on every wall. Comet hares streak across the terraces, and between the broken rings a ray as wide as a courtyard glides past with another sky on its back. Something in the ruins is still reading the stars. It has stopped, and it is reading you.

### Nine-Heavens Relic Ruins (`relic_ruins`)
- **Still needed:** `walk/relic_ruins_near.webp`, `walk/relic_ruins_fore.webp`
- **The land:** Where the sky thins toward the Crimson Eclipse, the shattered Nine-Heavens Pagoda drifts on islands of floating rubble, each floor a ruin from a different age. Its bells still toll for immortals dead for ten thousand years, dragon bones lie coiled across its stairs, and since Heaven raised the Echo Legion the rewritten Sons of Destiny walk its halls in ink and ash. Matriarch Chi Yue's exiles call it the attic of history.
- **The road there (The Bell-Toll Approach):** The last island bumps against a stair, and the Nine-Heavens Pagoda rises above you in pieces, each floor a ruin from a different age, drifting a little apart from the one beneath and held by chains and stubborn masonry. Dragon bones lie coiled across the steps, their ribs arched like gates. Orange trumpet vines climb beside them, every flower pointing up. Stone lions flank each doorway, and one of them was not facing you a moment ago. Bells toll from every floor, slow and unbroken, and through the open galleries figures of ink and ash walk in step, wearing faces Heaven once wrote to be heroes. The ninth floor is lost in red sky. It is watching the stair.

### The Unwritten Edge (`unwritten_edge`)
- **Still needed:** `walk/unwritten_edge_near.webp`, `walk/unwritten_edge_fore.webp`
- **The land:** Past the Crimson Eclipse, where Matriarch Chi Yue's wound in the sky opens onto nothing, the world simply stops being written. Ash of burned pages drifts over half-finished mountains, Correction wardens patrol the margins in red lacquer, and the Echoes of every Son of Destiny march toward the one desk at the end of everything. Somewhere ahead the Scribe is still writing, and the ink is still wet.
- **The road there (The Last-Page Road):** Then the world simply stops being written. Mountains stand half finished, crisp at the summit and blurring into blank page below. A field of flowers waits with no colour yet, and beside it a bed of raw jade lies white and complete, as if someone took the trouble to finish one place. Faceless beasts wander where the Script forgot to draw them faces, and a tree climbs out of sight into sky that has not been decided. Along the margins walk tall figures in red lacquer, and at the sound of your step they turn, all together. Far ahead, past the ash and the drifting pages, ink is still wet on something. You hear the faint scratch of a brush. It pauses.

---

## 2. Together paintings: `together/<companion>.webp` (4:5, 1200 × 1500 px)

A full-screen painting of **the companion and the Sovereign walking a road together**, shown at their 100, 300 and
1,000 li scenes. A story CG, not a pose: the two of them in the middle of the journey, the companion doing something
true to them (the scenes below say what), the road and the land around them, light and weather. The Sovereign
(`references/hero.webp`) may be seen from behind or half turned; the companion leads. Warm and intimate, not posed for the
viewer. Keep faces in the upper-middle part (the text sits on the lower fifth).



---

## 3. Keepsakes: `roadgifts/<companion>.webp` (1024 × 1024, transparent)

The gift a companion gives at 1,000 li together. An **object icon**, cut out on transparency, like the game's item
icons: one object, centred, lit softly from the upper left, readable when drawn at 64 px. No hands, no background.

| File | Companion | The keepsake |
|---|---|---|


---

## 4. Waypoints: `roads/<region>_<1|2>.webp` (16:9, 1600 × 900 px)

The landmarks a third and two thirds of the way along each road. A landscape painting of the place as the text
describes it, seen by a traveller on the road (no companion needed; a tiny far figure is fine). Each its own angle and
light. Reference: the region painting the road leads to.



---

## 5. Steles: `steles/<region>_<0|1>.webp` (16:9, 1600 × 900 px)

An old carved stone by the road, and its setting: the stone is the subject, near the centre, with the land behind it.
Each stone should look like its story (a teacher's marker, a grave, a boundary post, a lover's vow…). The game shows the
inscription's words beside it, so carve **illegible** characters only.



---

## What to deliver
```
walk-batch-N.zip
  walk/<region>_<sky|far|mid|near|fore>.webp
  together/<companion>.webp
  roadgifts/<companion>.webp
  roads/<region>_<1|2>.webp
  steles/<region>_<0|1>.webp
```
File names exactly as above. Any number per batch; the region strips first, please.

## Thank you
If a region's strip makes the player feel they have truly left the mountain and arrived somewhere else, it's right.
