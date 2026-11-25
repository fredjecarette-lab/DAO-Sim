# Gemini brief: item icons (dishes, tools, materials, talismans, pills)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”. There are **14 icons**; they can come over several batches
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

## Part C: materials (4)
Raw materials: ores, woods, beast parts, herbs, fish, treasures. Show the thing itself, not a container.

| File | Material | Rarity | Kind | Description |
|---|---|---|---|---|
| `items/resource/spirit_quartz.webp` | Spirit Quartz | Common | Arcane | Clear crystal that holds a charge of Qi. Set into rings, talisman cores, herb sickles and garden beds. |
| `items/resource/runic_sand.webp` | Cinnabar Runic Sand | Common | Arcane | Cinnabar ground fine and blessed for talisman ink. Used in talismans, gear, garden beds and tempering. |
| `items/resource/spirit_ink.webp` | Spirit Ink | Common | Arcane | Black ink pressed from mist-fox glands and bamboo soot; it holds a written seal. Needed for nearly every talisman. |
| `items/resource/refining_essence.webp` | Refining Essence | Common | Arcane | Distilled from salvaged gear. Spent at the Forge to temper any equipment from +1 up to +10. |

## Part D: talismans (6)
Paper talismans (yellow or red paper with vermilion script), seals or small scrolls, as the description says.

| File | Talisman | Rarity | Description |
|---|---|---|---|
| `items/scroll/shieldTalisman.webp` | Jade Bell Shield Talisman | Common | A bell-seal whose chime hardens the air. Battle: blocks the next strike and heals 18% HP. Seclusion: −3% deviation risk. |
| `items/scroll/lightningScroll.webp` | Nine-Lightning Sword Scroll | Common | Nine sword-lightnings folded into one sheet of paper. Battle: strikes for 1.65× your power. |
| `items/scroll/bloodSeal.webp` | Abyssal Blood-Siphon Seal | Common | An abyssal seal that drinks what it wounds. Battle: strikes for 1.25× your power and heals 35% of the damage dealt. |
| `items/scroll/breakTalisman.webp` | Heaven-Stabilising Ward | Common | A ward that pins heaven's pressure in place. Use: +16% on your next breakthrough. Every breakthrough from Golden Core on consumes one. |
| `items/scroll/spiritArrayScroll.webp` | Spirit-Gathering Array Scroll | Common | A pocket array on ironwood rods. Use: 40% of the realm's Qi (max 80 min idle) and +1 Dao Insight. Seclusion: −3% risk, +10% density. |
| `items/scroll/companionManual.webp` | Dao-Heart Cultivation Manual | Spirit | A cultivation manual annotated in your own hand. Give it to a companion: +1 level, +6 Affection and +5 Trust. |

## Part E: pills and elixirs (4)
A pill or elixir as the name says: round pills in a small dish or gourd, an elixir in a small bottle, its
colour from the description. Rarer ones glow.

| File | Pill | Rarity | Description |
|---|---|---|---|
| `items/pill/qiPill.webp` | Spirit Qi Pill | Common | Condensed spirit grass. Gives 45% of the realm's Qi (max 90 min of idle Qi); heals 45% HP in battle. Toxicity 6. |
| `items/pill/breakPill.webp` | Jade Breakthrough Elixir | Common | A jade-green elixir that steadies the dantian. +25% on your next breakthrough, +3 Immortal. Toxicity 10. |
| `items/pill/meridianPill.webp` | Nine-Star Meridian Pill | Common | Nine star-points of medicine that force the channels open. Instantly opens your next 3 acupoints. Toxicity 8. |
| `items/pill/tribulationPill.webp` | Heaven-Defying Pill | Spirit | Brewed to defy heaven's lightning. +50% on your next breakthrough and 20% of the realm's Qi (max 40 min idle). Toxicity 16. |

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
