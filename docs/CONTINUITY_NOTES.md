# Continuity Notes

Running log of the continuity and QA pass over the story text and content data. Sources of truth:
`docs/STORY_BIBLE.md` (cast, ages, world) and `src/data/mainStory.ts` (plot). No game mechanics were
changed. Only text, `unlock.minChapter` on talks, and the display of flag names. `src/data/consequences/*`
was not touched.

Each entry has a status:
- **Fixed**: changed in this pass.
- **Left**: reviewed and left as it is, with the reason.
- **Open**: needs a decision or a mechanic that is out of scope.

---

## 1. Ye Xuan and the Echoes

**Fixed. Ye Xuan is alive.** In `mainStory.ts` ch8_b5, Ye Xuan survives all three outcomes:
- `ye_xuan_released`: Ye Mo offers him a seat.
- `ye_xuan_harvested`: his luck is drunk, but he is not killed.
- `ye_xuan_exploited`: he wears a prince's crown.

In ch10_b5, Heaven writes the Echoes "again — flawless, untouched by whatever you did to them". Echoes are therefore rewrites of every Son of Destiny, not only of the dead ones.

What changed:
- Chi Yue's bond quest step V (packC) and her talks (`chiyue_t04`, `chiyue_t06` in talksC) no longer say "every dead Son of Destiny / every dead hero". They now say every hero Heaven ever wrote, living or long dead.
- The same "dead Sons of Destiny" wording was fixed in several other places:
  - the Yan Ming, Tie Shan, Shu Yao and Dugu Xue bond steps;
  - the Nine-Heavens Pagoda zone (zonesB);
  - Xing Lan's court news (courtsB);
  - Yan Luo's Echo trial (lifeC);
  - a Chi Yue reach-out.
- Ye Mo's court news `yemo_n_leek` was titled "The Leek in Exile" and put him in the border towns, which contradicts the `ye_xuan_exploited` and `ye_xuan_released` outcomes. It is now titled "The Leek" and works whatever the eclipse made of him.

**Left.** The word "resurrects" for the Echoes is bible wording, so it stays.

**Left.** The Velvet Abyss coup is told in three places:
- main story ch8_b5;
- Ye Mo's bond quest "One Night Without a Throne";
- her maiden questline in `skillsAndQuests.ts`.

These read as compatible views of the same night: she lets Ye Xuan take the throne, he sees the Cardinal's orders, and the ministers kneel to her at dawn. They were left as they are.

## 2. Companions assumed present

**Background.** No flag records that a companion has been recruited, so a talk cannot check whether another companion is at Cloudpeak. Every scene of this kind can only be fixed in one of three ways:
- reword it so it works either way;
- add `unlock.minChapter` so the co-star has at least entered the story;
- swap in a sect NPC.

Adding `unlock.flag` was rejected. All talks and life talks are chained through `afterTalk`, so a gate that never opens would stall the rest of that companion's chain.

**Fixed: the named cases.**
- `tieshan_t06` (Yan Luo): he now works in the Shadow Hall window "whenever he is on the mountain".
- `shenyi_t02` (Tie Shan and Qin Shuang): the dumplings now come from the Spirit Kitchen's unnamed old cook, and the duel is with an outer-court sabre disciple. Shen Yi's idle thought in packC was updated to match.
- `huaqing_t08`, Hua Qing's breakfast:
  - Shen Yi and Tie Shan are replaced by outer disciples and the cook.
  - Qingcheng passes "on whatever business brings her through Cloudpeak this week".
  - Dugu Xue and Qin Shuang become two disciples.
  - The option "Shen Yi. Ling Xiao. Even Qingcheng." is reworded so it does not assume all three were recruited.
- `yemo_life03` (Shen Yi at breakfast): Shen Yi is "down from the clouds for the morning", and the talk now has `minChapter 9`.

**Fixed: co-stars from a later chapter than the talk can play.**

| Talk | Problem | Fix |
|---|---|---|
| `duguxue_t03` | Mei Ying (ch8) at ch7, plus Qin Shuang | A fox-spirit conjurer from the border fairs and two outer disciples |
| `yanming_t03` | Writes graffiti on Qing Mo's door at ch7 | She answers the Upper Court chronicle by courier |
| `yanming_t09` | Qing Mo's window | Now "the Tower" |
| `yanming_t10` | Qing Mo speaks in person | "Qing Mo wrote" |
| `zhaolinyu_t07` | Ying Xue (ch6) at ch4 | Reworded |
| `baizhan_t02` | Xiu Yin (ch5) at ch4 | Reworded |
| `yaoling_t08` | Qin Shuang (ch6) at ch5 | Reworded |

