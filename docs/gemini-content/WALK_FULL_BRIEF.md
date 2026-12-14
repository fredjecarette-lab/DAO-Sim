# Gemini brief: everything for the Spirit Walk (34 pictures)

Hello Gemini! This is one brief for every picture the game's Spirit Walk still needs. **No reference files this time:
you already hold them** from earlier batches (each companion's portrait, figure and outfits; the hero Mo Xuanye; the
fourteen region paintings; the walk strip layers and the near-path guide). Each companion is named with their id,
e.g. Lin Yue (`linyue`), exactly as in those references. Please send your work back as zips with the folder layout
under “What to deliver”, any number per batch.

> Generated from the game data by `scripts/walk-full-brief.ts`. Pictures that already exist are not listed.

| Part | What | Count | Canvas |
|---|---|---|---|
| 1 | Region strips: the walk scene repainted per region | 28 | the walk layer sizes |
| 2 | Together: the companion and Mo Xuanye on the road | 0 | 4:5, 1200 × 1500 |
| 3 | Walk stories: one scene per story | 6 | 16:9, 1600 × 900 |
| 4 | Intimate moments: her own paintings | 0 | 4:5, 1200 × 1500 |
| 5 | Keepsakes: the gift at 1,000 li | 0 | 1024 × 1024, transparent |
| 6 | Waypoints on the roads | 0 | 16:9, 1600 × 900 |
| 7 | Steles by the roads | 0 | 16:9, 1600 × 900 |

## What the Walk is
Mo Xuanye, the Sovereign, walks a mountain ridge above Cloudpeak and the roads beyond it to the world's fourteen
regions, with one companion at his side. The walk is a side-scrolling ink landscape. On the way they pass waypoints,
find old steles, and talk: every companion has eight stories of their own, and the longer they walk together the
closer they grow.

## Style (all parts)
- Hand-painted Chinese ink-and-watercolour (guofeng), as in the references: confident ink, soft washes, a touch of gold.
- Every companion must look **exactly** like their references (face, hair, colours, figure).
- Mo Xuanye may appear where the scene has him; usually seen from behind, half turned or at the frame's edge, so the
  companion leads.
- **No text of any kind:** no captions, subtitles, speech bubbles, quoted lines from the story, labels or inset boxes
  (the game shows the words). No frames, no white borders, no seals or signatures. Stele characters are carved but
  illegible.
- Story CGs, not poses: every scene shows someone **doing** something, in a real place, with depth, light and weather.
  Vary angle, distance, time of day and palette from picture to picture.

---

## 1. Region strips: `walk/<region>_<layer>.webp` (28)

The walk scene is a strip of five layers that **repeat left to right** (the right edge continues seamlessly into the
left) and slide past at different speeds. Repaint the common strip for each region: **the same shapes, heights and
transparency as the common layers you hold**, filled with that region's land, plants, colours and weather as in its
region painting. **Sky, far and mid matter most**; near and fore are welcome but optional.

| Layer | Size (px), exactly | Background | Holds |
|---|---|---|---|
| `sky` | 2400 × 560 | opaque | the region's sky and weather, farthest haze (does not move) |
| `far` | 1920 × 560 | transparent above and below the shapes | the distant skyline: peaks, mesas, towers, isles |
| `mid` | 1600 × 560 | transparent above | the middle distance: trees, cliffs, water, ruins |
| `near` | 1200 × 560 | transparent above the ground | the ground walked on; **the path follows the red line of the near-path guide** |
| `fore` | 1680 × 560 | transparent except the bottom ~15% | low foreground: grass, reeds, stones, ice, ash |

Keep the upper half of near and fore empty (the walkers and the sky show there). Soft ink, not busy: the game adds mist.

- **The red line of the guide is only a position:** paint the path itself as that region's earth, stone, ice or ash,
  like the common near layer. Never paint the red line, and never copy the guide's sketched trees.
