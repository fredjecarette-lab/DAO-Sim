# Gemini brief: the companions, in full (12 pictures)

Names only: you already hold every companion's portraits, bond scenes and earlier paintings, and Mo Xuanye's
wardrobe, so no references are packed. Keep every face, hair, eye colour and build exactly as in your earlier
pictures of them. Same hand-painted Chinese ink-and-watercolour (guofeng) style. No text, seals or frames.

> Generated from the game data by `scripts/companion-art-brief.ts`; ids are exact. Pictures that already exist are left out.
> Send it back in as many zips as you like, each with these exact paths. Order of priority: parts 1 to 7.

| Part | What | Pictures | Shape |
|---|---|---|---|
| 1 | Work poses | 1 | 4:5 cut-out, 1000 × 1250 |
| 2 | Court tales | 0 | 16:9, 1920 × 1080 |
| 3 | Talks | 0 | 4:5, 1080 × 1350 |
| 4 | Outfits | 0 | 3:4, at least 900 × 1200 |
| 5 | Boudoir portraits | 5 | 3:4, at least 900 × 1200 |
| 6 | Nights | 6 | 4:5, 1080 × 1350 |
| 7 | Relics and repaints | 0 | square 1024 |

All the women and men are adults. The intimate parts (5 and 6) are sensual and romantic, never explicit: bare
shoulders, slipping silk, steam, an embrace, a kiss about to happen; no nudity and nothing graphic.

**Yao Ling and Su Tang are grown women** (about 21 and 20). Their twin buns and small build led earlier batches to draw them girlish, and those paintings were taken out of the game. Paint each with an adult's face (defined cheekbones and jaw, eyes no larger than the other women's), a woman's proportions, and an adult's height beside Mo Xuanye (her head at his chin); never a round doll's face. A painting that draws either one childlike is not placed.

## 1. Work poses (1)
Cut-out figures for the gathering and crafting scenes, exactly like your earlier ones in `figures/gather/` (Mo Xuanye at
work) and `figures/companions/`: one full figure, side view facing right (the work is on the right), on a
**1000 × 1250 transparent canvas, feet on the line 60 px above the bottom**, same scale as before. No ground, no
shadow, no text. Shown about 110 px tall, so a clear silhouette. The tools are in the figure's hands; the game
draws the rock, tree, cauldron and effects itself. Fishing poses: the rod in the same place as in his
`fishing_cast` / `fishing_reel` (the game draws the line from its tip).

### Mo Xuanye: two more stances per craft (1)
Same jade novice robes as his work poses. `_rest` shows now and then and while a station stands idle; `_yield`
when an action brings something in.

| File | Craft | The pose |
|---|---|---|
| `figures/gather/alchemy_yield.webp` | Alchemy | holding a fresh glowing pill between two fingers, studying it (redraw: the last one was cut off at the knees; full length, feet on the ground) |

### Each companion at their own craft (0)
Each companion works one craft beside him; until now they stood there in their fighting stance. They are the only
other figure in his work scenes, so these come first. Two poses each,
in their usual outfit (sleeves tied back, an apron or smock if it suits them), in character: a demoness forges
with swagger, a healer forages with care. `_1` is the wind-up, `_2` the action; the game swaps them in rhythm.

| Companion | id | Craft | The two poses |
|---|---|---|---|

## 2. Court tales (0)
After he wins her realm, each sovereign has a three-part tale at her court. Like her bond scenes in `milestones/`.
Mo Xuanye may be in it, from behind or in profile; she leads. Part III is her oath to him: make it the grandest.

| File | Sovereign | Scene | The moment |
|---|---|---|---|

## 3. Talks (0)
Each companion's talks play in the dialogue screen over a painting that fills the phone. The text card covers the
bottom third, so faces go in the upper middle, below the top 10% (the phone's bar). `t01`…`t10` are the bond
story; `life01`…`life10` are married life after the wedding (warmer, domestic, may be tender). The companion
large, in the scene; the Sovereign at the edge or implied, as if sitting across. The mood follows the scene.

## 4. Outfits (0)
New everyday looks that rotate with each companion's usual portraits. Same framing as their portraits (full or
three-quarter body, centred, room above the head, a quiet backdrop that suits the outfit). Each one in their own
colours and character: a demoness's festival dress is not a healer's. File: `looks/<id>_<outfit>.webp`.

