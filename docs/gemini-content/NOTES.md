# Gemini Content Batch — Notes for Claude

This archive contains the six requested content & balance files from `BRIEF_FOR_GEMINI.md`, written to match the exact TypeScript interfaces from the templates and verified against all reference JSONs (`companions.json`, `gathering_replies_current.json`, `items.json`, `crafted_and_grown.json`, `zones_and_monsters.json`, `skills.json`, `realms.json`, `gift_catalog.json`, `build_timers_current.json`).

## Included Files

1. **`breakthroughNotes.ts`** — **246 notes** (`41` companions × `6` notes: `2 early`, `2 mid`, `2 late`).
   - All 10 `staysInDomain: true` sovereigns (`yunxi`, `chilian`, `fengzhi`, `xuanji`, `lengshuang`, `fengling`, `yemo`, `huaqing`, `xinglan`, `chiyue`) send letters, couriers, riders, spirit-birds, mist-borne petals, or sending-talismans — never appearing in person at Cloudpeak.
   - All 10 male companions (`luchen`, `hanfeng`, `xiewuyou`, `baizhan`, `guwen`, `yanfeiyan`, `tieshan`, `yanluo`, `lingxiao`, `moqing`) stay strictly in sworn-brother / martial / mentor / dry-humour register.
   - Zero overlap with `existingBreakthroughReaction` in `companions.json`; every one of the 246 notes opens with a unique 5-word image; `{realm}` is woven naturally throughout.
   - Early/mid bands contain zero late-game spoilers (no mention of the Scribe or Echoes).

2. **`gatheringReplies.ts`** — **48 new player replies** (`12` per occasion: `banquet`, `hotspring`, `council`, `tryst`).
   - Zero overlap with labels in `gathering_replies_current.json`.
   - Balanced tone distribution:
     - `banquet`: 3 `noble`, 3 `charm`, 3 `intimate`, 3 `villain`
     - `hotspring`: 3 `noble`, 3 `charm`, 3 `intimate`, 3 `villain`
     - `council`: 3 `noble`, 3 `charm`, 3 `intimate`, 3 `villain`
     - `tryst`: 4 `noble`, 4 `charm`, 4 `intimate`

3. **`bondLadder.ts`** — **41 entries** (one per companion).
   - 5 non-spoilery `rungTeasers` matching each companion's exact milestone scenes 1→5.
   - Every `lovedGiftReply.text` and `likedGiftReply.text` includes `{gift}` and stays strictly in-voice.
   - Every `giftHint` matches the companion's `lovedGifts` in `companions.json` without naming items directly.
   - **Signature Perk Distribution** (all 15 `PerkType` values used, strictly ≤ 4 per type):
     - `gather_speed`: **4** (`luchen` → `mining`, `hanfeng` → `fishing`, `baizhan` → `logging`, `yingxue` → `hunting`)
     - `qi_gain`: **3** (`yunxi`, `chilian`, `chiyue`)
     - `meditation_xp`: **3** (`mingyue`, `xiuyin`, `moqing`)
     - `breakthrough_odds`: **3** (`linyue`, `xuanji`, `xinglan`)
     - `stone_income`: **3** (`waner`, `xiewuyou`, `yemo`)
     - `market_discount`: **3** (`zhaolinyu`, `liuqing`, `fengzhi`)
     - `renown_gain`: **3** (`qingcheng`, `qingmo`, `huaqing`)
     - `combat_attack`: **3** (`ruoxi`, `fengling`, `shenyi`)
     - `combat_hp`: **3** (`qingxue`, `yanfeiyan`, `lingxiao`)
     - `crit_chance`: **3** (`huaqian`, `qinshuang`, `duguxue`)
     - `alchemy_preserve`: **2** (`shenlian`, `guwen`)
     - `forge_preserve`: **2** (`lengshuang`, `yanming`)
     - `cooking_quality`: **2** (`sutang`, `tieshan`)
     - `garden_yield`: **2** (`yaoling`, `shuyao`)
     - `drop_chance`: **2** (`meiying`, `yanluo`)

4. **`bounties.ts`** — **90 bounties** across all four categories:
   - `slay`: **30** (all targets verified against `zones_and_monsters.json` with monster `rank <= 8` — no elites/bosses).
   - `gather`: **25** (all targets verified against `Ore` / `Timber` / `Herb` / `Fish` / `Meat` keys in `items.json`).
   - `craft`: **25** (all targets verified against `pills`, `dishes`, and `forgeRecipes` in `crafted_and_grown.json`).
   - `deliver`: **10** (all targets verified against `items.json`, `pills`, and `crops`).
   - Early-game coverage: **36 / 90 (40%)** sit at `minRealm <= 3` so early Cloudpeak sessions always have fresh variety.
   - Givers are Cloudpeak residents or `"sect"` (zero `staysInDomain: true` givers).

5. **`masteryCheckpoints.ts`** — **68 checkpoints** (`17` skills × `4` levels at `15 / 35 / 60 / 90`).
   - Every skill ID verified against `skills.json`.
   - All effects and percentages stay cleanly within the brief's suggested balance envelope (for final developer tuning).

6. **`buildTimers.md`** — Proposed Lv 1–10 build-timer curve (`180s` → `172,800s` / 48h cap) with Overseer (−25%) and Minigame (−20%) effective durations plus pacing rationale.

## Automated Checks Run Before Packaging

- `npx tsc --ignoreConfig --noEmit --strict` passed with **0 errors** across all five `.ts` files.
- Verified exact counts (`246` breakthrough notes, `48` gathering replies, `41` bond ladders, `90` bounties, `68` mastery checkpoints).
- Verified **100%** of companion IDs, skill IDs, monster IDs/ranks, gather item keys, craft recipe/pill/dish keys, and deliver keys against the reference JSONs.
- Verified house style across every prose field:
  - British spelling throughout (`colour`, `honour`, `favour`, `armour`, `centre`, `defence`, `grey`, `rumour`, `realise`, `apologise`, `travelled`, `jewellery`, `vigour`, `sabre`, `clamour`, `judgement`, `marvellous`).
  - Zero straight double quotes inside prose; balanced `“curly quotes”` and `*asterisks*`.
  - Zero quotes or asterisks inside `thought`, `label`, `prompt`, `rungTeasers`, `keepsake`, `giftHint`, `title`, or `flavour`.
  - Zero hardcoded `Xuanye` / `Mo Xuanye` (uses `{name}`, `{surname}`, `{fullName}`, or canon titles).
  - Zero raw digits or game-mechanic numbers in prose.
  - Zero space-before-punctuation or double-space errors.