- **The edges:** no dark bars or borders at the left and right ends; the right edge runs straight into the left.
- **Transparent where the table says:** nothing solid below the far shapes, and fore has no pale or dark blocks, only
  low growth along its bottom strip.

### The Bamboo Hollows (`bamboo_hollows`)
- **Files:** `walk/bamboo_hollows_near.webp`, `walk/bamboo_hollows_fore.webp`
- **The land:** Below the burned terraces of Cloudpeak, a sea of bamboo has grown over ten thousand years of silence. Fog pools in its hollows like milk in a bowl, and the mist foxes who rule it shed fangs the way trees shed leaves; everything that dies here has one caught in its fur or its pockets. Every hunter Cloudpeak ever trained took their first blood in these hollows.
- **Arriving there:** The stair ends and the bamboo closes over your head like water. Down here the light turns green and slow, and fog pools in the hollows so thick you could wade it. Stalks older than any living sect creak against each other, and somewhere a wisp whistles through a hollow cane in a rhythm that sounds almost like breathing. Fox tracks cross the mud in threes. Silver pheasants burst from the undergrowth; an ink-pawed bear pauses in its feast of shoots to watch you pass, unimpressed. Between the roots, broken roof tiles glint from the terraces above. Then the fog thickens on three sides at once, and you count three grey foxes waiting in it. Two of them, the hunters say, are not really there.

### The Misty Thickets (`misty_thickets`)
- **Files:** `walk/misty_thickets_near.webp`, `walk/misty_thickets_fore.webp`
- **The land:** Past the bamboo sea the land falls into a valley of thorn, cedar and endless fog: the old road to Azure Mist Spirit Valley. The jade stags shed their antlers here each autumn, and everything in the thickets gnaws them for the Qi locked inside. Bandits, sprites and disgraced swordsmen hunt the same trails, and the fog hides them all.
- **Arriving there:** On the valley floor the fog does not lift; it simply grows rooms. Cedars stand in it like the pillars of a hall without walls, their crowns lost in grey, and every bough drips. Violet bellflowers nod in the shade. Shed jade antlers lie in long lines on the moss, every one of them pointing the same way, and dew sprites giggle as they drag the smaller ones off. Somewhere ahead, something large moves between the trees with the slow grace of a crowned thing; antler knocks against cedar, and the whole thicket goes quiet to listen. A kite cries above the fog. Then a twig snaps close behind you, and when you turn there is only a green scarf caught on a thorn, still swaying.

### Ironback Ravine (`ironback_ravine`)
- **Files:** `walk/ironback_ravine_near.webp`, `walk/ironback_ravine_fore.webp`
- **The land:** A wound in the hills where cold-iron veins break the surface and everything that lives there grows armour to match. Ironback boars plough the gravel, rock lizards bask on rust-red stone, and rogue disciples temper their bodies by fighting whatever the ravine produces. Every hunter leaves with hide-plates in the pack and bruises to the bone.
- **Arriving there:** The ravine opens beneath you like a sword-cut: walls too straight for water to have made, red with rust and black with cold-iron seams that glitter where the light strikes. Gravel crunches like broken pottery. Skinks bask in rows on the warm ledges and do not move as you pass; one of them is a stone, and one of the stones is a skink. Pale lichen sways in the updraught. On the ravine floor a rogue disciple is beating his own forearms with an iron rod, grunting with every blow, and he does not stop to look at you. Then the gravel at your feet begins to tremble, and the swifts overhead fall suddenly, completely silent.

