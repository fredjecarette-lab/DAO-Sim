# Sovereign of the Fated Dao — Story Bible

The single source of truth for story, lore, cast and tone. Every story beat, companion text,
dispatch and scene must agree with this file. Inspired by the *villain-protagonist* xianxia
genre (the "fated villain" who knows Heaven's plot), but **the world, plot and cast are
original** — do not use names, characters or plot points from any existing novel or manhwa.

---

## 1. Premise

Ten thousand years ago **Sovereign Mo Xuanye** founded **Cloudpeak Sect** and became the
first cultivator to *see* the **Heavenly Script** (天書) — the hidden story the Heavenly Dao
writes for every era. In each era Heaven chooses **Sons of Destiny** (天命之子): young
geniuses showered with luck (ancient spirits in rings, hidden bloodlines, treasure-falls,
miraculous survivals). Their fortune is fed by **villains** — people the Script casts to
humiliate, oppose and finally die to them, so that the Son of Destiny rises.

Mo Xuanye refused his role. The Script answered with a **Correction**: his disciples were
turned against him, Cloudpeak burned, and his name was erased from history.

The player is Mo Xuanye **reborn** (the name is fixed: the story addresses him as Mo Xuanye or Xuanye) in a weak
mortal body among the ruins of Cloudpeak, with fragments of memory and one gift:
**Fate Sight** — he sees people's **fate threads** (gold = Heaven-favoured, red = bound to
a Son of Destiny, grey = ordinary, black = marked for Correction, violet = unwritten: a person who has turned from
the Script's part to his side, `game/unwritten.ts`). He can see that this
era's Script once again casts **him** as the villain.

The game's question: *what will you do with the Script?*
- **Immortal path** — prove that a "villain" can protect what heroes abandon; free people
  from their scripted fates.
- **Heavenly Demon path** — harvest the destiny of the Sons of Destiny and devour Heaven.
- **Fated Villain path** — wear the saint's mask and play the Script better than its
  author: let the heroes walk into the traps they were meant to set for you.

All three are valid, sympathetic choices. Alignment changes how scenes play out and how
companions react; it never makes the story incoherent.

**Fate Harvest.** When a Son of Destiny is defeated, outwitted or redeemed, part of his
borrowed luck snaps free. The player can *harvest* it (Demon), *release* it back to the
world (Immortal), or *redirect* it to an ally (Villain). This is how the story explains
sudden leaps in the sect's fortune.

**Corrections.** Whenever the player strays from the Script, Heaven pushes back: odd
tribulations, coincidences, envoys, "accidents". Major realm breakthroughs are where the
Script pushes hardest (this is the in-world reason for Heart Demons and tribulations).

## 2. Tone & writing rules

- **Voice:** wuxia/xianxia prose, vivid but readable. Short paragraphs. Each character has
  a distinct voice (see cast). Wit and menace over purple prose. No modern slang.
- **Romance (adult game):** a deep, spicy dating-sim layer. Characters may be openly
  seductive, teasing, possessive and naughty; banter can be bold and full of innuendo;
  intimate scenes are steamy — desire, tension, touch, undressing, the morning after — but
  cut away at the most explicit moment (`isFadeToBlack`) instead of describing sex graphically.
  **Variety matters:** not everyone is spicy. Some are eager from the start, some proud and
  reluctant (slow burn), some shy and innocent, some cold until thawed, some devoted
  followers, some see romance as a game of power. Heat follows each character's personality
  and how far the relationship has come.
  **Every romanceable character is an adult** (see ages) and consenting; power plays,
  dominance games and corruption arcs are mutual and enjoyed, never coercion.
- **Corruption** means a moral shift (righteous → ruthless/demonic), never abuse. A pure
  maiden "falls" because she *chooses* the player's path, and the text shows her agency.
- **Male companions** are sworn brothers, rivals, mentors — loyalty and brotherhood, no romance.
- Female companions may have bonds, rivalries and (where listed) romances with each other.
- **The bond story sets the order of firsts.** For every woman, milestone 2 is the first kiss and
  milestone 4 is the first night. A talk, moment or Living Together scene may come before them only
  as a near miss; one that comes after (gate it with `unlock.minMilestones`) should remember them,
  not repeat them. The milestone-5 ceremony belongs to milestone 5; a talk before it is the eve.
  Past-life echo talks follow the same rule: they may remember a kiss or a night from the last life,
  but a first kiss in this one is a near miss until milestone 2, and a first night until milestone 4.
  Moments that kiss or wake together as an established couple wait for the milestone
  (`minMilestones` on the moment). Where a t10 is written as the eve of the ceremony, milestone 5
  waits for it (`reqTalk`, see `EVE_OF_THE_CEREMONY` in `src/data/companions/index.ts`).
  The same order holds outside the bond story (Session 5): a shared night with two women (`jointScenes.ts`)
  waits for milestone 4 with both; the pavilion kiss waits for milestone 2, and the canopy tryst for
  milestone 4 with every guest; a domain wedding and its night wait for milestone 4. Pair arcs, court
  scenes, dispatches and court petitions have no milestone gate, so a kiss or night with the Sovereign
  there is always a near miss.
- **The Sovereign's name is a variable.** The player names him in character creation, so story text never
  spells it out: write `{name}` for the given name companions use in private ("{name}" → Xuanye),
  `{fullName}` for the whole Dao name ("Mo Xuanye"), and `{surname}` with a title ("Sect Master {surname}",
  "Big Brother {surname}"). Titles without the name ("Sect Master", "my lord", "Sovereign") need nothing.
  `npm run audit:text` flags the name written out (`player-name`). The family name comes first; a one-word
  name is used for all three. Engine: `src/game/playerName.ts`.
- Show the world reacting to the player's rising name (renown/dread).
- Keep UI strings short; story text can breathe in narration fields.
- Use the realm/building/item names that exist in the game (see §6).


## 2a. Who the "villain" really is (owner, Dec 2026: the heart of the story)

> "I want the villain to be a badass and not morally corrupt. It is him against a corrupt system that paints him as
> the villain. I love the tragic misunderstood character with huge trauma scars of an ancient past life; the reveal
> that he is older than anyone is so cool."

- **The corrupt one is the system.** The Heavenly Script feeds its chosen heroes on other people: a sister dies so a
  genius can awaken in grief, a village burns so a sword can be found in its ashes, a girl is humiliated so a young
  master can be slapped in front of her. The sects, the Tribunal and the rumour mills repeat what the Script writes.
  It casts Mo Xuanye as the villain because he is the one man who can read it and refuses to pay its bills in other
  people's lives.
- **He is not evil, and never cruel to the innocent.** No harm to heroines, servants, children or bystanders; no
  torture, no taking what isn't owed. His ruthlessness is aimed at the corrupt (the Script's enforcers, rotten elders,
  the judges above the clouds) and at the stolen luck the Sons of Destiny were fed. Companions adore him because they
  see the man behind the role the world wrote: he saved them from the parts the Script gave them.
