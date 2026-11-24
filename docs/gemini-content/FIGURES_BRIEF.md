# Gemini brief: cut-out figures for the hunting and gathering scenes

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as
zips with the folder layout under “What to deliver”. There are **62 pictures**; they can come over several
batches (suggested order: Part A, then Part B for the first ten companions, then the rest).

> Generated from the game data by `scripts/figures-brief.ts`; ids and names are exact. Pictures that already exist are not listed.

## What they are for
The game shows a small scene while you hunt or gather, like a living diorama: the region's ink-wash painting
behind, **the Sovereign** on the left facing right, a **companion** a step behind, and the creature (or the ore
vein, tree, herb patch…) on the right. The game animates the figures itself (lunges, recoils, swings, walking),
switching between your poses at the right moment, with its own effects (slashes, sparks, splashes). So each
picture is **one still pose of one full figure, cut out on a transparent background**.

## Style (all parts)
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the creature cut-outs in `references/creatures/`:
  confident ink lines, soft washes, a little gold. Not pixel art, not 3D, not anime cel-shading.
- **Full figure, side view (three-quarter at most), facing right** (towards the creature), whole body in frame.
- **Transparent background** (PNG or WebP with alpha). No ground, no shadow, no frame, no text, no seals.
- The figures are shown small (about 110 px tall on a phone), so: **a clear silhouette**, bold shapes, the pose
  readable at a glance; fine detail matters less than the outline.

## The canvas (the same for every figure)
- **1000 × 1250 px** (4:5), transparent. See `references/canvas_guide.png`.
- **Feet on the line 60 px above the bottom edge**; an adult stands about **1000 px tall** (head 190 px from the top).
  Same scale for everyone, so the Sovereign and companions stand together correctly.
- The figure's centre on the canvas's centre line; leave room in front for a weapon swing (the canvas is the
  limit: nothing cut off).
- Smaller objects (the flying sword, Part D targets) sit on the same canvas at their real size next to a person.

## Part A: the Sovereign (the player)
Mo Xuanye in his starting **jade novice robes** (see `references/hero/`: same face, hair, robes and colours in
every pose). Young, composed, a quiet menace; a jian (straight sword).

| File | Pose |
|---|---|
| `figures/hero/ready.webp` | Battle-ready stance, weight low, sword held in the right hand angled forward, facing right. The neutral pose between strikes. |
| `figures/hero/walk.webp` | Mid-stride walking to the right, sword lowered, robes swaying (used while walking to the next creature). |
| `figures/hero/hurt.webp` | Recoiling from a blow: leaning back, one arm raised to guard, a grimace. |
| `figures/hero/blade_strike.webp` | The slash: lunging forward to the right, the sword at the end of a wide horizontal cut, robes flaring behind. |
| `figures/hero/flyingsword_cast.webp` | Directing a flying sword: standing tall, two fingers of the right hand pointed forward in the sword-guiding seal, left hand behind the back. No sword in the hand (it flies separately). |
| `figures/hero/flyingsword_sword.webp` | The flying sword itself, alone: a slim jian, point to the right, horizontal, with a faint trail of light. Centred, small in the canvas. |
| `figures/hero/spellcraft_cast.webp` | Casting: right palm thrust forward, a glowing talisman or qi seal at the palm, sleeves billowing, left hand forming a seal at the chest. |

## Part B: the companions (one figure each)
One full figure per companion, **standing ready to fight beside the Sovereign**, facing right, in their usual
outfit (use their portrait in `references/companions/` for the face, hair, clothes and colours). The pose should
say who they are and how they fight (their role and signature skill are listed; Vanguards hold a weapon ready,
Tacticians a fan, instrument, seal or bow, Supports a healing or warding gesture). A little simpler than their
portraits is fine; the silhouette and colours must make them recognisable at a small size.