### The Blood-Lotus Marshes (`lotus_marshes`)
- **Files:** `walk/lotus_marshes_near.webp`, `walk/lotus_marshes_fore.webp`
- **The land:** Below the hot springs of Crimson Lotus Gorge the water runs warm, red and shallow, and blood-lotus grows in carpets that smell of honey and rot. Three-eyed crows nest in the reeds and shed their crimson plumes over everything that dies, and the drowned do not always stay drowned. Travellers to the Gorge come here for herbs and pearls, and learn to fear the lanterns at dusk.
- **Arriving there:** The marsh opens wide and red. Blood-lotus grows in carpets to the edge of sight, its petals thick as tongues, and the warm water between the stems runs the colour of weak tea and old wine. Steam drifts in low banks. Toads the size of dogs squat in the hot shallows and vent their throats with a hiss like kettles. Crimson herons stand on one leg, perfectly still; three-eyed crows quarrel in the dead trees, and every third eye among them turns to follow you. Somewhere a mussel shell clicks shut. The sun sinks behind the steam, and one by one, out over the deepest water, small paper lanterns begin to glow.

### The Cold-Iron Caverns (`coldiron_caverns`)
- **Files:** `walk/coldiron_caverns_near.webp`, `walk/coldiron_caverns_fore.webp`
- **The land:** Under the mountains between Cloudpeak and the Jade Metropolis runs a maze of frozen quarries, cut ten thousand years ago and never closed. Cold-iron veins glitter in the dark, ore spirits drift through solid stone, and golems raised by a forgotten order still guard halls nobody visits. Every guardian here was built around a heartstone, and every smuggler in the Metropolis wants one.
- **Arriving there:** The galleries go down in great square steps, cut by tools that left no chisel marks, and the cold rises to meet you like a held breath. Cold-iron veins glitter in the walls. Blue glowcaps light a long gallery as faintly as moonlight in a closed room; far below, water drips into a black lake, each drop answered by an echo a little too late. Lantern-eyed bats hang from the frost in their thousands. A dead miner in a leather apron swings his pick against the stone, steady as a water clock, and does not turn his head. Deep in the dark, something long and pale shifts in the water, and the whole lake sighs.

### The Frostveil Steppe (`frostveil_steppe`)
- **Files:** `walk/frostveil_steppe_near.webp`, `walk/frostveil_steppe_fore.webp`
- **The land:** North of the passes the land opens into a white steppe under the broken sky of the Frostveil Shattered Star Domain, where star-fragments lie half-buried in the snow. Frost wolves run the plains in packs, ice wraiths ride the blizzards, and deserters from the Snow Queen's purges hide in the drifts. The cold here is a living thing, and it is patient.
- **Arriving there:** The plain opens to every horizon at once: white grass bowing under the wind, snow drifting in long smoking ribbons, and here and there a fallen star-fragment half buried in a drift, faintly glowing, warm enough to melt a ring around itself. Yak herds cross the distance in slow black lines. Ptarmigan burst from the snow at your feet and spiral up and away. Under the cracked sky the cold is a presence, patient and attentive, pressing at your meridians to learn what you are made of. Then, far off, a single long howl rises, and from every direction at once, the snow answers it.

### The Ashen Blade Wastes (`ashen_wastes`)
- **Files:** `walk/ashen_wastes_near.webp`, `walk/ashen_wastes_fore.webp`
- **The land:** A grey plain where ash falls instead of snow and every hill is a burial mound. Blades from a hundred wars lie half-buried in the dust, some still whispering, and the war-beasts of dead armies roam where their legions fell. The War-Queen's banners march along its edge, and somewhere in the ash a reborn war-god is waiting to remember himself.
- **Arriving there:** Under one grey sky the plain runs to the end of sight, every hill a burial mound and every mound bristling with half-buried blades. Ash falls without wind. Long black scars of obsidian mark where the sword-fire burned hottest, and the dust between them whispers as you walk: steel under the surface, turning in its sleep. Vultures wheel in slow rings, as if counting, and never land. Along the far horizon the War-Queen’s banners move like a red line drawn across the world. At dusk the mounds begin, very gently, to stir, and every grey figure that climbs out of them turns its face toward the north.