**Fixed: chapter gates raised so the co-star has entered the story.**
- `linyue_t02`: ch3 (Shen Lian).
- `sutang_t02`: ch2 (Han Feng).
- `hanfeng_t03`: ch3 (Bai Ruoxi).
- `baizhan_t09`: ch6 (Yan Feiyan's ration list).
- `duguxue_life01`: ch8 (Yan Luo).
- `yanluo_life02`: ch10 (Mo Qing, then the Scribe; see §5).
- `yanming_life03`: ch9 (Qing Mo).
- `moqing_life04`: ch10 (Xing Lan at Cloudpeak).
- `xinglan_life04`: ch11 (Chi Yue).
- `baizhan_life05`: ch6.
- `shenlian_life05`: ch5.
- `yanfeiyan_life02`: ch7.
- `yanfeiyan_life07`: ch9 (Ling Xiao).
- `lengshuang_life02`: ch7 (Feng Ling).

**Fixed: ensemble scenes framed as "on the mountain this week" (or similar), so they read correctly whether the co-star lives there or is visiting.** These are the most central cases, where a co-star acts in three or more beats.
- Main talks:
  - `waner_t09`, `luchen_t05`, `hanfeng_t04`, `mingyue_t02`, `xiewuyou_t05`, `xiewuyou_t06`, `shenlian_t04`;
  - `liuqing_t04`, `liuqing_t10`, `baizhan_t04`, `yaoling_t04`, `yaoling_t07`, `xiuyin_t03`, `qinshuang_t04`;
  - `yingxue_t05`, `tieshan_t02`, `yanluo_t02`, `lingxiao_t09`, `moqing_t02`.
- Life talks:
  - `luchen_life03`, `hanfeng_life04`, `hanfeng_life06`, `baizhan_life02`, `baizhan_life05`, `yanluo_life03`, `yanluo_life07`;
  - `tieshan_life04`, `ruoxi_life05`, `huaqian_life02`, `huaqian_life03`, `xiewuyou_life02`, `guwen_life04`, `qinshuang_life02`;
  - `yingxue_life02`, `yanfeiyan_life02`, `yanfeiyan_life07`, `lingxiao_life05`, `moqing_life02`, `moqing_life03`, `xinglan_life05`.

**Left.**
- **The chapter-1 cast.** Lin Yue, Su Tang and Ye Wan'er are the first three gate arrivals, two minutes apart, so scenes that assume they are present (`linyue_t03`, `linyue_life02`, `qingcheng_life03`, …) were not changed.
- **Scenes set in the co-star's own home.** These are natural without recruitment:
  - `xuanji_t04` at the Sanctuary springs;
  - `lengshuang_t03` (Ying Xue at the Frozen Citadel);
  - `huaqing_t04` (Qingcheng returns the ledgers at the Cloud Palace, main story ch9);
  - `chilian_life02` (Yun Xi visiting the Gorge);
  - `huaqing_life05` (the Empress's own pavilion).
- **Scenes where the main story puts the co-star beside you.** Chi Lian with Chi Yue in ch11 (`chiyue_t06`, `chiyue_t08`, `chiyue_t10`).
- **Ceremony scenes where a friend comes for the day.** `guwen_t10`, `xiuyin_t10`, `liuqing_t10`.
- **Cameos.** Passing one-line cameos (someone singing in the kitchen, Han Feng passing with his gourd) were left in many talks.
- **Dispatches.** These were checked: every companion they put on stage is gated with `hasRecruited(...)` in `storyQuests.ts`. Rumour dispatches mention sovereigns only by reputation.

**Open: a structural recommendation.** About 110 talks have a co-star acting in three or more beats, and many more have a cameo. The full list comes from the scan described under "Method" below. A small engine feature would let writers keep ensemble scenes honest: `unlock.withCompanions: string[]`, which skips (but does not block) a talk until those companions are recruited. Adding it is a mechanic change, so it is outside this pass.

## 3. Ages, names, titles, timelines

**Fixed.**

**Chi Lian and Chi Yue's silence.**
- `mainStory.ts` ch11_b1, Chi Lian's pack and her talks all say three hundred years.
- Chi Yue's side said two hundred: her pack (backstory, relation, quest step), `chiyue_t05`, `chiyue_t06`, `chiyue_t08`, the courtsB slate, the skillsAndQuests maiden step, `chiyue_life04` and a reach-out.
- All of these are now **three hundred**.
- Chi Lian's backstory says she has ruled "nearly" three hundred years, since she is 300 and took the Gorge at about fifteen.

**Yun Xi is 120** (bible), but her feud with Chi Lian was "two centuries" old in about 15 places: both packs' relations, talksA, lifeD, lifeE, two reach-outs and two courtsA news items. It is now **a century**.

**Gu Qingcheng (34).**
- Her pack: she was gifted at 16, copied ledgers for nine years, and walked out at 25. `mainStory.ts` ch9_b4 speaks of "a decade's enmity".
- The Upper Court side said she left **thirty years** ago, which would make her four at the time. This appeared in Qing Mo's talks, life talk and reach-out, Hua Qing's talks, reach-out and life talk, Hua Qing's pack and the skillsAndQuests maiden step.
- It is now **nine years** everywhere, including "Nine Bottles", one bottle per year.
- pairArcsB: Hua Qing gave her away "to buy three hundred years of peace". It is now "a decade of peace" (her pack). The line "Three hundred years I kept her account" is now "Eighteen years".
- Her own inner thought "Nine years as property, seventeen years as a free woman" did not add up to 34. It is now "nine years as a free woman".

**Gu Wen (41) and Shen Lian.**
- Gu Wen testified at Shen Lian's expulsion "twenty years ago" (his pack).
- Shen Lian's side said forty years, which would make Gu Wen one year old at the time. This appeared in her pack backstory, quest and thoughts, talksA, lifeD, courtScenes, pairArcsA and a reach-out. Gu Wen's own "forty years" folio said the same in talksB, packB and lifeF.
- These are now **twenty years**.
- Their relation kinds contradicted each other: friend on her side, rival on his. Gu Wen's relation is now "friend", matching the bible's "old colleagues", with a note that keeps the grudge.

**Feng Zhi.** She was exiled at 19 and is now 27, so she has ruled for eight years. Her New-Year kiss with Qingcheng was "the first time in eleven New Years". It is now eight.

**The Spirit Kitchen cook.** While fixing §2 I first used "Old Fang" as the current cook. Old Fang is in fact the founder's cook from ten thousand years ago (Mo Qing's lifeH talks). The present-day cook is left unnamed. The name "Old Wu" belongs to Yan Feiyan's legion cook, so it was not reused either.

**Left.**
- Pack ages all match the bible table (checked with a script).
- Recorded ages in the text also match: Yao Ling 300, Xuan Ji 230, Shen Lian 140, Mei Ying 900, Shu Yao 400 years a ghost, Ye Mo 1,200, Hua Qing 3,000, Chi Yue 30,000, Shen Yi 25 and others.
- Leng Shuang has ruled ten years. Feng Ling's letters to her span eleven, which is plausible because the letters can predate the crown.
- Yan Luo was "a headsman three centuries ago" yet was 300. Settled in Session 4: he is 330 (bible §7).
- Liu Qing's and Ming Yue's `interRomance.status` values disagree: Ming Yue's is `secret_crush` and Liu Qing's is `courting`. The status affects joint-scene eligibility in `companionsRoster.ts`, so changing it would change mechanics. Left for the owner to decide.
- Named NPCs were sampled for clashes (Elder Feng, Captain Hong, Elder Ning, Madam Rong, Song Heng, Granny Pei, Old Wu and others). Each is used consistently.

## 4. Story flags shown as raw ids

**Fixed.**

Where flags appear in the UI:
- the Story flags list on the Companions › Pulse tab (`PulseTab.tsx`, every `storyFlags` entry);
- the "Flag:" stat line after a talk option or story choice (`App.tsx`);
- the "Req: …" reason on a locked option (`checkOptionRequirements`);
- the Lore Archive (iterates `STORY_FLAG_META`).

About 840 static flags plus dynamic ones are set across the game:
- `bond_<id>_complete`, `covenant_<id>_complete`, `flag_<id>_confided`, `flag_<id>_tempted`, `flag_<id>_oath`;
- `maiden_done_<id>`, `pact_<id>`, `wed_<id>`, `petition_<id>`;
- `joint_<id>` and `joint_<id>_declined`.

Only 77 had labels. Rather than add hundreds of `STORY_FLAG_META` entries, which would also flood the Lore Archive with locked "Unwritten Fate Branch" entries, `getFlagDisplayName` in `guidedDialogue.ts` now names flags from their pattern:

| Flag | Shown as |
|---|---|
| `linyue_anchor_broken` | Lin Yue: Anchor Broken (`_life_` is dropped; companion ids inside a flag become names) |
| `bond_ruoxi_complete` | Bai Ruoxi's Story Complete |
| `pact_yemo` / `wed_chiyue` / `maiden_done_yemo` | Pact with Ye Mo / Wed to Chi Yue / Ye Mo: Sworn to You |
| `petition_<id>` | Petition Judged: \<petition title\> (looked up in courtsA/B) |
| `joint_<id>` | Shared Night: \<scene title\> |
| pair-arc flags (`b_ts_yl_cooked`, `pa_wq_duel`) | \<arc title\>: Cooked / Duel |
| domain petition choice flags | \<petition title\>: \<words\> |
| anything else | Title Case words |

A script checked all 951 known flags: none renders with an underscore. The authored labels in `STORY_FLAG_META` and `MAIN_STORY_FLAG_META` still take priority.

## 5. Spoilers

**Fixed.** In the main story, the Scribe is named in ch10_b4, the Echoes appear in ch10_b5, and the Echo war is ch11.

**Bond quests and milestones can't be gated by chapter**, because they have no `minChapter`. Several finish well before ch10 or ch11 (their `reqPower` is 2,600 to 5,800). Their text was reworded so it no longer depends on those events:

| Who | Change |
|---|---|
| Tie Shan IV and milestone 5 | The gate holds against "the Script's next Correction"; "after the siege at the gate" |
| Dugu Xue IV | The war-god is drafted in her dreams, not returned as an Echo |
| Yan Ming IV | The bell is cast against ever-harder Corrections |
| Shu Yao III | On a crimson-eclipse night Heaven drafts a copy of Wei Chenzhou to call her back |
| Yan Luo IV and milestone 5 | The charges are against "whoever writes the Script"; the milestone no longer says "the night before the final ascent" |
| Qing Mo IV | "Heaven's own ink" |
| Ling Xiao IV | "Whoever writes Heaven's orders" |
| Hua Qing IV | No longer says Patriarch Cang "has fled toward the Starfall Court", which also contradicted ch9_b6, where Cang is forgiven, devoured or kept |

**Talks gated to the chapter that introduces what they name:**
- the Scribe, ch10: `yanluo_t09` (and so `yanluo_t10`), `lingxiao_t10`, `yanluo_life02`, `sutang_life08`, `yunxi_life07`, `mingyue_life07` (and so `mingyue_life08`), `ruoxi_life08`, `lengshuang_life06`;
- the Echo siege, ch11: `yanming_t09`, `yanluo_life07`.

**Talks reworded:**
- `chilian_t03` and `chilian_t08` (ch3–4): "the Scribe" becomes "whoever writes it" and "the road past the sky".
- `qingxue_life05`: "when the Script sends its Echoes" becomes "its heroes".
- `moqing_t06` (ch9): "Matriarch Chi Yue says you used to lecture demons" becomes "the oldest stories say", so Chi Yue's memory of your past life is not revealed early.

**Left.**
- "The pen" and "who holds the pen" are used from ch3 onwards as the Script metaphor. The bible premise establishes this from ch1, so they are not spoilers.
- Chi Yue is named early as Chi Lian's grandmother (bible ch3) and as Ye Mo's old visitor.
- Qin Haoran and Mu Qingyang appear in Bai Ruoxi's and Shen Lian's backstories, as known figures before their arcs.
- Mo Qing knows Xing Lan before ch10. He is her old tutor in the bible.
- The past-life echo talks `qingmo_echo2` and `lingxiao_echo2` name the Scribe. They only play after a rebirth, so they are left.
- Domain courts were scanned for Scribe, Echo, Xing Lan, Jiang Wuya, the Cardinal's flight and Cang's fate against each realm's chapter plus `minChapter`. Nothing was found.

## 6. Other immersion issues

**Fixed.** Gu Wen and Shen Lian's relation kinds (see §3).

**Left: the same event told twice, compatibly.**
- Bai Zhan confronts Yan Feiyan over the ration list in both `baizhan_t09` and Yan Feiyan's bond step III. The two tellings match, and `baizhan_t09` now waits for ch6.
- The Velvet Abyss coup (see §1).

**Open.** Bond steps that tell late-game events cannot be gated by chapter. A `minChapter` on `CompanionBondStepDef` (and on `MilestoneSceneDef`) would let writers place them properly instead of keeping them vague. This is a mechanic, so it is a recommendation only.

## Method (for the next pass)

Scratch scripts, kept out of the repo:
- import every talk file through `tsx`;
- compute each talk's effective chapter: her pack chapter, its `minChapter`, and the chain through `afterTalk`;
- list other companions named inside `*action*` narration, flagging those whose arrival chapter is later than the talk's;
- grep for late-plot terms (Scribe, Echo, Xing Lan, Jiang Wuya, the Cardinal's flight, Cang's fate) against the same effective chapter;
- compare pack `relations` pairwise for warm/cold clashes;
- render every known flag through `getFlagDisplayName`.
