# Gemini brief: item icons (dishes, tools, materials, talismans, pills)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”. There are **4 icons**; they can come over several batches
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

## Part C: materials (0)
Raw materials: ores, woods, beast parts, herbs, fish, treasures. Show the thing itself, not a container.

_All done._

## Part D: talismans (4)
Paper talismans (yellow or red paper with vermilion script), seals or small scrolls, as the description says.

| File | Talisman | Rarity | Description |
|---|---|---|---|
| `items/scroll/mountainWard.webp` | Mountain-Bell Ward | Spirit | An ironwood bell that rings like a mountain struck. Battle: blocks the next strike, heals 28% HP and the foe hits 8% softer for the rest of the duel. |
| `items/scroll/fiveThunderSeal.webp` | Five-Thunder Heart Seal | Earth | Five thunders sealed in cinnabar on thunder-struck wood. Battle: strikes for about five of your blows. |
| `items/scroll/soulReaverSeal.webp` | Nether Soul-Reaver Seal | Heaven | A seal of nether cypress that drinks a little of the soul. Battle: strikes for about three of your blows and heals half the damage dealt. |
| `items/scroll/heavenSwordEdict.webp` | Heaven-Splitting Sword Edict | Immortal | One sword stroke written on skystone, waiting to fall. Battle: strikes for about six of your blows and the foe hits 10% softer for the rest of the duel. |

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
