# Narrative audit, Session 1: the main story

Read in full, in story order: `mainStory.ts` (12 chapters, 73 beats), the dispatches in `storyQuests.ts`,
and `consequences/` (choices, endings, mends, epilogue), against `STORY_BIBLE.md` and `CONTINUITY_NOTES.md`.
`npm run lint`, `audit:text`, `audit:dialogue` and `npm test` are clean after the fixes.

## Fixed directly

**Main story**
- ch3_b4: Chi Lian has ruled the Gorge "nearly" three hundred years (she is 300).
- ch4_b3: "Golden Ledger auction house" is now "Golden Vault", the name used everywhere else. The chapter title stays.
- ch4_b4: the Script's roles for the two queens were swapped. The bible and both packs make Zhao Linyu Fang Yi's patroness and Feng Zhi the princess he rescues at the Lantern Festival. The sentence now matches.
- ch8_b2: Mei Ying says "Nine hundred years", not "at court" (she is 900).
- ch8_b3: the Cloudpeak disciple "has waited ten thousand years". The old wording put him in a lantern that Shu Yao has only carried for 400.
- ch9_b5: Lin Feng's grove "a dead beast in the western groves". The grove wasn't empty in ch2_b3.
- ch10_b3: "Cang's masters" is now "Cang's scribes". You were Cang's master, so the old wording read the wrong way. Your name was erased "not only from history but from the Script itself", which no longer contradicts ch1 and ch9_b3.

**Dispatches**
- *Lin Feng's Bow* no longer fires after Lin Feng's luck was released or harvested. Its text says his gold thread is "still growing". This is a condition change, not a text change.
- *Lotus Broth*: Lin Yue's thread is red, not gold (she is bound to a Son of Destiny).
- *Lin Feng's Bow*: "outer-sect feud" is now "old grudge". *Whispers under the Plum Arch*: the fallback "favorite" is now "favourite".

**Consequences**
- choices: Wan'er (24) no longer says "in a century". Feng Zhi has watched Fang Yi's eye "since the night it opened", not "for a year" (it opens in ch4_b1). Yan Feiyan's "My Lord" is now "my lord". Chi Lian's "two hundred years" is now three hundred.
- endings and mends (11 fixes): Yun Xi's age, Chi Yue's three hundred years, Shu Yao's form of address ("Sovereign"), "judgement", and a few clunky lines.
- `companions/lifeH.ts:996`: Chi Lian and Chi Yue, "three hundred years".

**British spelling, game-wide**
- The `audit:text` list missed common American spellings. It now also catches: rumor, harbor, humor, jeweler, plow, traveled/traveling, dueled/dueling/duelist, fulfill, skeptical, vigor, candor, labor, parlor, savor, and -ize verbs (recognize, apologize…).
- About 250 lines across `src/data` are fixed. Property names (`rumor`, `customized`) and ids were left alone.
- Four UI labels are fixed as well: Jade Harbour, "Rumours & Dispatches", and "mountain rumour" in two places.

## Bigger changes: director's decisions (all done in this PR unless marked)

The owner asked for these to be decided and committed. What was decided is noted under each item.

## The original list

1. **Cardinal Yin is never resolved.** He flees in ch8_b5, steps aside in ch9_b1, and Yan Luo's ledger keeps him "pending". After that, only the Scribe wears his face (ch12_b3). *Suggest:* one sentence in ch9_b6 or ch12_b3, plus an epilogue line, that settles him on each path.
2. **Hua Qing's pack contradicts ch9_b6.** Her backstory (packC) says Cang was "young" 3,000 years ago, then grew old and afraid and only later bargained with the Script. The main story says he was your first disciple and bargained on the night Cloudpeak burned, 10,000 years ago. *Suggest:* "…with Cang, who wore a young face over a very old soul. She has smelled a bargain on him for a thousand years without proof."
3. ***The Trash Young Master's Rusted Pot* (rumour dispatch) runs ahead of ch4.** It can fire at Foundation I, before the banquet where Fang Yi's eye opens. It says the eye has been finding treasures for months, and it pre-empts the three-copper scene in ch4_b3. *Suggest:* rewrite it as gossip about the coming engagement banquet, or as an aftermath that waits until after ch4_b5.
4. **16 dispatch options labelled [Fated Villain] are scored as Demon.** The type changes the colour and the affection and trust gains. *Suggest:* retype them to `neutral`, or relabel them (e.g. [Villain]). This is a mechanics change, so it's your call.
5. **Unused text.** The 12 old bond quests in `COMPANION_BOND_QUESTS` (about 2,500 words) never show, because every pack quest overrides them. *Suggest:* delete them.
6. **The endings repeat themselves.**
   - About 35 of the 41 strained endings use one shape: an unsigned gift every year, and she waits.
   - "remembers you as…" opens 29 friend endings, and "Without you," opens 28 absent ones.
   - "The Script's aim slipped" rescues six absent companions.
   - Xie Wuyou and Ling Xiao are near-copies of each other.

   *Suggest:* rewrite about a third with different shapes.
