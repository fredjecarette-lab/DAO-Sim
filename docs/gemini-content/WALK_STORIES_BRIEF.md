# Gemini brief: the companions' walk stories (6 paintings)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by `scripts/walk-stories-brief.ts`. Paintings that already exist are not listed.

## What they are for
On the Spirit Walk the Sovereign walks a mountain ridge (and the roads beyond it) with one companion at their side.
Every companion has eight stories of their own, told on the road as they grow closer: a memory, a confession, a small
thing that happens on the way. Each needs one painting, shown above the story's text and kept in the companion's
book.

## Make each one a scene, not a pose
Each painting is **a story CG of that moment**: the companion **doing** what the text says (kneeling at the stream,
tuning the pipa, holding up the dented shield, laughing at the goose), with their own expression and body language,
in the place the text describes (a ridge, a ford, a rest stone, a ledge at dusk, the snow, the rain…). Real
composition, depth, light and weather. **Not** a standing figure on a landscape, not a portrait, not a character
sheet. If the story is a memory, paint the companion **now, on the road, remembering** (an object from the memory
in hand or in the scene), not the past itself, unless the text clearly describes a vision.

Every painting should feel different: its own angle, distance, time of day and palette. Eight per companion, so vary
them: close and far, dawn and night, rain and sun.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the references. Confident ink, soft washes,
  a touch of gold.
- The **companion must look exactly like their references** (face, hair, colours). Outfit: their usual clothes from
  `references/<companion>/figure.webp`, unless the story names an outfit (then `references/<companion>/look_<outfit>.webp`
  when it exists, else that kind of clothes in their colours).
- The Sovereign (the player, `references/hero.webp`) may appear when the text has them act (a hand held out, a
  shoulder to lean on), seen from behind or at the edge of the frame; the companion leads.
- Tasteful and warm. **No text of any kind:** no captions, subtitles, speech bubbles, quoted lines or inset boxes (the
  game shows the story's words). No frame, no white border, no seals or signatures.

## The canvas
**1600 × 900 px** (16:9), landscape. Keep faces and the key object in the middle 80% (narrow phones crop the sides).

## The stories
### Bai Ruoxi (`ruoxi`, she)

#### `walkstories/ruoxi_ninety_one_steps.webp` · Ninety-One Steps
- **Told:** from the start
- **The story:** An old stone stair climbs the ridge, worn hollow in the middle. Bai Ruoxi takes it at a run, counting under her breath, and waits for you at the top. “Ninety-one.” She is not out of breath. “The Bai clan stair had three hundred and four. Grandmother made me run it every dawn with a bucket of snow on my head. Spill, start again.” She looks down the stair. “I spilled for two years. Then never. Again?”

### Gu Qingcheng (`qingcheng`, she)

#### `walkstories/qingcheng_pricing_view.webp` · Pricing the View
- **Told:** from the start
- **The story:** At the lookout the whole valley lies open: terraces, rivers and a dozen mortal villages. Gu Qingcheng studies it the way other women study jewellery. “A habit, Sect Master. At fourteen I had to know the price of every gift that came to the Empress's door. Silk by touch, jade by sound, men by their shoes.” She tilts her head. “This view? Priceless. Which only means no one has been foolish enough to sell it yet.”

### Su Tang (`sutang`, she)

#### `walkstories/sutang_thirty_three_coppers.webp` · Thirty-Three Coppers
- **Told:** Affection 35
- **The story:** Rain drives you both under an overhang, and Su Tang wrings out her sleeves in silence, which is rare. At fourteen, she says, she ran away with thirty-three coppers. She got as far as the river ferry, where the ferryman asked her name for his book. “I said ‘Tang’. He waited for the rest. There wasn't any.” She walked back in the dark. Lin Yue was on the tea-house step with a lantern. “She didn't ask. She just said the kettle was on.”

### Hua Qian (`huaqian`, she)

#### `walkstories/huaqian_sign_for_safe.webp` · The Sign for Safe
- **Told:** Affection 90
- **The story:** Night on the ridge, no moon, and Hua Qian walks with her hand in yours, which she has never done in the open. At a ledge she stops. The guild children had a sign, she says: two fingers, then a closed fist, pressed into a palm. Safe. Room's clear. “Used it a thousand times. Lied every time.” She turns your hand over and presses it in, slow. Two fingers. A fist. “Safe.” A breath. “First time I meant it.”

### Mei Ying (`meiying`, she)

#### `walkstories/meiying_persimmons.webp` · Unripe Persimmons
- **Told:** Affection 15
- **The story:** An abandoned farm on the ridge still keeps its persimmon tree, heavy with fruit still hard and pale. Mei Ying has one in her hand before you can warn her, and bites. Her whole face folds. “Every autumn, darling,” she says thickly. “Nine hundred autumns. I know they want frost first. I cannot wait.” She takes a second, defiant bite. “My mother said impatience would be the death of me. So far it has only ever been the death of my mouth.”

### Mo Qing (`moqing`, he)

#### `walkstories/moqing_kitchen_string.webp` · A String to the Kitchen
- **Told:** Affection 45 · **Outfit:** winter (references/moqing/look_winter.webp)
- **The story:** Snow on the ridge path; Mo Qing walks with a hand on your sleeve. “The first month after I tied on the silk, I walked into every wall of the Starfall Court.” He smiles. “A kitchen girl tied a string from my door to the scullery, so I could find breakfast. I followed it for a year. I never asked her name; a Chief Astrologer did not speak to scullery girls.” His fingers tighten. “She is long dead. Every New Year I leave a cup of tea at a kitchen door, for her.”

## What to deliver
```
walk-stories-batch-N.zip
  walkstories/<story id>.webp      (the file names above, exactly)
```
Any number per batch; one companion at a time is perfect.

## Thank you
If a painting lets the player see the story before reading a word of it, it's right.