### Crimson Wyrm Trench (`wyrm_trench`)
- **Files:** `walk/wyrm_trench_near.webp`, `walk/wyrm_trench_fore.webp`
- **The land:** South of the Ashen Blade Wastes the earth splits open into a fissure so deep its floor glows like a furnace door. War-Queen Feng Ling's legions cut wyrm scale from the upper ledges and sell the hearts to the forges; nothing that climbs lower comes back unburned. At the bottom, something enormous breathes, slow as a bellows.
- **Arriving there:** The road ends at a lip of black glass, and below it the earth simply opens. Ledges step down the trench walls in red terraces, hung with legion rope-ladders and the bright tents of the scale-cutters, while dragonblood trees on the rim weep resin like slow wounds. Lower down the walls turn orange, then yellow, then a white no eye can hold, and the heat rises in waves that make the far side swim. Drakes ride the updraft in long, lazy spirals. At the bottom something breathes, slow as a bellows, and every breath lifts the hair on your arms. The cutters work in the pauses between. When the breathing stops for longer than it should, everyone on the ledges stops too, and waits.

### The Abyss Underways (`abyss_underways`)
- **Files:** `walk/abyss_underways_near.webp`, `walk/abyss_underways_fore.webp`
- **The land:** Below the Velvet Abyss Citadel a second city hangs upside down in the dark, a maze of galleries strung with night-black silk. Fox-fire burns where no fox walks, the ghost lanterns of the Dark Market drift down from above, and Cardinal Yin's broken blood altars still drip into the lower halls. Empress Ye Mo calls it the cellar; her executioners call it the drain.
- **Arriving there:** Then the river opens, and above you hangs a second city upside down: galleries and balconies strung from the underside of the Abyss on ropes of night-black silk, lit by fox-fire burning where no fox walks. Ghost lanterns drift down from the Dark Market overhead like slow snow. Webs span whole halls, beaded with dew that trembles at every word spoken above, and somewhere a broken altar drips, patient as a water clock. Shadow panthers cross the silk bridges without a sound. Threads brush your sleeves and the back of your neck, light as a tailor's measuring cord. Somewhere in the dark, something is taking your size.

### Thunder Roc Peaks (`roc_peaks`)
- **Files:** `walk/roc_peaks_near.webp`, `walk/roc_peaks_fore.webp`
- **The land:** A crown of black crags rises out of the Nine Provinces toward the Upper Realm, and every summit is a lightning rod. Thunder rocs nest on the peaks, storm-pilgrims climb the passes to be struck on purpose, and the Tribunal's sky-riders patrol the last ascent to the Citadel. The weather here is a gatekeeper, and it has opinions.
- **Arriving there:** The stair tops out on a high saddle between two peaks, and the whole range opens before you: black summits shouldering into a sky the colour of a bruise, each crowned with a nest the size of a temple roof. Thunder rocs wheel overhead, their feathers crackling blue. Ibex stand on ledges no boot could hold, all facing the highest peak, where the Tribunal's sky-riders patrol the last climb toward the floating Citadel. Every ash tree on the saddle bears a lightning scar, like tally marks on a gaol wall. The air tastes of copper and your hair begins to lift. Somewhere below, a pilgrim laughs as the storm finds him. The weather here, the drivers say, has opinions, and it has just noticed you.

### The Sea of Clouds (`cloud_sea`)
- **Files:** `walk/cloud_sea_near.webp`, `walk/cloud_sea_fore.webp`
- **The land:** Beneath the floating Citadel of the Upper Realm an ocean of cloud rolls from horizon to horizon, deep enough to drown a mountain. Cloud whales sound in its billows, celestial sentinels stand on islands of white jade, and the Heavenly Hounds bay at anyone who climbs the Verdict Stair without leave. Look down and you see the Nine Provinces; look up and you see the Tribunal's foundations, and the chains.
- **Arriving there:** The cloud opens into a sea, rolling white from horizon to horizon, deep enough to drown a mountain. Isles of white jade float on it, each with a sentinel on its shore, and cranes rise from the smaller ones in drifts of shed down. Far off a cloud whale surfaces, its back a range of pearl hills, and sounds a note you feel in your teeth. Look down through a tear in the billows and the Nine Provinces lie below like a painted map. Look up and the Citadel's foundations fill the sky, and from them hang chains of white jade, vast and taut, sunk into something moving beneath the cloud. Then, from the Stair, comes the baying of hounds.

