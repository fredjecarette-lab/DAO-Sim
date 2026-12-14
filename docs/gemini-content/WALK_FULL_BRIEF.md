# Gemini brief: everything for the Spirit Walk (8 pictures)

Hello Gemini! This is one brief for every picture the game's Spirit Walk still needs. **No reference files this time:
you already hold them** from earlier batches (each companion's portrait, figure and outfits; the hero Mo Xuanye; the
fourteen region paintings; the walk strip layers and the near-path guide). Each companion is named with their id,
e.g. Lin Yue (`linyue`), exactly as in those references. Please send your work back as zips with the folder layout
under “What to deliver”, any number per batch.

> Generated from the game data by `scripts/walk-full-brief.ts`. Pictures that already exist are not listed.

| Part | What | Count | Canvas |
|---|---|---|---|
| 1 | Region strips: the walk scene repainted per region | 8 | the walk layer sizes |
| 2 | Together: the companion and Mo Xuanye on the road | 0 | 4:5, 1200 × 1500 |
| 3 | Walk stories: one scene per story | 0 | 16:9, 1600 × 900 |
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

## 1. Region strips: `walk/<region>_<layer>.webp` (8)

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

### The Misty Thickets (`misty_thickets`)
- **Files:** `walk/misty_thickets_near.webp`, `walk/misty_thickets_fore.webp`
- **The land:** Past the bamboo sea the land falls into a valley of thorn, cedar and endless fog: the old road to Azure Mist Spirit Valley. The jade stags shed their antlers here each autumn, and everything in the thickets gnaws them for the Qi locked inside. Bandits, sprites and disgraced swordsmen hunt the same trails, and the fog hides them all.
- **Arriving there:** On the valley floor the fog does not lift; it simply grows rooms. Cedars stand in it like the pillars of a hall without walls, their crowns lost in grey, and every bough drips. Violet bellflowers nod in the shade. Shed jade antlers lie in long lines on the moss, every one of them pointing the same way, and dew sprites giggle as they drag the smaller ones off. Somewhere ahead, something large moves between the trees with the slow grace of a crowned thing; antler knocks against cedar, and the whole thicket goes quiet to listen. A kite cries above the fog. Then a twig snaps close behind you, and when you turn there is only a green scarf caught on a thorn, still swaying.

### Ironback Ravine (`ironback_ravine`)
- **Files:** `walk/ironback_ravine_near.webp`
- **The land:** A wound in the hills where cold-iron veins break the surface and everything that lives there grows armour to match. Ironback boars plough the gravel, rock lizards bask on rust-red stone, and rogue disciples temper their bodies by fighting whatever the ravine produces. Every hunter leaves with hide-plates in the pack and bruises to the bone.
- **Arriving there:** The ravine opens beneath you like a sword-cut: walls too straight for water to have made, red with rust and black with cold-iron seams that glitter where the light strikes. Gravel crunches like broken pottery. Skinks bask in rows on the warm ledges and do not move as you pass; one of them is a stone, and one of the stones is a skink. Pale lichen sways in the updraught. On the ravine floor a rogue disciple is beating his own forearms with an iron rod, grunting with every blow, and he does not stop to look at you. Then the gravel at your feet begins to tremble, and the swifts overhead fall suddenly, completely silent.

### Crimson Wyrm Trench (`wyrm_trench`)
- **Files:** `walk/wyrm_trench_near.webp`
- **The land:** South of the Ashen Blade Wastes the earth splits open into a fissure so deep its floor glows like a furnace door. War-Queen Feng Ling's legions cut wyrm scale from the upper ledges and sell the hearts to the forges; nothing that climbs lower comes back unburned. At the bottom, something enormous breathes, slow as a bellows.
- **Arriving there:** The road ends at a lip of black glass, and below it the earth simply opens. Ledges step down the trench walls in red terraces, hung with legion rope-ladders and the bright tents of the scale-cutters, while dragonblood trees on the rim weep resin like slow wounds. Lower down the walls turn orange, then yellow, then a white no eye can hold, and the heat rises in waves that make the far side swim. Drakes ride the updraft in long, lazy spirals. At the bottom something breathes, slow as a bellows, and every breath lifts the hair on your arms. The cutters work in the pauses between. When the breathing stops for longer than it should, everyone on the ledges stops too, and waits.

