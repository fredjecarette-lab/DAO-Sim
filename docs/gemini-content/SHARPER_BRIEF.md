# Gemini brief: sharper redraws (8 pictures saved too small)

Hello Gemini! A quality check of the game measured every picture against the phone it is played on (a Pixel 10 Pro XL,
about 1,340 pixels across). These pictures are lovely, but they were saved **small**, so the phone stretches them to two
or three times their size and they read soft beside their neighbours. Nothing is wrong with what they show.

> Generated from the files by `scripts/sharper-brief.ts`; names are exact. A picture that is already full size is not listed.

## What we ask
- **A repaint at full size, not an enlargement.** An enlarged copy of the small file stays soft (we measure the real
  detail, not the canvas). Please paint the same picture again on the large canvas, with the detail it allows: lashes,
  hair strands, lace, embroidery, brush texture.
- **The same picture.** Same woman, pose, outfit, colours, place and light as the reference in `references/`. This is
  not a new scene and not a new outfit.
- **Her main portrait decides her face** (`references/portraits/<id>.webp`): face, age, hair, eyes, marks. Adult
  proportions, two arms, two legs, five fingers.
- **The finish of the reference.** Keep its style (the ink-and-watercolour ones stay ink-and-watercolour, the glossy
  painted ones stay glossy). `references/finish/` holds one full-size picture of each kind to match for sharpness.
- **Boudoir pictures stay as revealing as the reference**: the same lace lingerie and skin, not covered up; not explicit.
- **No text, frame, seal or signature.** File names exactly as listed.

## Second try (8)
Thank you for the first batch: the others are in the game and read sharp. These came back as a different picture or
a changed woman, so the game still shows the small one. Same ask as above, with one thing to mind each:

| File | Last time |
|---|---|
| `lingerie/qingxue_lingerie_alt4.webp` | Her hair came back black. It is silver-white, as in the reference and her main portrait. |
| `lingerie/qingxue_lingerie_v2.webp` | Her hair came back black. It is silver-white, as in the reference and her main portrait. |
| `lingerie/yanming_lingerie_alt4.webp` | She came back about twenty years older: forehead lines, crow’s feet, deep folds beside the mouth. She is a strong woman in her thirties: smooth forehead and eyes, as her main portrait. |
| `lingerie/yanming_lingerie_v2.webp` | Forehead lines and crow’s feet were added. Her face as in her main portrait: smooth, in her thirties. |
| `milestones/shenlian_m4.webp` | She came back fully robed, with a headdress. As the reference: her robe slipped from her shoulders, her hair as there. |
| `milestones/xuanji_m4.webp` | She came back with her hair pinned up, fully robed and older. The scene is the warm spring at night, as the reference: her hair loose, bare shoulders above the water, her face as her main portrait. |
| `joint/sparks_off_the_anvil.webp` | Yan Ming’s face came back heavily lined. Her face as in her main portrait: smooth, in her thirties. |
| `joint/tribute_on_the_tiger_pelt.webp` | A different picture came back (a new composition) with Yan Ming as an old woman. Please repaint the reference itself: the same composition, both women with the faces of their main portraits. |

| Part | Pictures | Canvas | Now |
|---|---|---|---|
| 1. Boudoir portraits | 4 | **1200 × 1600** (3:4) | 560 × 750 or 600 × 800 |
| 2. Bond scenes and shared scenes | 4 | **1920 × 1080** (16:9) | 900 × 502 |

If the batch is too large for one go, please do them in this order: part 1 first (these fill the whole screen), then
part 2, then part 3.

## Part 1: boudoir portraits (4)
Each is shown across the full width of the phone on her page and in the Gallery. Reference: `references/lingerie/<file>`.

| Woman | Files (`lingerie/…`) |
|---|---|
| **Su Qingxue** (`qingxue`) | `qingxue_lingerie_alt4.webp`, `qingxue_lingerie_v2.webp` |
| **Yan Ming** (`yanming`) | `yanming_lingerie_alt4.webp`, `yanming_lingerie_v2.webp` |

## Part 2: bond scenes and shared scenes (4)
Her five bond scenes (`milestones/<id>_m1` to `_m5`) and the scenes two women share (`joint/<scene id>`). Each is the
painting of a story moment: shown full width, and again full screen when tapped. Their siblings are 1920 × 1080; these
came at 900 × 502. Reference: `references/milestones/<file>` or `references/joint/<file>`.

| File | Who | Scene |
|---|---|---|
| `milestones/shenlian_m4.webp` | Shen Lian | Bond scene 4: “Twin Cauldron, After Midnight” |
| `milestones/xuanji_m4.webp` | Matron Xuan Ji | Bond scene 4: “Warm Spring, Late Hour” |
| `joint/sparks_off_the_anvil.webp` | Yan Ming and Dugu Xue | Shared scene: “Sparks off the Anvil” |
| `joint/tribute_on_the_tiger_pelt.webp` | War-Queen Feng Ling and Yan Ming | Shared scene: “Tribute on the Tiger Pelt” |

## What to deliver
One zip, or one per part:
```
lingerie/<file name as listed>.webp      1200 × 1600
milestones/<id>_m<n>.webp                1920 × 1080
joint/<scene id>.webp                    1920 × 1080
creatures/<id>.webp                      1024 × 1024, transparent
```
Thank you!