| Outfit | Name | For a woman | For a man |
|---|---|---|---|
| `festival` | Lantern Festival | her best festival hanfu in her own colours, a paper lantern in hand, hair dressed with festival pins, lanterns and night market behind | his best festival robes in his own colours, a paper lantern or wine jar in hand, lanterns and night market behind |
| `winter` | Winter Furs | a fur-trimmed winter cloak over layered robes, snow in her hair, breath misting, a snowy courtyard with plum blossom | a heavy fur-collared winter coat, snow on his shoulders, a snowy mountain path |
| `summer` | Summer Gauze | light summer gauze robes, sleeves pushed up, a round fan, barefoot on a lotus-pond veranda in warm light | light summer robes loosely tied, a fan or fishing rod, a willow-shaded riverbank |
| `travel` | On the Road | practical travelling clothes, a wide bamboo hat with a veil, a bundle or sword on her back, a mountain road | travelling clothes, bamboo hat, pack and weapon, a dusty mountain road |
| `court` | Court Regalia | full ceremonial court dress, layered brocade, a gold headdress and long trailing sleeves, a palace hall | full ceremonial court robes and official cap or crown, a palace hall |
| `battle` | War Dress | battle attire suited to how she fights (armour, a cultivator's combat robes or an assassin's blacks), weapon ready, wind and banners | battle armour suited to how he fights, weapon ready, wind and banners |

| Companion | id | | Outfits |
|---|---|---|---|

## 5. Boudoir portraits (5)
Women only. They join her lingerie portraits after her first night. Framed like her lingerie portraits; alluring,
intimate, playful or shy as suits her. File: `boudoir/<id>_<theme>.webp`.

| Theme | Name | The picture |
|---|---|---|
| `hotspring` | Hot Spring | at a steaming mountain hot spring at night, a thin white bathing robe slipping from one shoulder, hair up and damp, a shy or teasing glance over her shoulder; steam and water veil her |
| `redsilk` | Red Silk | reclining on a canopy bed in a sheer crimson silk robe, loosely tied, candlelight and half-drawn bed curtains, an inviting look |
| `hisrobe` | His Robe | the morning after, wearing only the Sovereign's oversized black-and-gold outer robe, sleeves past her hands, tousled hair, sitting by a window at dawn with a warm smile |

| Companion | id | | Themes |
|---|---|---|---|
| Su Tang | `sutang` | woman | hotspring, hisrobe |
| Yao Ling | `yaoling` | woman | all |

## 6. Nights (6)
Women only. A night with Mo Xuanye; it fills the dialogue screen when a talk draws the curtain. Framed like the
talks (faces upper middle). He is seen from behind or in profile, her face leads. File: `nights/<id>_<theme>.webp`.

| Theme | Name | The picture |
|---|---|---|
| `curtain` | The Curtain | in his arms at the edge of a canopy bed, his hand drawing the red silk curtain closed, her robe slipping from her shoulders, candlelight; a kiss about to happen |
| `moonbath` | Moonlit Spring | sharing a moonlit hot spring with him, her back against his chest, his arms around her waist under the water, steam, bare shoulders, eyes half closed |
| `dawn` | Dawn Together | waking in bed beside him at dawn, tangled in silk sheets, her head on his chest and her hair spread over him, soft light through paper screens |

| Companion | id | | Themes |
|---|---|---|---|
| Su Tang | `sutang` | woman | all |
| Yao Ling | `yaoling` | woman | all |

## 7. Relics and repaints (0)
Square 1024 × 1024, the single object on a fully transparent background, centred, about 75%; any glow inside the
object only (no halo, no cream paper, no holes in pale parts). Relics are legendary gear icons that must read at 64 px.
Repaints: your existing picture at the same path, same object, with only the fault fixed.

## What to send back
Zips with exactly these paths: `tale/…`, `talks/…`, `looks/…`, `boudoir/…`, `nights/…`, `figures/gather/…`,
`figures/work/…`, `gear/recipe/…`,
`trophies/…`, `treasures/…`, `techniques/…`. Whole companions per zip where you can.
