# Gemini brief: the brides' great moments (3 paintings, 2 brides)

Hello Gemini! Every woman the Sovereign can marry now has four full-screen scenes, and each needs a painting:
**the proposal, the wedding, the wedding night and the morning after.** You already have all the game's art, so
this brief names the earlier pictures to look up instead of sending them: please find each bride's pictures by the
file names given and keep her face, hair, colours and figure exactly as there. Send your work back as zips with the
folder layout under “What to deliver”.

> Generated from the game data by `scripts/weddings-brief.ts`. Paintings that already exist are not listed.

## Where they appear
The scenes cover the whole phone screen (Pixel 10 Pro XL). The painting fills the top half; its top runs behind the
status bar and the camera, and the bottom fades into the text. **Keep faces and the key action in the middle 60%,**
nothing important in the top 10%. No text, no borders, no watermark.

## The four moments
1. **The proposal** (`<id>_proposal`). The moment she says yes, in her own way: the place and mood are in her
   line below. For a **realm sovereign** this is her **pact** rite in her own realm (the text tells you where and how).
   She is still in her everyday clothes, as in her outfit portraits. Emotional, close, a little private.
2. **The wedding** (`<id>_wedding`). Her in a red-and-gold xianxia bridal gown and phoenix crown **in her own
   style** (her colours, her ornaments, her kind of silhouette: a warrior's bride is not a shy maiden's bride). A
   moment, not a pose: lifting her veil, walking to the altar, taking his hand, laughing through falling petals.
   Sect brides wed at **Cloudpeak** (red silk on the gates, lanterns on the stairs, the mountains beyond); a realm
   sovereign weds **in her own realm**, by its custom (her text below describes it).
3. **The wedding night** (`<id>_night`). The bridal chamber: red candles, gauze curtains, her wedding robe
   slipping or set aside. **Use her lingerie portraits (named below) as the reference** for her figure, the style of
   lingerie and how much is shown; keep to that same level, sensual and intimate, never explicit. Her personality
   leads the mood: a proud one takes charge, a shy one hides a smile behind her hand.
4. **The morning after** (`<id>_morning`). Soft early light, tousled hair, his outer robe around her shoulders or a
   sheet, tea or the window or the bed. Tender, a little playful, unmistakably *after*. Same intimacy level as her
   lingerie portraits or gentler.

**Yao Ling and Su Tang are grown women** (about 21 and 20). Their twin buns and small build led earlier batches to draw them girlish, and those paintings were taken out of the game. Paint each with an adult's face (defined cheekbones and jaw, eyes no larger than the other women's), a woman's proportions, and an adult's height beside Mo Xuanye (her head at his chin); never a round doll's face. A painting that draws either one childlike is not placed.

**The Sovereign** (the player, Mo Xuanye) may appear, but she leads every painting: show him from behind, at the edge
of the frame, or as a hand in hers. Draw him as in your hero paintings (`hero/hero_*.webp`).

## The canvas
**1080 × 1350 px** (portrait 4:5), WebP or PNG.

## The brides
The quoted lines are the scene's own text, for mood and setting (“Xuanye” is the Sovereign, the player).

### Su Tang
- **Who she is:** Peach-Blossom Attendant. Fast, bright, run-on sentences full of 'they say…', 'between you and me', 'you didn't hear it from me'.
- **Her face, hair and colours:** `char_sutang_base_1794906497247.webp`, `char_sutang_alt1_1794906632438.webp`; her bond scenes `milestones/sutang_m1.webp`, `milestones/sutang_m2.webp`, `milestones/sutang_m3.webp`, `milestones/sutang_m5.webp`.
- **For the wedding night, her lingerie portraits:** `sutang_lingerie_alt4.webp`.
- `weddings/sutang_night.webp` · **The wedding night:** She tugs you into the bridal chamber by your belt, kicks the door shut with her heel and starts pulling ribbons from her hair, her collar, her sleeves, an absurd number of them in every colour in the Nine Provinces. “There are eleven, I counted, and you're not allowed to help until I say so...”

### Yao Ling
- **Who she is:** Spirit-Herb Fairy. Bubbly, quick, plant metaphors; sudden flashes of three-hundred-year-old perspective delivered as cheerful asides ('When I was a sprout this valley was a swamp').
- **Her face, hair and colours:** `char_yaoling_herbfairy_1794843152426.webp`, `char_yaoling_alt1_1794906882943.webp`; her bond scenes `milestones/yaoling_m1.webp`, `milestones/yaoling_m2.webp`, `milestones/yaoling_m3.webp`, `milestones/yaoling_m5.webp`.
- **For the wedding night, her lingerie portraits:** `yaoling_lingerie_3.webp`.
- `weddings/yaoling_night.webp` · **The wedding night:** In the bridal chamber she tugs off her emerald wedding gauze in one eager, artless motion and then sits there bare and luminous, suddenly shy, vines curling up her arms. “Shen Lian's diagrams still don't cover herb spirits,” she whispers, “but I think we wrote the chapter ourselves last time, Sunlight.
- `weddings/yaoling_morning.webp` · **The morning after:** She wakes humming, rolls over, and peers out of the window. “Oh no. The whole terrace bloomed again overnight. Mm-hm. Shen Lian is going to know.”

## What to deliver
```
weddings-batch-N.zip
  weddings/<id>_proposal.webp
  weddings/<id>_wedding.webp
  weddings/<id>_night.webp
  weddings/<id>_morning.webp
```
Use the file names above exactly. Batches of any size are welcome (for example eight brides at a time).
