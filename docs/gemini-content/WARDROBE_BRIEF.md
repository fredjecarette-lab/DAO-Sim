# Gemini brief: the Sovereign's Wardrobe (outfits & stances)

Hello Gemini! This is a standalone brief. You don't need the game's code. Everything you need is in
this zip. Please send your work back as a zip with the same folder layout (see "What to deliver").

## The game in one paragraph
*Sovereign of the Fated Dao* is a cosy-but-scheming xianxia idle game. The player is **Mo Xuanye**, a
legendary sect founder reborn in a weak mortal body among the ruins of Cloudpeak Sect. He rebuilds the
sect, cultivates through the realms, gathers companions, and decides what to do with the "Heavenly Script"
that casts him as the villain: the **Immortal** path (protect people), the **Heavenly Demon** path (devour
Heaven's chosen) or the **Fated Villain** path (wear the saint's mask and out-script the Script).

## The goal
A **Wardrobe**: a cosy long-term collection to work towards. **20 outfits × 5 stances = 100 portraits**,
unlocked through ordinary play, so there is always a next look to earn. Outfits are mostly cosmetic
(tiny bonuses at most), so the fun is in collecting and in how he looks in each life he lives.

We already have **5 outfits × 3 stances** (15 portraits, in `references/`). You'll add:
- **2 new stances** for all 20 outfits (`tea` and `ease`, described below);
- **15 new outfits**, each in all 5 stances.

That's **85 new portraits** in total. They can come over several batches; please deliver whole outfits
(all 5 stances of an outfit in the same batch) so each one can go into the game complete.