- **A badass, like a Renegade (owner: "usually more badass and direct, but not outright evil").** He can scheme, be
  a little selfish, take the bigger share and put his own people first; he can also be kind. Calm, overwhelming,
  always several moves ahead, dry humour, protective. He wins by being better
  than the story written against him, not by becoming what it says he is.
- **Tragic and misunderstood.** Ten thousand years ago his own disciples, whom he raised and loved, turned on him in
  a single night (the Script's Correction); the mountain burned and his name was erased. He carries it quietly: he
  remembers every name, an old song or a familiar sword form can stop him mid-step, he does not sleep easily, and he
  never asks anyone to trust him (they do anyway). The world calls him "upstart", "demon", "villain of Cloudpeak"; he
  lets them.
- **Older than anyone.** The "upstart" is older than every sect that sneers at him, older than the Tribunal. Let the
  reveal build: ancient beings and the perceptive sense it first (Yao Ling's "old roots, much older than you look",
  tomb spirits, old artefacts that answer him, songs no one else remembers), a partial reveal mid-story (an ancient
  being bows to him), and the full reveal at the Upper Tribunal, where Patriarch Cang, his first disciple, knows him.
- **Reveal policy (Session 6).** Before ch9_b6 nobody *states* his age or who he was: hints only. Elder Mo in
  chapter 2 knows the face and says only “You. They erased you. It cannot be.” The Frost Emperor's shade kneeling in
  chapter 6 is the partial reveal, seen and never explained; Leng Shuang then asks “How old are you?” and he answers
  “Older than I look.” (She: “That is not an answer.” He agrees.) Before the reveal he deflects (“Older than I look.”,
  “Long enough.”); companions sense, they do not say. The narration may speak of his past to the player, who knows it
  from the prologue. In code, systems ask `pastRevealed(state)` (`game/reveal.ts`, from chapter 10). At ch9_b6 a
  short coda names who had sensed it (`game/storyCodas.ts`): “Not all of them are surprised.”
- **The night of the betrayal (canon).** He was awake. He lowered his sword and let them come, rather than raise his
  hand against children he had raised. Never write that he was asleep.
- **The three paths are three ways of fighting the Script, none of them evil:**
  - *Immortal* (`right`): mercy. Release stolen luck back to the world, spare the hero, heal what the Script broke.
  - *Heavenly Demon* (`demon`): ruthless justice. Take back what the Script stole and wield it, crush the corrupt,
    be feared by those who deserve to fear him. Harvesting a Son of Destiny reclaims fortune paid for in other
    people's lives; the young man is left ordinary, and alive.
  - *Fated Villain* (`neutral`): the trickster. Play the villain on purpose, better than its author wrote it, so the
    Script exposes itself; redirect luck to the people it was stolen from; turn heroes into allies.
  Where older text below says "devours", "predator" or "eliminated", read it in this light.

## 2b. Genre dynamics the owner expects (villain-protagonist xianxia)

These are the *dynamics* of the genre this game is inspired by — use them; do not copy any
existing story's names or plot.

- **The Sovereign is the smartest person in every room.** Calm, elegant, courteous in
  public — a "gentle jade-like young master" — and always several moves ahead. He rarely
  raises his voice; his menace is in what he already knows. Narration should let the player
  enjoy being underestimated.
- **Trope-aware.** Fate Sight + the Script let him recognise the clichés coming: the
  "exiled genius with a grandpa in his ring", the "trash young master who rises", the
  "hidden bloodline", the engagement-cancelling scene, the auction where the hero buys the
  hidden treasure, the face-slapping tournament. He uses that knowledge against them.
- **Dramatic irony & reversed face-slapping.** Sons of Destiny arrive arrogant, certain
  that the villain will be humiliated by them on schedule. Instead the scenes they "wrote"
  for themselves backfire. This is a main source of fun and comedy.
- **Farming fortune ("letting the leeks grow").** He often spares a Son of Destiny, even
  helps him rise, so there is more destiny to harvest later — then reaps it at the peak.
  Fate Harvest grants the sect leaps of fortune (insight, treasures, breakthroughs).
- **Heroines are never killed off.** The women the Script wrote as the Sons' love interests
  find their own way to him: some fall for the gentle mask, some see the predator beneath
  and love him *because* of it, some begin as enemies or assassins. Male rivals are
  outwitted, exploited, redeemed or eliminated.
- **Loyal, slightly terrifying followers.** Companions who know his true nature become his
  most devoted (and possessive) allies; the court is full of schemers who adore him.
- **Escalation upward.** Each arc's Son of Destiny is stronger and closer to Heaven itself,
  until the Script's author is the last opponent.
- On the Immortal path the same intelligence protects people; on the Demon path it devours;
  on the Fated Villain path it smiles and plays everyone. The core dynamics stay the same.

## 3. World

**The Nine Provinces** lie beneath the **Upper Realm** (the floating Citadel). Above that
lies the **Starfall Court**, and beyond the sky the **Crimson Eclipse Abyss**, the scar where
an ancient rebel tore the sky open.

Factions:
- **Cloudpeak Sect** — the player's ruined, rising sect on Cloudpeak Ridge.
- **The Righteous Alliance** — orthodox sects (Azure Peak, Bamboo Sanctuary…) that
  revere Sons of Destiny as heroes.
- **The Upper Tribunal** — rulers of the Upper Realm led by **Patriarch Cang**, who
  knowingly serves the Script in exchange for longevity. His enforcer: **Cardinal Yin**.
- **Demonic powers** — the Velvet Abyss, the Crimson Gorge, the Eclipse.
- **Merchant & imperial powers** — Jade Merchant Metropolis, the old Imperial Court.

## 4. The Sons of Destiny (this era's "heroes")

One per arc. Each is a classic genre archetype the player can dismantle, redeem or exploit.

| # | Name | Where | Archetype / Heaven's gift | Fated "heroines" in the Script |
|---|---|---|---|---|
| 1 | **Lin Feng** | Azure Mist | Exiled genius; ancient soul **Elder Mo** sleeps in his ring | Su Qingxue, Fairy Yun Xi (his sister Lin Yue is his "luck anchor") |
| 2 | **Chu Tianming** | Crimson Gorge | Charming wanderer, the "flower-reaper's heir" with peach-blossom luck | Chi Lian, Ming Yue |
| 3 | **Fang Yi** | Jade Metropolis | "Trash young master" with a treasure-appraising heavenly eye | Zhao Linyu, Princess Feng Zhi |
| 4 | **Mu Qingyang** | Bamboo Sanctuary | Alchemy genius with a heaven-sent cauldron | Yao Ling, Xiu Yin |
| 5 | **Qin Haoran** | Frostveil | Wandering swordsman, "destined consort" of the Snow Queen | Queen Leng Shuang, Qin Shuang |
| 6 | **Duan Lie** | Ashen Wastes | Reincarnated war-god | War-Queen Feng Ling, Dugu Xue |
| 7 | **Ye Xuan** | Velvet Abyss | Demon-blooded hero raised by Cardinal Yin to overthrow Empress Ye Mo | Mei Ying, Shu Yao |
| 8 | **Jiang Wuya** | Upper Citadel | The Tribunal's Saint-Son, grandson of Patriarch Cang, Heaven's "final hero" | Shen Yi, Empress Hua Qing |
| 9 | **Saintess Xing Lan** (twist) | Starfall Court | Heaven's *Daughter* of Destiny — who can also read the Script, and hates it | — |
| — | **The Scribe of Ten Thousand Fates** | Beyond the sky | The Script's author/avatar of the Heavenly Dao — final antagonist | — |

## 5. Main story outline (12 chapters)

Chapters are gated by realm so story trickles over ~100+ hours, with beats in between
driven by layers, acupoints, bonds, conquests, life skills and the sect. Approximate
real time for an engaged player in brackets.

| Ch | Title (working) | Realms | Arc |
|---|---|---|---|
| 1 | Ashes of Cloudpeak | Mortal → QC I | Rebirth, Fate Sight, the Script vision, Lin Yue flees to the gate. [first hour] |
| 2 | The Exiled Genius | QC I → QC III | Lin Feng and Elder Mo; the Azure Mist tournament the Script wrote for your humiliation. [hours 1–3] |
| 3 | Lotus and Lantern | QC III → Foundation | Crimson Gorge, Chi Lian's hot springs, Chu Tianming, an assassin (Hua Qian) sent for you. [hours 3–6] |
| 4 | The Golden Ledger | Foundation | Jade Metropolis auctions, Fang Yi; Gu Qingcheng brings word of the Upper Tribunal. [day 1] |
| 5 | Bamboo and Cauldron | Foundation → Golden Core | Bamboo Sanctuary, Mu Qingyang; first great **Correction** at your Golden Core. [days 1–2] |
| 6 | The Frost Crown | Golden Core → Nascent Soul | Frostveil, Queen Leng Shuang and Qin Haoran's "destined" duel. [days 2–4] |
| 7 | Ash and Iron | Nascent Soul → Soul Transformation | Ashen Wastes; the war-god Duan Lie; Feng Ling's legions. [days 4–8] |
| 8 | The Velvet Throne | Soul Transformation → Void Tribulation | Velvet Abyss; Ye Xuan vs Empress Ye Mo; Cardinal Yin's coup. [days 8–14] |
| 9 | The Upper Tribunal | Void Tribulation → Dao Sovereign | Ascend to the Citadel; Patriarch Cang, Jiang Wuya, Empress Hua Qing; Gu Qingcheng's past. [weeks 2–4] |
| 10 | The Starfall Oracle | Dao Sovereign → Mahayana | Xing Lan reveals the Scribe and the truth of your erased past life. [weeks 4–6] |
| 11 | Crimson Eclipse | Mahayana → True Immortal | Matriarch Chi Yue, who tore the sky 30,000 years ago; Heaven resurrects every Son of Destiny as "Echoes". [months 2–3] |
| 12 | The Pen of Heaven | True Immortal → Eternal Dao Monarch | Confront the Scribe; take the pen. Endings by alignment. [month 3+] |

**Endings** (final beat choices): *Immortal* — break the pen; fate becomes free for all.
*Heavenly Demon* — devour the Script; you become the new Dao. *Fated Villain* — keep the pen
and quietly write yourself as the hero of every story.

## 6. Game names to use

Realms: Mortal Body, Qi Condensation I–III, Foundation Establishment, Golden Core,
Nascent Soul, Soul Transformation, Void Tribulation, Dao Sovereign, Mahayana Ascension,
Half-Step Immortal, True Immortal, Eternal Dao Monarch. Each realm has 9 layers. After the ending, past the
Script (the Beyond stage): Unbound Heaven, World Bearer, Primordial Origin, Nameless Dao; no Script tempts him
there, only himself, and he writes one law of his own in each.

Domains (campaign targets): Azure Mist Spirit Valley, Crimson Lotus Gorge, Jade Merchant
Metropolis, Emerald Bamboo Sanctuary, Frostveil Shattered Star Domain, Ashen Blade Wastes,
Velvet Abyss Citadel, Upper Realm Sovereign Citadel, Starfall Celestial Court, Crimson
Eclipse Abyss. Cities: Qingyun Border Market, Jade Metropolis Harbour, Cinnabar Pill Valley,
Starfall Citadel.

Sect halls: Spirit Vein, Mystic Herb Terrace (Garden), Nine-Tripod Alchemy Hall, Scripture
Tower (Archive), Celestial Martial Arena, Crimson-Jade Inner Pavilion, Shadow Intelligence
Hall, Grand Mountain Gate, Celestial Artifact Forge, Talisman Pavilion, Spirit Kitchen.

Systems that story can reference: meditation spots, Closed-door Seclusion, spirit roots,
meridians and acupoints, Dao Heart, Heart Demons, Golden Core grade, the Dao Tree, the
twelve life skills, Spirit Walk, the travel map, Shrink the Earth.

## 7. The cast (41 companions)

Ages are canon. "Looks" is apparent age for long-lived cultivators. For Empress Ye Mo and Empress Hua Qing the figure is also the length of their reign: both were crowned within a few decades of birth, and the text rounds the two together ("twelve centuries", "three thousand years"). Nature: **pure** (can be
corrupted or kept pure), **grey**, **wicked** (already ruthless/evil). Ch = chapter in which
she or he first appears at the gate or in the story. ✦ = domain sovereign (stays in her
domain; joins through her maiden questline).

### Chapter 1–2 (Cloudpeak, Azure Mist)
| id | Name | Age | Nature | Role & hook | Key relationships |
|---|---|---|---|---|---|
| linyue | Lin Yue | 20 | pure | Lin Feng's gentle sister, healer; his **luck anchor** — the Script needs her to die so he can awaken in grief | Su Tang (best friend), Yun Xi (raised her), wary of Wan'er |
| sutang | Su Tang | 20 | grey | Tea-terrace maid and gossip scout; sees more than she lets on | Lin Yue (best friend) |
| qingxue | Su Qingxue | 22 | pure | Azure Peak Saintess, frost sword; the Script's "first love" of Lin Feng | rival of Ye Wan'er; respects Bai Ruoxi |
| waner | Ye Wan'er | 24 | wicked | Crimson Moon enchantress who sees through your mask on day one and wants to watch | rival of Qingxue; friend of Gu Qingcheng |
| luchen | Lu Chen | 22 (m) | pure | Earnest young swordsman, your first sworn brother | Han Feng (mentor) |
| hanfeng | Han Feng | 45 (m) | grey | Disgraced imperial guard, wine-gourd body-tempering master | Lu Chen |
| yunxi ✦ | Fairy Yun Xi | looks 26 · 120 | pure | Azure Mist's guardian saintess; sheltered the Lin siblings | Lin Yue (ward) |

### Chapter 3 (Crimson Gorge) and early sect
| id | Name | Age | Nature | Role & hook | Key relationships |
|---|---|---|---|---|---|
| shenlian | Shen Lian | looks late 30s · 140 | grey | Senior alchemist expelled for forbidden dual-qi elixirs; teacher, flirt, sharp tongue | mentor of Yao Ling |
| ruoxi | Bai Ruoxi | 23 | pure | Frostveil clan heiress betrayed by her elders; duelist who respects only strength | sparring rival of Qin Shuang |
| mingyue | Ming Yue | 27 | grey | Pipa songstress whose music carries sonic qi | "sister" of Liu Qing |
| huaqian | Hua Qian | 28 | wicked | Blood-Lotus assassin **hired to kill you** in Ch3; spares you, then keeps coming back | Xie Wuyou (wary allies) |
| xiewuyou | Xie Wuyou | 38 (m) | wicked | Disgraced scholar-minister, fan-wielding schemer | Ye Wan'er (co-conspirators) |
| chilian ✦ | Demoness Chi Lian | looks 25 · 300 | wicked | Hot-spring demoness of the Gorge; Chu Tianming is "fated" to tame her — she'd rather tame someone else | estranged granddaughter of Chi Yue |

### Chapter 4 (Jade Metropolis)
| id | Name | Age | Nature | Role & hook | Key relationships |
|---|---|---|---|---|---|
| qingcheng | Gu Qingcheng | 34 | grey | Former imperial concubine-designate turned spymaster; walked out of the Upper Court with its cipher ledgers | old enmity with Empress Hua Qing; friend of Wan'er |
| zhaolinyu | Zhao Linyu | 29 | grey | Auction-house heiress; Fang Yi's "fated" patroness | rival of Princess Feng Zhi |
| liuqing | Liu Qing | 31 | grey | Courtesan information broker who bought her own freedom, and secretly Ming Yue's | "sister" of Ming Yue |
| baizhan | Bai Zhan | 33 (m) | pure | Caravan spear captain, Zhao Linyu's guardian | Zhao Linyu |
| fengzhi ✦ | Princess Feng Zhi | 27 | grey | Exiled princess ruling the Metropolis | rival of Zhao Linyu |

### Chapter 5 (Bamboo Sanctuary)
| id | Name | Age | Nature | Role & hook | Key relationships |
|---|---|---|---|---|---|
| yaoling | Yao Ling | looks 21 · 300 (herb spirit) | pure | Spirit-herb fairy born from a lingzhi; bright, curious, older than she acts | disciple of Shen Lian |
| xiuyin | Xiu Yin | 25 | pure | Formation scholar, flute mystic, quietly brilliant | granddaughter-in-spirit of Xuan Ji |
| guwen | Gu Wen | 41 (m) | pure | Principled master alchemist and field medic | Shen Lian (old colleagues) |
| xuanji ✦ | Matron Xuan Ji | looks 35 · 230 | pure | Widowed matriarch of the Sanctuary springs | Xiu Yin |

### Chapter 6 (Frostveil)
| id | Name | Age | Nature | Role & hook | Key relationships |
|---|---|---|---|---|---|
| qinshuang | Qin Shuang | 21 | pure | Thunder-sabre duel-addict; Qin Haoran's cousin | rival of Bai Ruoxi |
| yingxue | Ying Xue | 26 | grey | Tundra ranger and tomb tracker | sworn to Queen Leng Shuang |
| yanfeiyan | Yan Feiyan | 40 (m) | grey | Starved-out legion marshal | Tie Shan (old comrades) |
| lengshuang ✦ | Queen Leng Shuang | 32 | pure | Snow Queen who killed three treacherous uncles; Qin Haoran is her "destined" consort | rival of Feng Ling |

### Chapter 7 (Ashen Wastes)
| id | Name | Age | Nature | Role & hook | Key relationships |
|---|---|---|---|---|---|
| duguxue | Dugu Xue | 30 | wicked | Sword-maniac sole survivor of the Dugu blood trial | Yan Ming (her smith) |
| yanming | Yan Ming | 36 | grey | Master forge-mistress of the volcanic furnaces; warm and bold | Dugu Xue |
| tieshan | Tie Shan | 50 (m) | pure | Iron Mountain bastion | Yan Feiyan |
| fengling ✦ | War-Queen Feng Ling | 35 | wicked | Conqueror of twelve mercenary banners | rival of Leng Shuang |

### Chapter 8 (Velvet Abyss)
| id | Name | Age | Nature | Role & hook | Key relationships |
|---|---|---|---|---|---|
| meiying | Mei Ying | looks 24 · 900 (nine-tails fox) | wicked | Fox illusionist, last scion of her clan | Empress Ye Mo (courtier & rival) |
| shuyao | Shu Yao | died at 26 · ghost for 400 years | grey | Soul-lantern necromancer, a quiet ghost bride | Ye Mo |
| yanluo | Yan Luo | looks 40 · 330 (m) | wicked | Abyssal executioner | — |
| yemo ✦ | Empress Ye Mo | looks 30s · 1,200 | wicked | Velvet Abyss empress; Cardinal Yin plots her fall through Ye Xuan | Mei Ying, Shu Yao |

### Chapter 9 (Upper Citadel)
| id | Name | Age | Nature | Role & hook | Key relationships |
|---|---|---|---|---|---|
| shenyi | Shen Yi | 25 | pure | Nine-Heavens sword fairy, the Tribunal's purest blade; Jiang Wuya's "fated" bride | Empress Hua Qing (her liege) |
| qingmo | Qing Mo | looks 30 · 600 | grey | Upper Court chronicler whose ink binds history | Xing Lan (both read fate) |
| lingxiao | Ling Xiao | looks 30 · 200 (m) | pure | Upper marshal who defects from the Tribunal | — |
| moqing | Mo Qing | looks 50 · 700 (m) | grey | Blindfolded star-oracle | Xing Lan |
| huaqing ✦ | Empress Hua Qing | looks 40 · 3,000 | grey | Empress of the Upper Heavens, wary of Patriarch Cang | old enmity with Gu Qingcheng |

### Chapters 10–12 (Starfall, Eclipse)
| id | Name | Age | Nature | Role & hook | Key relationships |
|---|---|---|---|---|---|
| xinglan ✦ | Saintess Xing Lan | looks 22 · 500 (eternal maiden) | grey | Heaven's Daughter of Destiny who can read the Script and hates it | Qing Mo, Mo Qing |
| chiyue ✦ | Matriarch Chi Yue | looks 40s · 30,000 | wicked | The rebel who tore the sky; outlived three Immortal Monarchs | estranged grandmother of Chi Lian |

### Romance web among companions (female only)
Allowed and encouraged pairs: Ming Yue ♥ Liu Qing (long-time "sisters" who are more),
Shu Yao ♥ Mei Ying (ghost and fox, bickering devotion), Xiu Yin ♥ Yao Ling (shy scholar,
bright fairy), Ye Wan'er ✕ Su Qingxue (rivalry that may become attraction).

**The realm maidens' Concord couples** (`CONCORD_COUPLES`, `data/concord/`: three scenes each, spark, courting and
kiss, ending in `kiss_<a>_<b>`; “the couples the Script never wrote”):
- **Yun Xi ♥ Ye Mo** (the mist and the abyss): Yun Xi's misbehaving mist makes it rain in the Velvet Abyss decades
  early; the Empress who does not thank (“Rain Out of Season”, “Neither Goes First”, “The Fifty-Fourth Terrace”).