### Ruins of the Starfall Court (`starfall_ruins`)
- **Files:** `walk/starfall_ruins_near.webp`, `walk/starfall_ruins_fore.webp`
- **The land:** On the Starfall Court's broken outer rings, terraces of pale crystal float among the wreckage of fallen stars and toppled astrolabes. For ten thousand years astrologers read Heaven's mandate here; now the charts are dark, the outer observatories abandoned, and the things that once served the Script wander the ruins without orders. Some of them are still reading.
- **Arriving there:** The causeway ends among the outer rings of the Starfall Court, terraces of pale crystal drifting in a night that never lifts. Fallen stars lie in the courtyards, still faintly burning, and the craters around them are veined with cold gold. An avenue of willows glows at every catkin. The great observatory stands broken open, its floor glittering with sapphires shaken from the instruments, its charts dark on every wall. Comet hares streak across the terraces, and between the broken rings a ray as wide as a courtyard glides past with another sky on its back. Something in the ruins is still reading the stars. It has stopped, and it is reading you.

### Nine-Heavens Relic Ruins (`relic_ruins`)
- **Files:** `walk/relic_ruins_near.webp`, `walk/relic_ruins_fore.webp`
- **The land:** Where the sky thins toward the Crimson Eclipse, the shattered Nine-Heavens Pagoda drifts on islands of floating rubble, each floor a ruin from a different age. Its bells still toll for immortals dead for ten thousand years, dragon bones lie coiled across its stairs, and since Heaven raised the Echo Legion the rewritten Sons of Destiny walk its halls in ink and ash. Matriarch Chi Yue's exiles call it the attic of history.
- **Arriving there:** The last island bumps against a stair, and the Nine-Heavens Pagoda rises above you in pieces, each floor a ruin from a different age, drifting a little apart from the one beneath and held by chains and stubborn masonry. Dragon bones lie coiled across the steps, their ribs arched like gates. Orange trumpet vines climb beside them, every flower pointing up. Stone lions flank each doorway, and one of them was not facing you a moment ago. Bells toll from every floor, slow and unbroken, and through the open galleries figures of ink and ash walk in step, wearing faces Heaven once wrote to be heroes. The ninth floor is lost in red sky. It is watching the stair.

### The Unwritten Edge (`unwritten_edge`)
- **Files:** `walk/unwritten_edge_near.webp`, `walk/unwritten_edge_fore.webp`
- **The land:** Past the Crimson Eclipse, where Matriarch Chi Yue's wound in the sky opens onto nothing, the world simply stops being written. Ash of burned pages drifts over half-finished mountains, Correction wardens patrol the margins in red lacquer, and the Echoes of every Son of Destiny march toward the one desk at the end of everything. Somewhere ahead the Scribe is still writing, and the ink is still wet.
- **Arriving there:** Then the world simply stops being written. Mountains stand half finished, crisp at the summit and blurring into blank page below. A field of flowers waits with no colour yet, and beside it a bed of raw jade lies white and complete, as if someone took the trouble to finish one place. Faceless beasts wander where the Script forgot to draw them faces, and a tree climbs out of sight into sky that has not been decided. Along the margins walk tall figures in red lacquer, and at the sound of your step they turn, all together. Far ahead, past the ash and the drifting pages, ink is still wet on something. You hear the faint scratch of a brush. It pauses.

---

## 2. Together: `together/<companion>.webp` (0)