## Mo Xuanye: the face never changes (canon)
Look at `references/` before anything else. In every portrait he is the same man:
- An adult man, late twenties in looks, slim and tall, elegant rather than bulky.
- **Long straight black hair**, past the shoulders, worn **half-up in a small topknot** held by a hairpin
  (the pin's material may match the outfit: jade, silver, gold, bone, wood).
- **Warm amber-brown eyes**, a calm face and a faint, knowing half-smile (he knows how the story goes).
- No beard, no scars, no elf ears, no glowing eyes unless the stance is casting.

Outfits change his clothes, hairpin and accessories. Never his face, hair colour, eye colour or build.

## Style (match the references exactly)
Hand-painted 2D Chinese xianxia guofeng illustration: fine dark ink linework, soft translucent
watercolour washes, gold filigree embroidery where it suits the outfit. **Not** 3D, not anime cel-shading,
not photo-real. Background: a soft ink-wash landscape or interior that suits the outfit (misty peaks for the
jade robes, starry violet dusk for the obsidian cloak), kept quiet so he reads clearly. Full body or
three-quarter body, centred, with room above his head.
- **Format:** portrait **3:4**, at least **896 × 1200 px** (larger is welcome; we keep full quality).
- PNG or WebP. **No text, no seals/stamps, no frames, no borders, no watermark.**

## The 5 stances (`<stance>` in the file name)
| id | Name | Pose |
|---|---|---|
| `sovereign` | Sovereign | *(exists)* Standing tall and composed, facing the viewer, hands at rest or holding a fan or sleeve. |
| `blade` | Drawn Blade | *(exists)* Sword drawn, mid-turn or ready stance, sleeves in motion. |
| `ascend` | Ascension | *(exists)* Rising on qi, one hand raised with a gathering of power (colour suits the outfit). |
| `tea` | **Tea & Stillness** | **New.** Seated cross-legged at a low table or on a cushion, pouring tea or holding a cup, eyes lowered, steam rising; peaceful, at home. |
| `ease` | **At Ease** | **New.** Off duty: leaning against a pillar, a railing or a tree, arms loosely folded or a wine gourd in hand, relaxed smile, outer robe a little loose. |

## Part A: two new stances for the 5 outfits we have (10 portraits)
Keep each outfit exactly as it looks in `references/` (same colours, layers, embroidery, hairpin).

| Outfit id | Outfit | References |
|---|---|---|
| `jade` | Cloudpeak Jade Vestments (starter disciple robes: white and jade green, cloud embroidery, jade pendant) | `references/hero_jade_*.webp` |
| `marshal` | Crimson War-Marshal Scale (crimson battle mantle with scale armour) | `references/hero_marshal_*.webp` |
| `snow` | Snow-Jade Immortal Robes (orthodox saint: snow white and teal) | `references/hero_snow_*.webp` |
| `obsidian` | Fated Sovereign Obsidian Cloak (black and crimson, fur collar, gold embroidery, violet qi) | `references/hero_obsidian_*.webp` |
| `monarch` | Nine-Heavens Imperial Silk (supreme sect ruler regalia) | `references/hero_monarch_*.webp` |

Files: `hero_jade_tea.png`, `hero_jade_ease.png`, `hero_marshal_tea.png` … (10 files).

## Part B: 15 new outfits (75 portraits)
Each slot has an id (use it in the file name), a theme, and the way the player earns it in the game.
The unlocks are fixed (they match systems the game already has); **the look, the name and the
little story are yours to design.** Make them varied: plenty of cosy and everyday clothes, not only
grand battle regalia. Colour accents should differ from one another so the Wardrobe grid looks rich.

| # | id | Theme | How it's earned |
|---|---|---|---|
| 1 | `farmer` | Valley farmer: straw hat, indigo cotton, sleeves tied back | Farming skill level 40 |
| 2 | `angler` | Mist-lake angler: layered grey-blue, rain cape, bamboo hat | Spirit Fishing skill level 40 |
| 3 | `alchemist` | Cinnabar alchemist: practical robe with apron, cinnabar stains, gourd of pills | Alchemy skill level 60 |
| 4 | `forgemaster` | Forgemaster: leather and dark cotton, soot, one sleeve bound | Forging skill level 60 |
| 5 | `pathfinder` | Secret-realm pathfinder: travelling cloak, map case, rope, lantern | 10 Secret-Realm Expeditions completed |
| 6 | `warden` | Sect warden on patrol: a neat long coat in sect colours, warden's token | 25 Sect Bounties completed |
| 7 | `host` | Host of the Pavilion: festive evening robes for hosting, peach and gold | Host 10 Pavilion gatherings |
| 8 | `homesilk` | Evening silk at home: soft loose house robes, hair half-down, barefoot-cosy | 5 companions in your Inner Circle |
| 9 | `vow` | Crimson vow: wedding robes, red and gold, phoenix motifs | Reach the fifth Bond Ladder rung (her Vow) with any heroine |
| 10 | `brother` | Sworn brother's travelling cloak: sturdy, brown and iron grey, shared wine gourd | Reach the fifth Bond Ladder rung with any sworn brother |
| 11 | `goldencore` | Golden Core radiance: pale gold and ivory, a sunlike inner glow | Reach the Golden Core realm |
| 12 | `nascent` | Starlit Nascent Soul: deep night blue scattered with stars | Reach the Nascent Soul realm |
| 13 | `tribulation` | Tribulation-scarred: storm grey robes singed by lightning, unbowed | Reach the Void Tribulation realm |
| 14 | `saintmask` | The saint's mask (Fated Villain): spotless white saint's robes, with a hint of shadow inside the sleeves | Walk far on the Fated Villain path |
| 15 | `reborn` | Robes of the reborn: ash and undyed hemp, simple, a faint memory-glow | Complete your first Samsara (rebirth) |

Files: `hero_<id>_<stance>.png` for all 5 stances, e.g. `hero_farmer_sovereign.png`,
`hero_farmer_blade.png`, `hero_farmer_ascend.png`, `hero_farmer_tea.png`, `hero_farmer_ease.png`.
A farmer can still draw a blade and rise on qi: keep the outfit, adapt the stance (e.g. the farmer's
`blade` with a sword drawn from a bundle of rice stalks, the `vow` outfit's `ascend` with phoenix fire).

## Words to write (one `ANSWERS.md`)
For each of the 15 new outfits:
- **Name** (3–5 words, e.g. "Mist-Lake Angler's Rain Cape") and **subtitle** (2–4 words, e.g. "Off-Duty Fishing Garb").
- **Accent colour** as a hex code (for the card's trim).
- **One line of flavour** (max 25 words), the little story of the outfit; it can mention who gave it to
  him or where it came from.
- **One line he thinks** the first time he wears it (max 15 words, his wry voice).

And for the two new stances: a **name** and a **one-line description** for each (if you want to rename
`tea` / `ease`, keep the ids in the file names).

House style for all text: British spelling (colour, armour, honour), curly quotes (“ ” ‘ ’), no em dashes,
no emoji.

## What to deliver
```
wardrobe-batch-N.zip
  ANSWERS.md                 (all text above; can be in the first batch only, or updated each batch)
  hero/hero_jade_tea.png     (Part A)
  hero/hero_farmer_sovereign.png …   (Part B, whole outfits per batch)
```
Suggested order: Part A first (10 portraits; makes the two new stances real for everyone), then the new
outfits in the table's order, a few per batch.

## Thank you
The face in `references/` is the anchor for everything: if a portrait doesn't look like him, it's off.