- **Chi Lian ♥ Leng Shuang** (fire and ice): the Truth Spring game, Chi Lian's one lost staring contest, Leng
  Shuang's silent court and the lake that keeps vows (“Frost on the Truth Spring”, “Draft Forty-Four”, “Take It First”).
- **Feng Zhi ♥ Feng Ling** (the merchant princess and the war-queen): Feng Zhi's tests and royal “We”, Feng Ling's
  gifts always paid for, the phoenix nobody can sell (“Feathers by the Ounce”, “Paid in Full”, “A Contract With No Price”).
- **Xuan Ji ♥ Hua Qing**: two women the Script widowed a line at a time (Song Heng's verdict dated early, Wen Jue's
  thread cut a thousand years ahead) (“Third Picking”, “A Memorandum on Tea”, “Moved Three Times”).
- **Xing Lan ♥ Chi Yue**: Heaven's prize and the witch at the top of the stair, whose death and wedding the Script
  wrote three lines apart (“The Four Hundred and Twelfth Step”, “Short Light”, “The Daughter Climbs”).
Like the pairs above, they court each other; the Sovereign is their witness and, when asked, their go-between.

**Ming Yue and Liu Qing, one history.** Both were sold at nine onto Madam Rong's pleasure boat
on the Crimson river (Rong also ran the Jade Pavilion in the Metropolis). Liu Qing, four years
older, taught Ming Yue the pipa and hid her from the worst customers. Four years ago Liu Qing
bought both their contracts, Ming Yue's partly with blackmail she never confessed, and let Ming
Yue believe they had paid together. They quarrelled on the dock that day and have not spoken
since: Liu Qing went back to the Metropolis as a free broker, Ming Yue stayed at the Gorge. They
have known each other eighteen years. Their scenes together (pair arc, court and joint scenes)
wait until Ming Yue's bond story reunites them (`bond_mingyue_complete`).