| File | Companion | Role · signature skill (hunting effects) | Reference |
|---|---|---|---|
| `figures/companions/linyue.webp` | Lin Yue | Support · Gentle Dew Sanctuary (Mends you, Shared lessons) | `references/companions/char_linyue_base_1794906396551.webp` |
| `figures/companions/waner.webp` | Ye Wan'er | Tactician · Velvet Nightmare Lotus (Hinders the foe, Finds the opening) | `references/companions/char_waner_base_1794906402409.webp` |
| `figures/companions/qingxue.webp` | Su Qingxue | Vanguard · Nine-Heavens Frost Slash (Fights beside you, In step with the blade) | `references/companions/char_qingxue_base_1794906492930.webp` |
| `figures/companions/shenlian.webp` | Shen Lian | Support · Emerald Cauldron Restoration (Mends you, Keeps the larder) | `references/companions/char_shenlian_mature_1795075696432.webp` |
| `figures/companions/ruoxi.webp` | Bai Ruoxi | Vanguard · Shattered Glacier Thrust (Fights beside you, Quickens you) | `references/companions/char_ruoxi_base_1794906494014.webp` |
| `figures/companions/qingcheng.webp` | Gu Qingcheng | Tactician · Imperial Phoenix Seal (Finds the opening, Eye for treasure) | `references/companions/char_qingcheng_mature_1795076763209.webp` |
| `figures/companions/sutang.webp` | Su Tang | Support · Petal Breeze Tea Veil (Keeps the larder, Shields you) | `references/companions/char_sutang_base_1794906497247.webp` |
| `figures/companions/luchen.webp` | Lu Chen | Vanguard · Cloud-Cleaving Righteous Edge (Fights beside you, Bane of demons) | `references/companions/char_luchen_base_1794906499752.webp` |
| `figures/companions/hanfeng.webp` | Han Feng | Vanguard · Drunken Iron Mountain Slam (Fights beside you, Shields you) | `references/companions/char_hanfeng_base_1794906498030.webp` |
| `figures/companions/yunxi.webp` | Fairy Yun Xi | Support · Celestial Mist Veil (Shields you, Mends you) | `references/companions/char_yunxi_base_1794906499492.webp` |
| `figures/companions/mingyue.webp` | Ming Yue | Tactician · Moonlight Lute Bewitchment (Hinders the foe, Shared lessons) | `references/companions/char_mingyue_pipa_1794843147043.webp` |
| `figures/companions/huaqian.webp` | Hua Qian | Vanguard · Silent Crimson Throat-Petal (Fights beside you, Finds the opening) | `references/companions/char_huaqian_assassin_1794843149017.webp` |
| `figures/companions/xiewuyou.webp` | Xie Wuyou | Tactician · Ten-Thousand Schemes Array (Finds the opening, In step with spellcraft) | `references/companions/char_xiewuyou_base_1794906501590.webp` |
| `figures/companions/chilian.webp` | Demoness Chi Lian | Tactician · Blood-Lotus Enchantment (Hinders the foe, Blood-drinking edge) | `references/companions/char_chilian_base_1794906497864.webp` |
| `figures/companions/zhaolinyu.webp` | Zhao Linyu | Support · Rain of Ten-Thousand Spirit Coins (Eye for treasure, Keeps the larder) | `references/companions/char_zhaolinyu_heiress_1794843147891.webp` |
| `figures/companions/liuqing.webp` | Liu Qing | Tactician · Fragrant Silk Entanglement (Hinders the foe, Eye for treasure) | `references/companions/char_liuqing_courtesan_1794843149745.webp` |
| `figures/companions/baizhan.webp` | Bai Zhan | Vanguard · Dragon-Breaking Caravan Thrust (Fights beside you, Eye for treasure) | `references/companions/char_baizhan_spear_1794843254540.webp` |
| `figures/companions/fengzhi.webp` | Princess Feng Zhi | Tactician · Imperial Jade Decree (Finds the opening, Shared lessons) | `references/companions/char_fengzhi_princess_1794843150016.webp` |
| `figures/companions/yaoling.webp` | Yao Ling | Support · Nine-Leaf Spirit Renewal (Mends you, Bane of the undead) | `references/companions/char_yaoling_herbfairy_1794843152426.webp` |
| `figures/companions/xiuyin.webp` | Xiu Yin | Tactician · Emerald Resonance Seal (Hinders the foe, Quickens you) | `references/companions/char_xiuyin_flute_1794843152350.webp` |
| `figures/companions/guwen.webp` | Gu Wen | Support · Jade Pill Barrier (Shields you, Blood-drinking edge) | `references/companions/char_guwen_mature_1795076764286.webp` |
| `figures/companions/xuanji.webp` | Matron Xuan Ji | Support · Primordial Wood Nirvana (Mends you, Eye for treasure) | `references/companions/char_xuanji_matron_1794843149640.webp` |
| `figures/companions/qinshuang.webp` | Qin Shuang | Vanguard · Nine-Fold Lightning Sever (Fights beside you, In step with the flying sword) | `references/companions/char_qinshuang_thunder_1794843151889.webp` |
| `figures/companions/yingxue.webp` | Ying Xue | Tactician · Snowfall Phantom Arrow (Finds the opening, Bane of beasts) | `references/companions/char_yingxue_ranger_1794843151059.webp` |
| `figures/companions/yanfeiyan.webp` | Yan Feiyan | Vanguard · Sovereign Banner Charge (Fights beside you, Shared lessons) | `references/companions/char_yanfeiyan_base_1794906499912.webp` |
| `figures/companions/lengshuang.webp` | Queen Leng Shuang | Vanguard · Absolute Zero Coronation (Fights beside you, Hinders the foe) | `references/companions/char_lengshuang_queen_1794843153139.webp` |
| `figures/companions/duguxue.webp` | Dugu Xue | Vanguard · Ashen Heaven Cleaver (Fights beside you, Blood-drinking edge) | `references/companions/char_duguxue_woman_1794843248970.webp` |
| `figures/companions/yanming.webp` | Yan Ming | Support · Molten Phoenix Anvil (Shields you, Quickens you) | `references/companions/char_yanming_mature_1795076763928.webp` |
| `figures/companions/tieshan.webp` | Tie Shan | Vanguard · Unbreakable Bastion Roar (Shields you, Hinders the foe) | `references/companions/char_tieshan_bastion_1794843254303.webp` |
| `figures/companions/fengling.webp` | War-Queen Feng Ling | Vanguard · Crimson Scorched Sky (Fights beside you, Bane of the undead) | `references/companions/char_fengling_mature_1795076763391.webp` |
| `figures/companions/meiying.webp` | Mei Ying | Tactician · Fox-Fire Velvet Dream (Finds the opening, Blood-drinking edge) | `references/companions/char_meiying_fox_1794843250799.webp` |
| `figures/companions/shuyao.webp` | Shu Yao | Tactician · Soul-Veil Eclipse (Hinders the foe, Bane of spirits) | `references/companions/char_shuyao_ghost_1794843251126.webp` |
| `figures/companions/yanluo.webp` | Yan Luo | Vanguard · Ten-Deaths Shadow Guillotine (Fights beside you, Bane of cultivators) | `references/companions/char_yanluo_mature_1795075694323.webp` |
| `figures/companions/yemo.webp` | Empress Ye Mo | Tactician · Abyssal Velvet Decree (Finds the opening, Bane of celestials) | `references/companions/char_yemo_mature_1795076764051.webp` |
| `figures/companions/shenyi.webp` | Shen Yi | Vanguard · Heaven-Splitting Starlight (Fights beside you, In step with spellcraft) | `references/companions/char_shenyi_fairy_1794843253223.webp` |
| `figures/companions/qingmo.webp` | Qing Mo | Support · Scroll of Eternal Seals (Shared lessons, Shields you) | `references/companions/char_qingmo_scholar_1794843251487.webp` |
| `figures/companions/lingxiao.webp` | Ling Xiao | Vanguard · Astral Halberd Judgment (Fights beside you, Bane of dragons) | `references/companions/char_lingxiao_marshal_1794843254553.webp` |
| `figures/companions/moqing.webp` | Mo Qing | Tactician · Heavenly Fate Reversal (Finds the opening, Shields you) | `references/companions/char_moqing_mature_1795075696556.webp` |
| `figures/companions/huaqing.webp` | Empress Hua Qing | Tactician · Nine-Heavens Sovereign Crown (Hinders the foe, In step with the blade) | `references/companions/char_huaqing_mature_1795075694013.webp` |
| `figures/companions/xinglan.webp` | Saintess Xing Lan | Tactician · Meteorite Destiny Decree (Finds the opening, Quickens you) | `references/companions/char_xinglan_base_1794906495925.webp` |
| `figures/companions/chiyue.webp` | Matriarch Chi Yue | Tactician · Blood-Eclipse Eternal Crown (Hinders the foe, Mends you) | `references/companions/char_chiyue_mature_1795075694743.webp` |