**4:5, 1200 × 1500.** The companion and Mo Xuanye walking a road together, shown at their 100, 300 and 1,000 li
scenes: a story CG of the journey, the companion doing something true to them (the scenes say what), the land around
them, light and weather. Warm and intimate, not posed for the viewer. Faces in the upper middle (text covers the
lowest fifth).



---

## 3. Walk stories: `walkstories/<story id>.webp` (6)

**16:9, 1600 × 900.** One painting per story, shown above its text. Paint **the moment the story describes**: the
companion doing what it says, in the place it names, with their own expression. A story told as a memory is painted as
the companion **on the road now, remembering** (an object from it in hand or in the scene), unless the text describes a
vision. Outfit: their usual clothes, or the outfit named (from their outfit references). Faces and the key object in
the middle 80% (phones crop the sides). Eight per companion: make each different (close and far, dawn and night, rain
and sun).

### Bai Ruoxi (`ruoxi`, she)
- **`walkstories/ruoxi_ninety_one_steps.webp` · Ninety-One Steps**: An old stone stair climbs the ridge, worn hollow in the middle. Bai Ruoxi takes it at a run, counting under her breath, and waits for you at the top. “Ninety-one.” She is not out of breath. “The Bai clan stair had three hundred and four. Grandmother made me run it every dawn with a bucket of snow on my head. Spill, start again.” She looks down the stair. “I spilled for two years. Then never. Again?”

### Gu Qingcheng (`qingcheng`, she)
- **`walkstories/qingcheng_pricing_view.webp` · Pricing the View**: At the lookout the whole valley lies open: terraces, rivers and a dozen mortal villages. Gu Qingcheng studies it the way other women study jewellery. “A habit, Sect Master. At fourteen I had to know the price of every gift that came to the Empress's door. Silk by touch, jade by sound, men by their shoes.” She tilts her head. “This view? Priceless. Which only means no one has been foolish enough to sell it yet.”

### Su Tang (`sutang`, she)
- **`walkstories/sutang_thirty_three_coppers.webp` · Thirty-Three Coppers**: Rain drives you both under an overhang, and Su Tang wrings out her sleeves in silence, which is rare. At fourteen, she says, she ran away with thirty-three coppers. She got as far as the river ferry, where the ferryman asked her name for his book. “I said ‘Tang’. He waited for the rest. There wasn't any.” She walked back in the dark. Lin Yue was on the tea-house step with a lantern. “She didn't ask. She just said the kettle was on.”

### Hua Qian (`huaqian`, she)
- **`walkstories/huaqian_sign_for_safe.webp` · The Sign for Safe**: Night on the ridge, no moon, and Hua Qian walks with her hand in yours, which she has never done in the open. At a ledge she stops. The guild children had a sign, she says: two fingers, then a closed fist, pressed into a palm. Safe. Room's clear. “Used it a thousand times. Lied every time.” She turns your hand over and presses it in, slow. Two fingers. A fist. “Safe.” A breath. “First time I meant it.”

### Mei Ying (`meiying`, she)
- **`walkstories/meiying_persimmons.webp` · Unripe Persimmons**: An abandoned farm on the ridge still keeps its persimmon tree, heavy with fruit still hard and pale. Mei Ying has one in her hand before you can warn her, and bites. Her whole face folds. “Every autumn, darling,” she says thickly. “Nine hundred autumns. I know they want frost first. I cannot wait.” She takes a second, defiant bite. “My mother said impatience would be the death of me. So far it has only ever been the death of my mouth.”

### Mo Qing (`moqing`, he)
- **`walkstories/moqing_kitchen_string.webp` · A String to the Kitchen** (outfit: winter): Snow on the ridge path; Mo Qing walks with a hand on your sleeve. “The first month after I tied on the silk, I walked into every wall of the Starfall Court.” He smiles. “A kitchen girl tied a string from my door to the scullery, so I could find breakfast. I followed it for a year. I never asked her name; a Chief Astrologer did not speak to scullery girls.” His fingers tighten. “She is long dead. Every New Year I leave a cup of tea at a kitchen door, for her.”