**Close friends, not pairs.** The "close" invitations in `jointScenes.ts` (for example Bai Ruoxi
and Su Qingxue, Chi Lian and Ming Yue, Yan Ming and Dugu Xue) are nights both women share *with
the Sovereign* because they trust each other. They are player-centred and do not make the two a
romance pair; only the pairs above court each other. The two women may kiss each other in a shared
night (owner's call, Session 3) without becoming a pair: that needs `interRomance` and the scenes
that court it.

**Bai Ruoxi and Qin Shuang.** Fourteen duels since they were girls, seven wins each, and a
fifteenth on a frozen river that neither will admit was a draw.

**Timelines settled in the narrative audit (Session 3).**
- **Gu Qingcheng (34):** Hua Qing's lady-in-waiting at 14; presented to Patriarch Cang the morning
  after her sixteenth birthday (so the Empress remembers the wrong day); copied his ledgers for nine
  years; walked out at 25. Eighteen years since the gift, nine years free and running her house.
  The folio Hua Qing blamed her for went missing nine years ago, not centuries.
- **Shen Lian (140):** expelled from Bamboo Sanctuary twenty years ago (Gu Wen, 41, testified at
  about 21). A century and more at the furnace; twenty years of exile.
- **Han Feng (45):** about ten years in the guard, four of them with the prince; exiled twenty years
  ago after Black Reed Pass.
- **Su Qingxue (22):** under the well-lid at six, so sixteen years with Azure Peak. Her "fall in
  the snow" page was the grove (ch2_b3); her bond step III is the Script's second try at the Azure
  Mist lotus rites, the same Correction that sends Lin Yue's lightning; the Echo ambush in her life
  talks is the last.
- **Chi Lian (300):** her first lost staring contest is milestone 1; the story of her mother is
  milestone 3.

**Timelines settled in the narrative audit (Session 4).**
- **Chapter set-pieces and the bond steps that meet them.** Each Son of Destiny is settled by the main
  story (released, harvested or exploited). A bond step that meets him later is the Script's second
  try, true on all three outcomes: the frozen lake's second try (Qin Haoran: Qin Shuang, Ying Xue, Yan
  Feiyan), Ashfall Pass (Duan Lie: Dugu Xue, Tie Shan, Feng Ling, Yan Ming), Fang Yi's borrowed luck
  (Zhao Linyu, Liu Qing, Bai Zhan, Feng Zhi), Mu Qingyang's (Yao Ling, Xiu Yin, Gu Wen, Xuan Ji).
  A step that is a private angle on the set-piece itself (Shen Yi's recital, Ling Xiao's legions and
  Hua Qing's crown at the coronation trial, which *is* the Jade Hall of ch9_b5; Yan Luo on the palace
  steps of the eclipse) is kept as a compatible view, anchored before the outcome.