### Thunder Roc Peaks (`roc_peaks`)
- **Files:** `walk/roc_peaks_near.webp`
- **The land:** A crown of black crags rises out of the Nine Provinces toward the Upper Realm, and every summit is a lightning rod. Thunder rocs nest on the peaks, storm-pilgrims climb the passes to be struck on purpose, and the Tribunal's sky-riders patrol the last ascent to the Citadel. The weather here is a gatekeeper, and it has opinions.
- **Arriving there:** The stair tops out on a high saddle between two peaks, and the whole range opens before you: black summits shouldering into a sky the colour of a bruise, each crowned with a nest the size of a temple roof. Thunder rocs wheel overhead, their feathers crackling blue. Ibex stand on ledges no boot could hold, all facing the highest peak, where the Tribunal's sky-riders patrol the last climb toward the floating Citadel. Every ash tree on the saddle bears a lightning scar, like tally marks on a gaol wall. The air tastes of copper and your hair begins to lift. Somewhere below, a pilgrim laughs as the storm finds him. The weather here, the drivers say, has opinions, and it has just noticed you.

### The Sea of Clouds (`cloud_sea`)
- **Files:** `walk/cloud_sea_near.webp`
- **The land:** Beneath the floating Citadel of the Upper Realm an ocean of cloud rolls from horizon to horizon, deep enough to drown a mountain. Cloud whales sound in its billows, celestial sentinels stand on islands of white jade, and the Heavenly Hounds bay at anyone who climbs the Verdict Stair without leave. Look down and you see the Nine Provinces; look up and you see the Tribunal's foundations, and the chains.
- **Arriving there:** The cloud opens into a sea, rolling white from horizon to horizon, deep enough to drown a mountain. Isles of white jade float on it, each with a sentinel on its shore, and cranes rise from the smaller ones in drifts of shed down. Far off a cloud whale surfaces, its back a range of pearl hills, and sounds a note you feel in your teeth. Look down through a tear in the billows and the Nine Provinces lie below like a painted map. Look up and the Citadel's foundations fill the sky, and from them hang chains of white jade, vast and taut, sunk into something moving beneath the cloud. Then, from the Stair, comes the baying of hounds.

### Ruins of the Starfall Court (`starfall_ruins`)
- **Files:** `walk/starfall_ruins_near.webp`
- **The land:** On the Starfall Court's broken outer rings, terraces of pale crystal float among the wreckage of fallen stars and toppled astrolabes. For ten thousand years astrologers read Heaven's mandate here; now the charts are dark, the outer observatories abandoned, and the things that once served the Script wander the ruins without orders. Some of them are still reading.
- **Arriving there:** The causeway ends among the outer rings of the Starfall Court, terraces of pale crystal drifting in a night that never lifts. Fallen stars lie in the courtyards, still faintly burning, and the craters around them are veined with cold gold. An avenue of willows glows at every catkin. The great observatory stands broken open, its floor glittering with sapphires shaken from the instruments, its charts dark on every wall. Comet hares streak across the terraces, and between the broken rings a ray as wide as a courtyard glides past with another sky on its back. Something in the ruins is still reading the stars. It has stopped, and it is reading you.

### Nine-Heavens Relic Ruins (`relic_ruins`)
- **Files:** `walk/relic_ruins_near.webp`
- **The land:** Where the sky thins toward the Crimson Eclipse, the shattered Nine-Heavens Pagoda drifts on islands of floating rubble, each floor a ruin from a different age. Its bells still toll for immortals dead for ten thousand years, dragon bones lie coiled across its stairs, and since Heaven raised the Echo Legion the rewritten Sons of Destiny walk its halls in ink and ash. Matriarch Chi Yue's exiles call it the attic of history.
- **Arriving there:** The last island bumps against a stair, and the Nine-Heavens Pagoda rises above you in pieces, each floor a ruin from a different age, drifting a little apart from the one beneath and held by chains and stubborn masonry. Dragon bones lie coiled across the steps, their ribs arched like gates. Orange trumpet vines climb beside them, every flower pointing up. Stone lions flank each doorway, and one of them was not facing you a moment ago. Bells toll from every floor, slow and unbroken, and through the open galleries figures of ink and ash walk in step, wearing faces Heaven once wrote to be heroes. The ninth floor is lost in red sky. It is watching the stair.

---

## 2. Together: `together/<companion>.webp` (0)

**4:5, 1200 × 1500.** The companion and Mo Xuanye walking a road together, shown at their 100, 300 and 1,000 li
scenes: a story CG of the journey, the companion doing something true to them (the scenes say what), the land around
them, light and weather. Warm and intimate, not posed for the viewer. Faces in the upper middle (text covers the
lowest fifth).



---

## 3. Walk stories: `walkstories/<story id>.webp` (0)

**16:9, 1600 × 900.** One painting per story, shown above its text. Paint **the moment the story describes**: the
companion doing what it says, in the place it names, with their own expression. A story told as a memory is painted as
the companion **on the road now, remembering** (an object from it in hand or in the scene), unless the text describes a
vision. Outfit: their usual clothes, or the outfit named (from their outfit references). Faces and the key object in
the middle 80% (phones crop the sides). Eight per companion: make each different (close and far, dawn and night, rain
and sun).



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