---

## 4. Intimate moments: `walkintimate/<companion>_<moment>.webp` (0)

**4:5, 1200 × 1500.** Private moments between a woman and Mo Xuanye on the road, after their first night together. Every
woman here is an adult (19 and older in the story; long-lived cultivators look 20s to late 30s): paint them as grown
women.

**Please read this carefully: in the last batch most intimate pictures came back covered up** (thick robes,
blankets, steam or water hiding everything, arms crossed over the chest). That is not what we want. This time:
- **Show the lingerie clearly**: it is the point of the picture. Each painting names the set she wears; paint that set,
  visible and detailed (lace, silk, embroidery, sheer fabric).
- **Diverse lingerie**: every woman wears five different sets across her five paintings, and different women wear
  different sets. Never default to the same white robe.
- **Show skin**: bare shoulders, back, arms, legs and thighs, midriff, décolletage and cleavage. Robes slip off or hang
  open; water reaches the waist, not the chin; steam softens, it does not hide.
- Sensual, confident and inviting (or shy and inviting, as suits her), with her own expression and personality.
- **Not explicit**: no visible nipples or genitals, no sex acts. Lingerie, sheer fabric and bare skin, yes.
- Mo Xuanye may appear as in the scene (a hand, a shoulder, seen from behind); she leads.

The five moments (the same for every woman):

| Moment | Scene |
|---|---|
| `moonspring` · Moonlit Spring | sitting at the edge of a steaming spring under the full moon, feet in the water, a thin bathing robe slipped off one shoulder, inviting him to cultivate with her |
| `waterfall` · Behind the Falls | in a warm pool hidden behind a thin waterfall, hair loose and wet, bare shoulders beaded with spray, turning to him as he ducks through the falls |
| `storm` · Storm Shelter | in a hunter's lodge in a storm, wringing the rain from her hair by the fire, rain-soaked, a red-curtained bed behind her, a frank look at him |
| `ribbon` · Red Ribbons | among cushions in a candlelit ridge pavilion hung with red silk ribbons, in red lingerie of her own, the last ribbon looped loosely around her wrist for him to untie |
| `borrowedrobe` · The Borrowed Robe | by a campfire wrapped in his black-and-gold robe, far too big for her, knees drawn up, the robe slipping open over her lingerie, sipping tea with an innocent look |

What each woman wears:

| File | Woman | Lingerie |
|---|---|---|


Colours: where a set names no colour, use her own colours from her references.

---

## 5. Keepsakes: `roadgifts/<companion>.webp` (0)

**1024 × 1024, transparent.** The gift a companion gives at 1,000 li together: one object, centred, cut out, softly lit
from the upper left, readable at 64 px. No hands, no background.

| File | From | The keepsake |
|---|---|---|


---

## 6. Waypoints: `roads/<region>_<1|2>.webp` (0)

**16:9, 1600 × 900.** The landmarks a third and two thirds of the way along each road, painted as the text describes
them and seen by a traveller on the road (a tiny far figure at most). In the style and light of the region painting
the road leads to.



---

## 7. Steles: `steles/<region>_<0|1>.webp` (0)

**16:9, 1600 × 900.** An old carved stone by the road and its setting; the stone near the centre, the land behind it.
Each stone looks like its story (a teacher's marker, a grave, a boundary post, a lover's vow). The game prints the
words beside it: carve **illegible** characters only.



---

## What to deliver
```
walk-batch-N.zip
  walk/<region>_<sky|far|mid|near|fore>.webp
  together/<companion>.webp
  walkstories/<story id>.webp
  walkintimate/<companion>_<moment>.webp
  roadgifts/<companion>.webp
  roads/<region>_<1|2>.webp
  steles/<region>_<0|1>.webp
```
File names exactly as above.

## Thank you
If the player feels they have truly travelled, and truly grown close to the one beside them, it's right.
