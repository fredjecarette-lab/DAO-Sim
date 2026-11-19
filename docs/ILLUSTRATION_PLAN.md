# Master Illustrations Plan — *Sovereign of the Fated Dao*

**Last Updated:** 2026-11-19  
**Non-Negotiable Targets:**
- **Every Woman (`31` total) → `5` Illustrations Each (`155` total):** `Normal / Courtyard` · `Fancy / Pavilion` · `Flirty / Bold Craft` · `Bashful / Tender Evening` · `Sexy in Lingerie / Candlelit Silk` — fitted faithfully to her updated *Story Bible* (`docs/STORY_BIBLE.md`) canon age, maturity, and personality.
- **Every Man (`10` total) → `3` Illustrations Each (`30` total):** `Normal / Courtyard` · `Pavilion / Off-Duty` · `Martial / Command Poise`.
- **Every Sect Building (`11 × 3`) → `33` Stage Plates** (`8` remaining).
- **Drop-In World, Gear, Items & Bestiary (`src/art/gemini/`):** High-craft painted artwork ONLY (zero crude geometric SVGs). Auto-wired via `src/data/artRegistry.ts` and tracked in `docs/ART_GUIDE.md`.

---

## 1. Current Baseline Snapshot

| Category | Done | Remaining | Target | Notes |
|---|---:|---:|---:|---|
| **Female Portraits (31 women × 5)** | **95** | **60** | **155** | 6 at `5/5`, 19 at `3/5` (`+2` each), 2 at `2/5` (`+3` each), 4 at `1/5` (`+4` each) |
| **Male Portraits (10 men × 3)** | **10** | **20** | **30** | All 10 men currently at `1/3` (`+2` each) |
| **Milestone & Joint Event CGs** | **11** | **0** | **11** | ✅ Complete (`crimsonCanopy`..`jointLotusBath` all include MC + partner/partners) |
| **Sect Building Stages (11 × 3)** | **25** | **8** | **33** | `scripture_tower` (2), `shadow_hall` (2), `talisman_pavilion` (2), `martial_arena` (1), `jade_pavilion` (1) |
| **Zone Banners (`zones/*.svg`)** | **14** | **0** | **14** | ✅ Complete (Song-dynasty *shuimo* gradient-wash landscapes) |
| **Gear Slots (`gear/slot/*`)** | **3 legacy** | **8** | **11** | Keep painted `weapon`, `armor`, `treasure`; paint `offhand`, `head`, `cape`, `hands`, `belt`, `legs`, `feet`, `ring` |
| **Legendary Artifacts (`gear/recipe/*`)** | **0** | **14** | **14** | Guardian boss drops (`legendary_bamboo_hollows` → `legendary_unwritten_edge`) |
| **Spirit Pets (`items/pet/*`)** | **0** | **13** | **13** | 13 life-skill companion beasts |
| **Crops & Seeds (`items/crop/*`)** | **3 legacy** | **13** | **16** | `grass`, `lotus`, `orchid` exist; **Seeds auto-reuse Crop icons** |
| **Scrolls & Pills** | **12 legacy** | **36** | **48** | `17` missing scrolls + `19` missing pills |
| **Dishes / Materials / Tools** | **17 legacy** | **181** | **198** | `36` dishes + `85` materials + `60` tools (6 skills × 10 tiers) |
| **Hunting-Grounds Creatures** | **0** | **140** | **140** | 14 zones × 10 (`14` Guardians, `14` Elites, `112` common zone mobs) |

---

## 2. How the 5 Female Poses & 3 Male Poses Work in the Game