7. **Four endings only fit the Immortal path:** Lin Yue, Qing Mo and Xing Lan (devoted), and Mo Qing (bonded). *Suggest:* soften the wording, or add one line per path.
8. **Small ending clashes.**
   - "Blood Marshal of Cloudpeak" goes to three men.
   - Both Leng Shuang and Hua Qing get "two thrones".
   - Yan Ming (devoted) and Feng Zhi (friend) each have an unclear line.
9. **The Echo War (ch11_b4) names six companions who fight whether or not you recruited them.** *Suggest:* leave it as is (it is the climax), or reword it to "the women the Script wrote…".
10. **Bible against game:**
    - The bible says the player may rename the Sovereign, but there is no rename feature, and "Mo Xuanye" is written into about 40 lines.
    - Ye Mo (1,200) has ruled twelve centuries, and Hua Qing (3,000) was crowned 3,000 years ago, so both took the throne as newborns. *Suggest:* raise their ages in the bible.

## Notes on the medium

- **Strongest:** every main choice is remembered three times: a Fate Ledger effect, reactions in each companion's own voice, and an epilogue line. The reactions are the best writing in this set.
- **Scenes to copy:**
  - ch2_b3 ("asks him very politely whether he is lost") and ch6_b5 (the ice remembers the dead uncles): the face-slap reversals land.
  - ch7_b5 (the field of empty banners).
  - ch9_b6 (Cang's hall of stopped clocks).
  - ch12_b1 (Wan'er eats a page).
  - Su Qingxue's strained ending, which trails off at "Third—".
- **Game fit:**
  - All realm and layer targets match the chapter headers.
  - The objective lines read naturally at the end of each narration.
  - "Raise your Mountain Gate so your banner can…" closes five beats. That's fine, but a little samey.

## Decisions taken

1. **Cardinal Yin: resolved.** In ch9_b7 Ling Xiao brings him down the Verdict Stair in chains. He was caught in Qing Mo's archive, scraping his own name from the ledgers. Each of the three epilogue fates for Cang now also settles the Cardinal:
   - forgiven: tried and set to copying the ledgers he once falsified;
   - devoured: confesses and is sent to Ye Mo;
   - kept: copies Cang's reports on a lower stool.
2. **Cang's age and bargain now match the main story.** Hua Qing's pack backstory says Cang "wore a young face even then, over a soul far older". The Upper Realm court lore calls him "young-faced". The main story wins.
3. **The Fang Yi rumour now comes before ch4.** It is gossip about the coming engagement banquet, and the Sovereign recognises the page. It plays from Qi Condensation III until the banquet beat is done, so it foreshadows chapter 4 instead of spoiling it.
4. **[Fated Villain] now means the Villain path.** All 16 options are retyped `neutral`, with their alignment points split evenly. The total weight is the same, with a one-point demon lean, as in the main story's villain choices. Every [Fated Villain] option now scores the same way (21 of 21).
5. **The unused bond quests are deleted.** All 41 companions have authored pack quests. The 12 old quests and the code that padded them out are removed (about 750 lines). The generic fallback stays for future companions.
6–8. **Endings rewritten.** In endings.ts: more varied strained endings, fewer repeated openers and rescue devices, path-neutral lines for the four Script-readers, one Blood Marshal, and clearer Hua Qing, Yan Ming and Feng Zhi lines.
9. **Echo War: kept as written.** It is the climax, and the six heroines it names are all met in the main story itself. A recruitment-gated version would weaken the payoff.
10. **Bible updated, not the game.** The name is fixed as Mo Xuanye (a rename feature would touch about 40 lines for little gain). For Ye Mo and Hua Qing the bible now notes that the age figure is also the length of their reign, since both were crowned young. That keeps more than 20 existing lines true.
   - **Strained tier:** 13 endings now use different shapes: a go-between, a chance meeting, a public gesture, a debt repaid in silence, a letter never sent, a rival standing in, or a refusal.
   - **Openers:** "remembers you as" is down from 29 to 8, and "Without you," from about 30 to 6.
   - **Rescue devices:** the Script-slip rescue is down from 7 to 3, and "ink ran dry" from 5 to 2.
   - **Titles:** Yan Feiyan is the only Blood Marshal in the ending text. Han Feng is Master of the Arena and Yan Luo is Headsman of the Verdict. The in-game elevation rank is unchanged.