## Part C: the Sovereign gathering
Same Sovereign, same robes (sleeves can be tied back), each tool in hand. Two poses per craft; the game swaps
them on every action.

| File | Pose |
|---|---|
| `figures/gather/mining_raise.webp` | Mining, wind-up: both hands on a pickaxe raised high over the right shoulder, facing right. |
| `figures/gather/mining_strike.webp` | Mining, the blow: the pickaxe swung down and forward to the right, at shoulder-to-knee height. |
| `figures/gather/logging_raise.webp` | Woodcutting, wind-up: an axe drawn back over the left shoulder, facing right. |
| `figures/gather/logging_strike.webp` | Woodcutting, the chop: the axe swung level into something on the right at waist height. |
| `figures/gather/foraging_reach.webp` | Herb foraging: crouching on one knee, reaching forward to the right towards a low plant, a basket on the back. |
| `figures/gather/foraging_gather.webp` | Herb foraging: kneeling, lifting a glowing herb up to look at it, basket on the back. |
| `figures/gather/fishing_cast.webp` | Spirit fishing: standing, a long bamboo rod swept forward to the right, the line arcing out. |
| `figures/gather/fishing_reel.webp` | Spirit fishing: leaning back, the rod bent, pulling something in from the right. |
| `figures/gather/hunting_set.webp` | Beast trapping: crouched low, setting a snare on the ground to the right, looking around warily. |
| `figures/gather/hunting_wait.webp` | Beast trapping: half hidden behind a tuft of grass, watching to the right, a coil of rope in hand. |

## Part D: what is gathered (targets)
Placed on the right of the scene, standing on the same ground line as the figures. Same canvas and scale.

| File | Target |
|---|---|
| `figures/targets/ore_vein.webp` | A rock outcrop with a glowing seam of spirit ore (jade-gold light in the cracks), on the ground. |
| `figures/targets/spirit_tree.webp` | A thick, old trunk of a spirit tree with gnarled bark and a few leaves, cut off above the canvas (the tree is taller). |
| `figures/targets/herb_patch.webp` | A low patch of spirit herbs and ferns with two or three glowing buds. |
| `figures/targets/snare.webp` | A rope snare with a bent sapling and a little bait, set in the grass. |

## What to deliver
```
figures-batch-N.zip
  figures/hero/<pose>.webp          (Part A)
  figures/companions/<id>.webp      (Part B)
  figures/gather/<pose>.webp        (Part C)
  figures/targets/<id>.webp         (Part D)
```
File names must be exactly the ids above (lowercase, no spaces). Transparent background, 1000 × 1250.

## Thank you
If a figure would look at home standing in front of `references/scene_backdrop.webp` next to a creature from
`references/creatures/`, it's right.