### Array Indexing Rule (`src/data/companionIllustrations.ts`)
`resolveConversationMoodIllustration` cycles across unlocked poses (`[0..4]`) and expects:
- **`[0]` Normal (`Courtyard`):** Daily sect/sovereign attire, canonical weapon/item, composed first-impression expression.
- **`[1]` Fancy (`Pavilion`):** Ornate silk parlor gown, warm lantern/tea/scroll/instrument setting, poised elegance.
- **`[2]` Flirty / Confident Action (`Sect Craft` / `Flirty`):** Dynamic/alluring pose rooted in her canon lore & `spicyQuirk` — leaning across a ledger or anvil, playing pipa on lap, teasing over steam/wine, smirking with blade/talisman/tails.
- **`[3]` Bashful / Tender (`Evening Glow` / `Bashful`):** Guard softened in moonlight — loosened outer robe/hairpin, warm blush, caught off-guard shyness or tender vulnerability authentic to her character (e.g., stiff frozen saintess blushing scarlet to her ears; proud warlord pausing mid-spar; quiet scholar missing a flute note).
- **`[4]` Sexy in Lingerie (`Candlelit Silk`):** Authentic, unapologetically sensual adult-romance boudoir lingerie in warm amber candlelight — fitted two-piece embroidered silk & lace *dudou* halter / plunging satin corset-camisole paired with tie-side silk briefs or slit thigh-high silk stockings, **bare midriff, bare shoulders, and bare thighs**, lounging or leaning provocatively on silk bedding/cushions with loose tousled hair, flushed skin, and half-lidded seductive gaze. **STRICTLY NO** full-length dresses, wrapped bathrobes, armor, or teacups/props hiding the body (sheer silk gauze, if present, stays open off the elbows/hips). *(Non-explicit — no exposed genitalia/nipples — so it fits the game's steamy fade-to-black romance tone cleanly.)*

> **CRITICAL Ordering & Spice Audit Notes:**  
> 1. **Ordering:** Most 3-pose women currently have `[0: Base, 1: Fancy/Pavilion, 2: Lingerie]`, and `lengshuang` has `[0: Base, 1: Lingerie]`. When adding **Flirty (`[2]`)** and **Bashful (`[3]`)**, move Lingerie to **index `[4]`** so `[0, 1, 2, 3, 4]` escalates properly in conversations!  
> 2. **PG-13 Lingerie Replacement Queue:** Several earlier `"lingerie"` portraits (e.g. `lengshuang_lingerie_alt2`, `yunxi_lingerie_alt2`, `linyue_candlelight_alt4`, `qingxue_candlelight_alt4`, `zhaolinyu_lingerie_alt2` — which look like floor-length gowns or covered bathrobes holding teacups/fans) should be **upgraded/replaced** using the new Sensual Boudoir Lingerie template once all 31 women hit 5/5!

### Male Pose Structure (`[0..2]`)
- **`[0]` Normal (`Courtyard`):** Signature daily robe/armor.
- **`[1]` Off-Duty (`Pavilion`):** Tavern/courtyard wine, Go board, tactical fan, herbal folio, quiet brotherhood.
- **`[2]` Martial (`Martial Poise`):** Drawn sword/spear/halberd/shield/star-array in battle stance.

### Style, Proportions & Visual Reference Sheet (`/public/assets/aistudio/`)
**Rendering Style Lock (Keep Existing Drawn Art Style):** Keep the **exact hand-drawn / painted *xianxia guofeng* ink-and-mineral illustration style** of our existing companion portraits (refined semi-realistic ink linework, painterly silk shading, atmospheric brush lighting — **NEVER** switch to glossy 3D CGI!).  
**What to Integrate from the 9 Samples:** Borrow **ONLY** their **confident hourglass proportions** (tapered waist, full bust, bare midriff/collarbone, shapely hips & legs), **alluring poses**, **sultry/teasing sexiness**, and **fitted/revealing silk & gold-filigree outfit or lingerie cuts**, rendered seamlessly in our painted *guofeng* draw style:

| Reference File (`public/assets/aistudio/...`) | Role in Prompting | Poses, Proportions & Clothing Cuts to Borrow (Render in our Drawn *Guofeng* Style; DO NOT copy 3D CG shading, face, or elf ears) |
|---|---|---|
| `IMG_5bacdf33-6351-4dae-83e2-025c3fc73611_173756c5.jpg` | **`[0]` Normal / `[1]` Fancy** *(Bold / Demoness / Crimson)* | Fitted crimson-and-gold filigree bodice, plunging neckline, dramatic hip-high side slit revealing bare upper thigh, flowing waist ribbons & confident curvy stance. |
| `images__3__f76412f5.jpeg` | **`[0]` Normal / `[1]` Fancy** *(Righteous / Ice / Mist)* | Ethereal pale-blue sheer-sleeve dress with plunging lace bodice, translucent waist drape, dual hip-high leg slits showing shapely legs & strapped sandals. |
| `images__4__643acc21.jpeg` | **`[2]` Flirty** *(Arms-Raised S-Curve)* | Playful S-curve silhouette with both arms lifted behind head, wind-swept hair, plunging silver-white chiffon bodice, cinched waist & full curves. |
| `IMG_57817633-4b20-4d35-97d9-8bdfe7387c46_3295e70b.jpg` | **`[2]` Flirty** *(Off-Shoulder Lean)* | Off-shoulder sheer frost-silk sleeve slipping down bare arm, deep neckline, parted thigh-slit skirt leaning lightly against stone ledge, coy over-shoulder glance. |
| `wang-liang-1_2b6508b8.jpg` | **`[2]` Flirty / `[1]` Fancy** *(Painterly Chamber)* | Leaning languidly across lacquered parlor seat amid drifting petals & scrolls, crimson-gold fitted bodice & high-slit leg reveal, warm inviting smile. |
| `images__7__b3e95ec6.jpeg` | **`[4]` Sexy Lingerie / `[2]` Flirty** *(Kneeling Boudoir)* | Kneeling forward on crimson brocade bedding with hands pressed softly down, open teal-blue sheer silk outer sleeves parting off shoulders, deep plunging crimson-gold bustier & bare thighs with intense smoldering gaze. |
| `IMG_56aed257-b28c-459b-bceb-19b19c4579d5_0c4e6868.jpg` | **`[4]` Sexy Lingerie** *(White & Gold Silk)* | Sculpted ivory-and-gold filigree balconette bra, sheer low-slung hip scarf exposing bare waist & navel, ornate bracers, white thigh-high silk stockings with gold garter trim. |
| `IMG_e4d8a014-844a-46cc-b7f1-906b6a1bb143_d06a678b.jpg` | **`[4]` Sexy Lingerie** *(Crimson & Gold Filigree)* | Gold-sculpted crimson filigree two-piece lingerie, low-cut waist chain & hip-slit silk loin-drape revealing full toned midriff, sheer shoulder capelet. |
| `images__8__a568e116.jpeg` | **`[4]` Sexy Lingerie** *(Emerald & Gold)* | Dark-emerald & gold filigree two-piece corset-bra and matching low-cut briefs, bare waist/navel/hips, sheer trailing silk drape & glowing qi aura. |

> **Reference-Passing Workflow:** When generating alternates or upgrades, attach **(1)** her existing base portrait *(lock her drawn/painted guofeng art style, ink linework, face, eyes, hair, scars, canon age)* **+** **(2)** one matching reference from the table above *(for pose, curvy hourglass body shape, sexiness, and revealing silk/lingerie outfit cut)*, and explicitly instruct: *"Match Reference 1's exact hand-drawn xianxia ink-and-mineral painted art style, face, hair, human ears, and canon age; use Reference 2 strictly as a pose, curvy hourglass body-proportion, and silk/lingerie clothing-cut guide (do NOT switch to 3D CGI)."*

---

## 3. Complete 41-Companion Canon Lore, Age & Maturity Audit (`docs/STORY_BIBLE.md`)

All new portraits MUST preserve the character's base likeness (pass base portrait as reference) and honor canon age, `maturity` (`young` / `prime` / `mature` / `ancient`), and rewritten Story Bible traits:

### A. Early Sect Arrivals (Ch. 1–3)
| ID | Name | Canon Age / Maturity | Current | Needs | Canon Visual & Personality Brief for Remaining Poses |
|---|---|---|---:|---|---|
| `linyue` | **Lin Yue** | 19 · `young` (adult) | **5/5** | ✅ Done | Gentle lotus healer, Lin Feng's luck anchor. |
| `waner` | **Ye Wan'er** | 24 · `young` | **5/5** | ✅ Done | Crimson Moon shadow tactician, plum wine, sly smirk. |
| `qingxue` | **Su Qingxue** | 22 · `young` | **5/5** | ✅ Done | Azure Peak frost sword saintess, snowy composure. |
| `shenlian` | **Shen Lian** | Looks late 30s (140) · `mature` | **5/5** | ✅ Done | Exiled Grand Apothecary; already updated to mature portrait. |
| `ruoxi` | **Bai Ruoxi** | 23 · `young` | **5/5** | ✅ Done | Frostveil blade duelist, fierce eye contact. |
| `qingcheng` | **Gu Qingcheng** | 34 · `prime` (mature) | **5/5** | ✅ Done | Former imperial concubine-designate turned spymaster; updated to mature portrait. |
| `sutang` | **Su Tang** | 20 · `young` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Tea-terrace maid & gossip scout. **Flirty:** leaning close pouring spiced osmanthus tea over your sleeve with wide innocent/knowing eyes. **Bashful:** hugging tea tray & ribbons blushing after being teased back. |
| `luchen` | **Lu Chen** | 22 (m) · `young` | **1/3** | **Pavilion `[1]`, Martial `[2]`** | Earnest Azure Cloud orthodox swordsman. **Pavilion:** clear spring wine & sword-errant stories. **Martial:** dawn Azure Cloud sword sweep. |
| `hanfeng` | **Han Feng** | 45 (m) · `mature` | **1/3** | **Pavilion `[1]`, Martial `[2]`** | Disgraced 45yo imperial guard w/ giant crimson wine gourd. Base fits well. **Pavilion:** roasting beast ribs & tapping gourd. **Martial:** iron-body bare-knuckle brawl stance. |

### B. Azure Mist, Crimson Gorge & Jade Metropolis (Ch. 2–4)
| ID | Name | Canon Age / Maturity | Current | Needs | Canon Visual & Personality Brief for Remaining Poses |
|---|---|---|---:|---|---|
| `yunxi` | **Fairy Yun Xi** | Looks 26 (120) · `mature` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Azure Mist domain saintess; misty lotus regent. **Flirty:** drifting cloud-silk closing in around her smiling serenely. **Bashful:** pearl-veiled saintess flustered looking aside by evening spring. |
| `mingyue` | **Ming Yue** | 27 · `prime` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Crimson Gorge pipa songstress & sonic illusionist. **Flirty:** draped teasingly with jade pipa & pear wine cup on moonlit cushion. **Bashful:** fingertips frozen on strings, eyes lowered warmly in lantern light. |
| `huaqian` | **Hua Qian** | 28 · `prime` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Blood-Lotus assassin who "tries again" nightly. **Flirty:** perched playfully on rafters with oiled dagger & plum-blossom wink. **Bashful:** unmasked in moonlight clutching loose collar, caught mid-ambush gently. |
| `xiewuyou` | **Xie Wuyou** | 38 (m) · `prime` (late 30s) | **1/3** | **Pavilion `[1]`, Martial `[2]`** | Disgraced 38yo Grand Secretary, obsidian fan schemer. *(Age slightly sharper late-30s than base!)* **Pavilion:** oolong & weiqi trap over midnight ledgers. **Martial:** black silk robes swirling with razor fan-wind. |
| `chilian` | **Demoness Chi Lian** | Looks 25 (300) · `mature` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Crimson Gorge hot-spring demoness; bold & commanding. **Flirty:** lounging at crimson lotus spring edge beckoning with curved crimson nail & wine cup. **Bashful:** rare unguarded softness in steam when someone genuinely sees past her demon mask. |
| `zhaolinyu` | **Zhao Linyu** | 29 · `prime` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Golden Vault auction heiress. **Flirty:** gold abacus poised, assessing smile in gold-thread silk. **Bashful:** caught off-guard behind velvet curtain when outbid on her own terms, soft crimson blush. |
| `liuqing` | **Liu Qing** | 31 · `prime` (early 30s) | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Jade Pavilion's silk-lantern courtesan who bought her own freedom. Keep poise of a 31yo sovereign of the room! **Flirty:** trailing silk & smoke by red lantern screen, half-turned come-hither glance. **Bashful:** quiet dawn chamber without painted facade, holding tea softly. |
| `baizhan` | **Bai Zhan** | 33 (m) · `prime` | **1/3** | **Pavilion `[1]`, Martial `[2]`** | Frontier caravan spear captain. Base fits well. **Pavilion:** resting beside camp lantern cleaning gilded spear. **Martial:** windswept mountain pass spear charge. |
| `fengzhi` | **Princess Feng Zhi** | 27 · `prime` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Exiled Jade Metropolis sovereign, Weiqi mind. **Flirty:** golden hairpin half-loose beside celestial star maps & imperial seal, daring glance. **Bashful:** guarded exile softened in dusk pavilion holding jade piece. |

### C. Bamboo Sanctuary & Frostveil Domain (Ch. 5–6)
| ID | Name | Canon Age / Maturity | Current | Needs | Canon Visual & Personality Brief for Remaining Poses |
|---|---|---|---:|---|---|
| `yaoling` | **Yao Ling** | **Looks 21** (300) · `ancient` (herb spirit) | **3/5** *(+Base Watch)* | **Flirty `[2]`, Bashful `[3]`** *(+optional adult-21 base polish)* | **WATCHOUT:** Existing base portrait reads ~17–18; `STORY_BIBLE` specifies adult **looks 21 · 300-year-old herb spirit**. Render all new variants clearly **21–23 adult proportions** (and polish base if needed!): emerald-lotus fairy, herb baskets, sparkling curious gaze, bright blush to tips of ears. **Flirty:** mixing glowing salves leaning playfully close. **Bashful:** holding dew-kissed ginseng flower, pink-cheeked & earnest. |
| `xiuyin` | **Xiu Yin** | 25 · `young` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Formation scholar & bamboo flute mystic. **Flirty:** tracing glowing emerald array sigils with quiet coy confidence. **Bashful:** lowering bamboo flute nervously, sleeve pulled tight, rosy ears. |
| `guwen` | **Gu Wen** | 41 (m) · `mature` | **1/3** | **Pavilion `[1]`, Martial `[2]`** | Principled 41yo Emerald Cauldron field medic; already has mature base. **Pavilion:** annotating handwritten herbal folios over emerald cauldron flame. **Martial:** silver acupuncture needles & medicinal qi aura. |
| `xuanji` | **Matron Xuan Ji** | Looks 35 (230) · `mature` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Widowed matriarch of Sanctuary hot springs; base already nails refined mid-30s warmth! **Flirty:** loose emerald silk lounging by spirit spring offering warm peach/wine with amused eyes. **Bashful:** serene widow touched by unexpected candor, holding lotus fan near cheek. |
| `qinshuang` | **Qin Shuang** | 21 · `young` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Frostveil thunder-sabre duel-addict. **Flirty:** resting crackling sabre across shoulder, fierce playful grin challenging a spar. **Bashful:** turning scarlet clutching sabre hilt stiffly when praised tenderly. |
| `yingxue` | **Ying Xue** | 26 · `prime` | **2/5** *(URGENT)* | **Flirty `[2]`, Bashful `[3]`, Lingerie `[4]`** | Fur-cloaked tomb tracker & winter-plum scout. **Flirty:** heavy wolf-fur cloak shrugged off one shoulder indoors by warm brazier. **Bashful:** huddled close holding mulled wine mug, cool face flushing in hearthlight. **Lingerie `[4]`:** white-plum silk *dudou* & sheer snow-silk robe by warm hearth. |
| `yanfeiyan` | **Yan Feiyan** | 40 (m) · `mature` | **1/3** | **Pavilion `[1]`, Martial `[2]`** *(+age up!)* | **WATCHOUT:** Canon is a **starved-out, iron-disciplined 40yo Northern Legion Marshal**; older base reads ~27 with bright fire. Render alts unmistakably **40yo gaunt scarred veteran**: **Pavilion:** scarred veteran by camp brazier hoarding ration bun & map. **Martial:** weathered blackened northern iron armor & halberd/spear in snowstorm. |
| `lengshuang` | **Queen Leng Shuang** | 32 · `prime` (early 30s) | **2/5** *(URGENT)* | **Fancy `[1]`, Flirty `[2]`, Bashful `[3]`** *(Lingerie already exists → shift to `[4]`!)* | 32yo Frostveil Snow Sovereign; regal & sharp. **Fancy `[1]`:** Frostveil throne tea hall in royal sapphire-ice brocade & snow crown. **Flirty `[2]`:** frost-crystal sceptre/fan poised, cool sovereign teasing challenge. **Bashful `[3]`:** removing one ice gauntlet privately in firelit hall, proud blush warming her pale cheeks. |

### D. Ashen Wastes & Velvet Abyss (Ch. 7–8)
| ID | Name | Canon Age / Maturity | Current | Needs | Canon Visual & Personality Brief for Remaining Poses |
|---|---|---|---:|---|---|
| `duguxue` | **Dugu Xue** | 30 · `prime` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | 30yo scarred Dugu Sword Tomb berserker. Preserve cheek scar & crimson blade! **Flirty:** pinning sword point beside wall after spar, fierce thrilled grin. **Bashful:** wiping sweat from throat with crimson-stained bandage, guarded & flustered. |
| `yanming` | **Yan Ming** | 36 · `prime` (mature) | **3/5** | **Flirty `[2]`, Bashful `[3]`** | 36yo Volcanic Furnace smith; already has mature portrait. **Flirty:** forge apron off one shoulder beside glowing anvil, holding spiced ale with brazen teaser smile. **Bashful:** soot-smudged cheek looking down silently over the forbidden half-forged halberd. |
| `tieshan` | **Tie Shan** | 50 (m) · `mature` | **1/3** | **Pavilion `[1]`, Martial `[2]`** | 50yo bearded scarred Iron Mountain Shield General; base already nails it! **Pavilion:** quiet dawn watch beside iron shield & camp stew pot. **Martial:** towering bastion bracing heavy iron shield in volcanic ashstorm. |
| `fengling` | **War-Queen Feng Ling** | 35 · `prime` (mature) | **1/5** *(URGENT)* | **Fancy `[1]`, Flirty `[2]`, Bashful `[3]`, Lingerie `[4]`** | 35yo scarred camp-follower War-Queen of Twelve Banners; mature base already fits! **Fancy `[1]`:** crimson-gold command banner robe pouring molten spirit wine. **Flirty `[2]`:** war-pauldron unbuckled inside tent over tiger pelt, boisterous arm-wrestle challenge smirk. **Bashful `[3]`:** alone at midnight armor off, counting dog-tags/ledgers with rare soft vulnerability. **Lingerie `[4]`:** scarred shoulder bare in crimson-gold embroidered *dudou* & sheer war-tent silk under embers. |
| `meiying` | **Mei Ying** | Looks 24 (900) · `ancient` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | 900yo nine-tails fox enchantress ("wears nine tails, owns one"). **Flirty:** glowing violet fox-fire lanterns, playful illusion tails fanning out with wicked pout. **Bashful:** caught red-handed as illusions fizzle, clutching single real tail close with flushed pouting glare. |
| `shuyao` | **Shu Yao** | Died at 26 (400y ghost) · `ancient` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Pale silver-lantern ghost bride in wedding veil. **Flirty:** drifting through mist with eerie tender smile & soul-lantern touching your sleeve. **Bashful:** lifting sheer bridal veil shyly in warm rain-lit library, pale cheeks tinged faint rose. |
| `yanluo` | **Yan Luo** | Looks 40 (300, m) · `ancient` | **1/3** | **Pavilion `[1]`, Martial `[2]`** *(+verify distinct mature face)* | 300yo (looks 40) Velvet Abyss executioner with spotless ledger & sharpening stone. **Pavilion:** Abyss blood-wine cup & precise calligraphy ledger in obsidian hall. **Martial:** massive abyssal executioner blade dripping shadow-ink. |
| `yemo` | **Empress Ye Mo** | Looks 30s (1,200) · `ancient` | **1/5** *(URGENT)* | **Fancy `[1]`, Flirty `[2]`, Bashful `[3]`, Lingerie `[4]`** | 1,200yo (looks 30s) Empress of the Velvet Abyss; mature base already fits! **Fancy `[1]`:** black-glass throne hall in obsidian silk & black orchid crown. **Flirty `[2]`:** gilded nail lifting unseen chin beside ivory tally tablet, decadent sovereign smirk. **Bashful `[3]`:** alone beside reconstructed Weiqi board in loosened dark silk, genuinely surprised & softened. **Lingerie `[4]`:** black-and-violet embroidered silk *dudou* & sheer obsidian negligee under purple candle glow. |

### E. Upper Citadel, Starfall Court & Crimson Eclipse (Ch. 9–12)
| ID | Name | Canon Age / Maturity | Current | Needs | Canon Visual & Personality Brief for Remaining Poses |
|---|---|---|---:|---|---|
| `shenyi` | **Shen Yi** | 25 · `young` | **1/5** *(URGENT)* | **Fancy `[1]`, Flirty `[2]`, Bashful `[3]`, Lingerie `[4]`** | Purest silver-haired Nine-Heavens Sword Fairy. **Fancy `[1]`:** white-and-gold celestial court ceremony tea with cranes. **Flirty `[2]`:** poised airborne on flying sword among cloud-sea with rare daring bright glance. **Bashful `[3]`:** ribbon untied, bowing stiffly with flustered formal poise before a kiss. **Lingerie `[4]`:** snow-white & pale gold embroidered silk *dudou* & sheer celestial gauze in warm candlelight. |
| `qingmo` | **Qing Mo** | Looks 30 (600) · `ancient` | **1/5** *(URGENT)* | **Fancy `[1]`, Flirty `[2]`, Bashful `[3]`, Lingerie `[4]`** | Looks 30 aristocrat chronicler of Upper Court Annals. **Fancy `[1]`:** beside ancient inkstone & bound Imperial Annals in black-gold silk. **Flirty `[2]`:** holding calligraphy brush with sly footnoted-wit smirk, painting tiny ink lotuses. **Bashful `[3]`:** standing in loosened scholar robe over open annals, caught flustered mid-debate. **Lingerie `[4]`:** black-silk gold-crane embroidered *dudou* & sheer gauze with faint ink-lotus motifs on wrist in warm lamp light. |
| `lingxiao` | **Ling Xiao** | Looks 30 (200, m) · `mature` | **1/3** | **Pavilion `[1]`, Martial `[2]`** | Looks 30 Cloud Legions marshal & Go player. **Pavilion:** calm veteran officer in plain white robe over Go board at dusk. **Martial:** full gold-and-white celestial armor wielding starsteel halberd amid clouds. |
| `moqing` | **Mo Qing** | Looks 50 (700, m) · `ancient` | **1/3** | **Pavilion `[1]`, Martial `[2]`** | Looks 50 **blindfolded** star-oracle; already updated to mature portrait. **ALWAYS keep black silk blindfold**. **Pavilion:** tapping Go stones/star charts with serene sage smile over midnight tea. **Martial:** blindfolded sage standing beneath brass astrolabe & swirling starlight. |
| `huaqing` | **Empress Hua Qing** | Looks 40 (3,000) · `ancient` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Looks 40 proud Cloud Throne Empress; already updated to mature portrait. **Flirty `[2]`:** lounging imperial robes dismissing guards with one jeweled finger, dry amused smirk. **Bashful `[3]`:** stripped of crown jewels in quiet moonlit terrace holding plain celestial nectar cup, unguarded longing. |
| `xinglan` | **Saintess Xing Lan** | Looks 22 (500, eternal maiden) · `ancient` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Frozen at 22 for 500y Starfall oracle; cold until thawed. **Flirty `[2]`:** surrounded by floating starlight script scrolls, wry knowing half-smile leaning forward. **Bashful `[3]`:** caught genuinely surprised mid-sentence for once in five centuries, eyes wide & warm blush. |
| `chiyue` | **Matriarch Chi Yue** | Looks 40s (30,000) · `ancient` | **3/5** | **Flirty `[2]`, Bashful `[3]`** | Looks 40s Apex Matriarch who tore the sky; already updated to mature portrait. **Flirty `[2]`:** draped lazily across crimson eclipse throne holding forbidden elixir chalice, sharp amused grin. **Bashful `[3]`:** rare quiet nostalgia looking at broken eclipse sky under red moon, unarmored dark silk & softer eyes. |

---

## 4. Remaining Non-Character Art Queues

### A. 8 Missing Sect Building Plates (`16:9` in `src/data/buildingIllustrations.ts`)
1. `scripture_tower` Stage 1 — *Restored Archive Pavilion (Lv.1–3)*
2. `scripture_tower` Stage 2 — *Imperial Celestial Library (Lv.4+)*
3. `martial_arena` Stage 0 — *Weathered Dueling Stones (Lv.0 Ruins)*
4. `jade_pavilion` Stage 0 — *Faded Cliffside Pavilion (Lv.0 Ruins)*
5. `shadow_hall` Stage 0 — *Mist-Shrouded Watchtower (Lv.0 Ruins)*
6. `shadow_hall` Stage 2 — *Obsidian Moon Sanctum (Lv.4+)*
7. `talisman_pavilion` Stage 1 — *Restored Rune Workshop (Lv.1–3)*
8. `talisman_pavilion` Stage 2 — *Imperial Ward Sanctum (Lv.4+)*

### B. Track B Auto-Wired Drop-Ins (`src/art/gemini/` & `docs/ART_GUIDE.md`)
- **Zones (`zones/*.svg`):** **14 / 14 ✅ Complete**
- **Gear Slots (`gear/slot/<slot>`):** **8 missing** (`offhand`, `head`, `cape`, `hands`, `belt`, `legs`, `feet`, `ring`; keep existing painted `weapon`, `armor`, `treasure`)
- **Legendary Guardian Drops (`gear/recipe/legendary_<zone>`):** **14 missing** (`legendary_bamboo_hollows` → `legendary_unwritten_edge`)
- **Spirit Pets (`items/pet/<id>`):** **13 missing** (`pet_meditation` → `pet_cooking`)
- **Crops & Herbs (`items/crop/<key>`):** **13 missing** (`ginseng` → `chaoslotus` — **Seeds reuse these automatically!**)
- **Scrolls (`items/scroll/<key>`):** **17 missing** (`gatherWard` → `unwrittenEdict`)
- **Pills (`items/pill/<key>`):** **19 missing** (`gatheringPill` → `chaosLotusPill`)
- **Dishes (`items/dish/<id>`):** **36 missing** (`grilled_minnow` → `unwritten_banquet`)
- **Materials (`items/resource/<key>`):** **85 missing** (`mistfox_fang` → `celestial_venison`)
- **Tools (`items/tool/<id>`):** **60 missing** (`6 skills × 10 tiers`)
- **Creatures (`creatures/<id>`):** **140 missing** (`14 zones × 10`: 14 Guardians, 14 Elites, 112 zone mobs — **face LEFT, clean transparent cutout `.webp`/`.png` over `ink-mountains.webp` in `HuntStage.tsx`**)

---

## 5. Locked-In Prompt Templates

### Track A1 — Companion Portraits (`3:4`, Pass Reference Base + Pose/Outfit Ref)
```text
Classical xianxia guofeng digital ink-and-mineral painted character illustration, 3:4 vertical framing (thigh-up / three-quarter body). Keep the EXACT hand-drawn painterly ink-line and mineral-silk illustration style, face, eye color, hair color, beauty marks/scars, human ears, and canon age/maturity from Reference 1 (no 3D CGI render). Use Reference 2 strictly as a guide for the alluring pose, curvy hourglass body proportions (narrow waist, full bust, shapely hips/legs), and fitted silk tailoring with ornate gold filigree, plunging neckline, and high side slits. Atmospheric lighting, no text, no seals, no modern elements.
Character & Age: <Name, canon age/maturity cues, signature props>
Pose & Mood (<Normal | Fancy | Flirty | Bashful>): <Exact wardrobe & expression brief>
```

### Track A2 — Pose `[4]` Sensual Boudoir Lingerie (`3:4`, Pass Reference Base + Lingerie Ref)
```text
Classical xianxia guofeng digital ink-and-mineral painted boudoir character illustration, 3:4 vertical framing (thigh-up / reclining or seated three-quarter body). Keep the EXACT hand-drawn painterly ink-line and mineral-silk illustration style, face, eye color, hair color, scars/beauty marks, human ears, and canon adult age from Reference 1 (no 3D CGI render). Use Reference 2 strictly for the seductive two-piece filigree lingerie cut, alluring pose, and curvy hourglass proportions.
Wardrobe: Unmistakably seductive two-piece embroidered silk & sculpted gold-filigree xianxia lingerie — a low-cut filigree balconette / halter dudou bra paired with matching low-slung filigree briefs/hip-chain and thigh-high silk stockings with gold garters, leaving bare collarbone, bare shoulders, full bare midriff/navel, and bare thighs/hips clearly visible (optional sheer translucent gauze scarf pushed completely open off the elbows/hips, NEVER a full gown, bathrobe, or covered skirt).
Pose & Lighting: Reclining or leaning provocatively across plush silk cushions on a carved bedstead in warm golden candlelight, tousled hair spilling over bare shoulders, flushed cheeks, parted crimson lips, half-lidded sultry gaze directly at the viewer. No teacups, fans, or props hiding her figure; non-explicit tasteful glamour. No text, no seals.
Character & Age: <Name, canon adult age/maturity, signature color palette>
```

### Track B1 — Items, Gear, Pets & Crops (`1:1` Rice Paper *Gongbi*)
*Matches `item_spirit_sword_1794996998520.jpg` & `item_dao_vestments_1794996998059.jpg`.*
```text
Fine-brush Chinese gongbi ink-and-watercolor illustration centered cleanly on warm cream fibrous rice paper (#f6f1e4), matching traditional hand-painted xianxia artifact art: delicate dark ink linework, translucent mineral washes, burnished gold-filigree (#c9a227) and sparse vermilion (#b4322a) or jade (#3f7d63) accents, soft qi wisps. Single centered subject with 10% empty paper margin around all edges so nothing is cropped. No text, no calligraphy, no red seals, no frame, no borders, no 3D render.
Subject: <Name & description from docs/ART_GUIDE.md>
```

### Track B2 — Hunting-Grounds Creatures (`1:1` Left-Facing *Gongbi* Cutout)
*Matches the crisp fine-ink outlines & mineral-watercolor washes of `item_spirit_sword_1794996998520.jpg` & `item_jade_lotus_1794996992006.jpg`, isolated cleanly for `HuntStage.tsx`.*
```text
Fine-brush Chinese gongbi ink-and-mineral-watercolor xianxia creature illustration isolated cleanly on a pure plain white background (for transparent cutout), matching the crisp dark ink linework, luminous translucent mineral color washes, subtle qi wisps, burnished gold (#c9a227) highlights, and vermilion (#b4322a) or jade (#3f7d63) accents of our existing herb and spirit-sword art. Facing LEFT in three-quarter or side profile toward the left edge, feet or base grounded toward lower center, dramatic clear silhouette readable at 70px. No background scenery, no paper texture, no text, no seals, no frame, no 3D render.
Subject: <Creature name, kind & lore from docs/ART_GUIDE.md>
```

---

## 6. Daily Execution Schedule (~30 Renders/Day)

### Week 1 — Complete All Companions (Women 5/5, Men 3/3), Buildings, Gear & Key Beasts
- **Day 1 — Finish All 6 Incomplete Women + All 8 Sect Buildings (~30 renders):**
  - `yingxue` (`Flirty`, `Bashful`, `Lingerie` = 3)
  - `lengshuang` (`Fancy`, `Flirty`, `Bashful` = 3)
  - `fengling`, `yemo`, `shenyi`, `qingmo` (`Fancy`, `Flirty`, `Bashful`, `Lingerie` = 16)
  - All **8** missing Sect Building `16:9` plates (`33/33` buildings done!)
- **Day 2 — All 10 Men to 3/3 + First 5 Female Upgrades to 5/5 (~30 renders):**
  - All **20** Male Alternates (`[1] Pavilion` + `[2] Martial` across `luchen` → `moqing`, aging `yanfeiyan` cleanly to 40 & `xiewuyou` to 38, keeping `moqing` blindfolded) → **All 10 Men Complete (30/30)!**
  - First **5 women** from `3/5 → 5/5` (`Flirty` + `Bashful` = 10 renders): `sutang`, `yunxi`, `mingyue`, `huaqian`, `chilian` *(move their existing Lingerie to index `[4]`!)*.
- **Day 3 — Finish Remaining 14 Women to 5/5 (~28 renders):**
  - Remaining **14 women** (`Flirty` + `Bashful` = 28 renders): `zhaolinyu`, `liuqing`, `fengzhi`, `yaoling` *(adult 21+!)*, `xiuyin`, `xuanji`, `qinshuang`, `duguxue`, `yanming`, `meiying`, `shuyao`, `huaqing`, `xinglan`, `chiyue` → **ALL 31 Women Complete (`155/155`) & ALL 41 Companions Complete (`185/185`)!**
- **Day 4 — Gear Slots, Guardian Legendaries & Spirit Pets (~35 renders or split Day 4–5):**
  - **8** missing Gear Slots (`offhand` → `ring`)
  - **14** Legendary Guardian Drops (`gear/recipe/legendary_*`)
  - **13** Spirit Pets (`pet_meditation` → `pet_cooking`)
- **Day 5 — All 13 Crops/Seeds + First 18 Zone Guardians & Elites (~31 renders):**
  - **13** missing Crops (`ginseng` → `chaoslotus`, automatically lighting up all 13 Seeds!)
  - Zones 1–9 **Guardians & Elites** (`18` boss creatures, converted to clean transparent `.webp` cutouts)
- **Day 6 — Remaining 10 Guardians & Elites + Zones 1–3 Mobs (~34 renders):**
  - Zones 10–14 **Guardians & Elites** (`10` boss creatures — all 28 bosses/elites complete!)
  - Zones 1–3 common mobs (`24`: `bamboo_hollows`, `misty_thickets`, `ironback_ravine`)
- **Day 7 — Mid-Game Hunting Zones Mobs (~32 renders):**
  - Zones 4–7 common mobs (`32`: `lotus_marshes`, `coldiron_caverns`, `frostveil_steppe`, `ashen_wastes`)

### Week 2 — Remaining Creatures & Full Item Catalog (`25–32` renders/day)
- **Day 8:** Zones 8–11 common mobs (`32`: `wyrm_trench`, `abyss_underways`, `roc_peaks`, `cloud_sea`)
- **Day 9:** Zones 12–14 common mobs (`24`: `starfall_ruins`, `relic_ruins`, `unwritten_edge`) → **140/140 Creatures Complete!** + First `8` Scrolls
- **Day 10:** Remaining `9` Scrolls + All `19` Pills (`28` renders)
- **Day 11:** All `36` Cooked Dishes (`36` renders — split if quota caps at ~30)
- **Day 12–14:** Remaining `85` Materials + Priority Tools (`60`)

---

## 7. End-of-Batch Verification Routine
1. Run `npx tsx scripts/art-manifest.ts` to auto-update checkmarks in `docs/ART_GUIDE.md`.
2. Ensure every updated woman's `COMPANION_ART_SETS` array has **5 entries** with Lingerie at index `4` (`[Normal, Fancy, Flirty, Bashful, Lingerie]`) and every man has **3 entries**.
3. Run `npm run lint` + `npm run build` and spot-check rendered cards in browser (`34–70px` items, `132px` hunt stage transparent cutouts, `3:4` portrait cards).