- **The Velvet Abyss had two coups.** The eclipse (ch8_b5) is Ye Xuan's, which he abandons on reading
  the Cardinal's orders. Ye Mo's bond quest is the second: the Cardinal's eleven leftover ministers
  crown a minister's nephew whom Heaven, short of a hero, starts to write gold. She loses her throne
  on purpose for one night, and Yan Luo's guards hold the halls.
- **Yan Luo (330):** a provincial headsman at thirty; executed Gao Ren three centuries ago; a century
  on the roads; two hundred years of the Abyss ledger.
- **Qin Shuang (21):** struck by thunder at seven; fourteen years as the clan's whetstone.
- **Tie Shan and Yan Feiyan:** Grey Ford, twenty years ago, ninety days; the Iron Gate, ten years ago,
  nineteen days (Bai Zhan's brother Bai Ke starved there). Tie Shan has held "one wall or another" for thirty years.
- **Leng Shuang (32):** her uncles were Leng Han, Leng Yao and Leng Kuo; Leng Kuo's son Leng Rui, spared at nine, is about nineteen.
- **Feng Ling (35):** first banner at seventeen. **Mei Ying (900):** four centuries at Ye Mo's court, since Shu Yao died.
- **Ying Xue (26):** sealed the tomb door at nineteen; three years alone; sworn to Leng Shuang at 22.
- **Lu Chen (22):** his master died eight years ago. **Xie Wuyou (38):** altered Han Feng's order at 18, fled at 26.
- **Liu Qing (31):** sold at nine, twenty-two years ago; eighteen years owned, four free.
- **Gu Wen (41):** found Mu Qingyang at seven, fourteen years ago; the cauldron fell a year ago (so it
  has already fallen when Shen Lian arrives in chapter 3).
- **Feng Zhi and Zhao Linyu:** girls together at the governor's lessons; Linyu's father died ten
  years ago; Feng Zhi was exiled at 19, eight years ago, and her mother died that winter.

**Settled in the narrative audit (Session 5).**
- **Realm campaigns and chapter climaxes.** A realm can be fought only from its sovereign's chapter
  (`RealmTarget.minChapter`), so her court never opens before her story. The campaign wins the realm and
  breaks the Son of Destiny's faction or followers; his own fate (released, harvested or exploited)
  belongs to the chapter's climax beat. Court and campaign text reads true on all three outcomes.
- **Maiden questlines are not the bond quest.** A sovereign's three maiden steps are their own scenes
  (how she comes to swear herself to you); the bond quest that follows tells her personal story.
- **Ming Yue and Liu Qing:** the reunion rule covers dispatches too.
- **Shen Lian** was expelled from the Bamboo Sanctuary; Cinnabar Pill Valley only kept buying from her.
- **Lin Yue's thread** is red (bound to Lin Feng) with a black knot a hand's breadth from her end: marked for
  Correction. Sheltering her on the stair (`lin_yue_sheltered`) loosens the knot; Elder Mo's Correction in ch2_b5
  pulls it tight and runs it black along the whole thread; her bond story cuts it; the Unwritten turns it violet.

**Settled in the narrative audit (Session 6).**
- **Story reactions only from people who are there.** A choice's companion reactions fire only for those recruited
  when the beat is claimed; a domain sovereign is recruited only after her realm campaign and maiden questline, so
  she never reacts to her own chapter's climax. Each choice reacts through the companions who stand in that chapter.
- **The finale reads the reign.** `game/storyCodas.ts` (words in `data/consequences/codas.ts`) weaves one to three
  sentences into late scenes from what the player built: the Principal Consort, realm queens sworn or wed, threads
  already violet, realms won and the season at Cloudpeak (ch8_b4, ch9_b1, ch9_b6, ch10_b5, ch11_b4h, ch12_b1,
  ch12_b4, ch12_b6), always before the scene's own closing line.
- **Samsara.** A reborn Sovereign plays “The Wheel Turns Back” (`rebornPrologue`, `data/story/prologue.ts`), told as
  his last life ended: the pen broken (Heaven cuts a new pen from the splinters), the Script devoured (it grows back
  from a root he missed), the pen kept (someone has picked it up), or a life the Wheel ended early.
- **Qin Haoran** is beaten once, on the lake of the ninth snowfall. **Hua Qing** was a widow twice over. **Cang** was
  the Sovereign's first disciple. Destroying a realm breaks the Script's machinery there, never her people.

## 8. Pacing targets

- First hour: a story beat every ~5–10 minutes; first companion within minutes.
- Days 1–3: a beat every 1–3 hours; a new gate visitor about every 6 hours.
- Weeks 2+: a beat or companion event every day or two; domain sovereigns arrive through
  their realm campaigns and maiden questlines.
- Total: 12 chapters × ~6 beats ≈ 70 main beats, plus ~41 bond quests (3–5 steps each),
  ~200 milestone scenes, court-life scenes and dispatches — well over 100 hours alongside
  the idle systems.
