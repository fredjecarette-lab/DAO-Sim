# Narrative audit, Session 2: Lin Yue, Su Tang, Ming Yue and Bai Ruoxi

Read in full for each of the four: her pack (profile, recruitment, bond quest, five milestones, idle
thoughts), her echo talks, main talks t01–t10, life talks, everyday moments and Living Together pack,
checked against `STORY_BIBLE.md`, `CONTINUITY_NOTES.md`, `LIVING_TOGETHER.md` and the main story.
Lin Yue and Su Tang were read in the main session; Ming Yue and Ruoxi by one helper each, whose
fixes were checked and applied here. About 130,000 words in all.

`npm run audit:text`, `audit:dialogue` and `npm test` are clean after the fixes.

## The big finding: the first night happens twice (all 31 women)

This is a game-wide pattern, found while reading Lin Yue and Su Tang and then confirmed with a script.

- The bond story's canonical first intimate night is **milestone 4** (needs affection 78 and the
  finished bond quest). `LIVING_TOGETHER.md` builds on that order.
- But **every one of the 31 women** also has a fade-to-black option in one of her main talks
  (usually t08–t10). Most of those talks open at affection 55–78 and quest stage 3, so the talk
  usually plays **before** milestone 4.
- In at least 22 of them the talk option replays the milestone-4 scene, often word for word:
  - Lin Yue t08: "I've bandaged a hundred men and I've never once been shy. Why am I shaking?" and the fumbled sash knot, both from M4.
  - Su Tang t10: the ribbons on every hook, the door kicked shut, "I've poured for you a hundred nights and wondered every single one", the same inner thought as M4.
  - Others with three or more sentences in common: Qingxue t10, Yun Xi t10, Shen Lian t09, Ming Yue t08, Hua Qian t08, Chi Lian t09, Gu Qingcheng t08, Xuan Ji t09, Leng Shuang t09, Xing Lan t09.
- The same happens with the **first kiss** (milestone 2) in 12 arcs: Su Tang t08 replays M2 almost
  entirely ("I worked out who you're sweet on… That's not for sale… Tell Lin Yue. She'll squeal."),
  and so do Qingxue t08, Yun Xi t08, Shen Lian t09, Chi Lian t06, Xing Lan t07 and Chi Yue t07.

So a player who picks the intimate option sees the first night (or first kiss) in a talk, then sees
it again, as if new, in the milestone.

**Suggested fix (needs your approval, then one pass per companion in Sessions 3–5):**
1. Give each talk that holds a first-night fade `unlock.minMilestones: 4`, and each talk that holds
   the first kiss `minMilestones: 2`. The engine already supports this (life talks use it), and the
   talks after it in the chain simply wait.
2. Rewrite the replayed lines in those talks as a *later* night or kiss that remembers the milestone
   (the way the Living Together first-kiss and first-night scenes already do: "Last time it was
   pouring…", "Under the lotus canopy I pretended to be asleep…").

A cheaper alternative is to drop `isFadeToBlack` from pre-milestone talks and turn them into a
near miss ("Tomorrow I'll be braver"), but that throws away good scenes. I recommend option 1.

The list of talks and the shared sentences is reproducible with the overlap script described under
"Method" below.

## Fixed directly

**Lin Yue**
- t01: "a girl you met this morning" is now "a girl you only met tonight". She climbs the stair in the evening.
- t04: "like Brother did tonight" is now "that night". The talk is set some days after the wet grass.
- t09: "When you let Brother grow, or took his luck" is now "When you decided what to do with Brother's luck". The old line didn't fit the Released path.
- t09: the option label "[Demon path]" is now "[Dark path]", because it opens for Demon or Villain.
- life05 and life06: she now calls her older brother "Feng-ge", as she does in her echo talk. "Feng'er" is how Yun Xi, his elder, says it.
- life07 now needs chapter 10, not 9. It is about the wound from Patriarch Cang's sword, which he draws only in ch9_b6.
- life10: "flameberries" is capitalised, as everywhere else.
- Moment m06 is retitled "Until the Fever Breaks". It shared its title with M3, "Night Watch".

**Su Tang**
- M2 and t08: "Twenty years of selling secrets" is now "Years of…". She started at sixteen.
- t05: "She considers him seriously" is now "you". The narration is in the second person.
- t07: the option label "[Fated Villain]" is now "[Dark path]". It opens for Demon or Villain.
- t08: she no longer announces that Lin Yue kissed you first, or that she gave the winnings away "like you said". Both depended on the player's other choices. The pool is now simply "closed before it got silly".
- An idle thought no longer assumes Lin Yue kissed you.
- t09: "built a network of forty teahouses" is now "started", since the network is founded later, in bond step IV.
- life02: "Lady Gu sent her ribbon back" assumed Qingcheng's elevation had already happened. Su Tang now says Qingcheng *would* send one back.
- life06: the inner thought called back a request ("a door that locks from the inside") that she never made on screen. It now recalls the drying racks, which she does mention.
- life08 (ch10+): the clerk "copied" Cang's orders and Cang "kept" a page. The present tense was wrong after Cang's fate is settled in ch9.

**Ming Yue** (36 fixes)
- Her low note is a C everywhere (two Living Together lines said D).
- The life06 [Released Ye Xuan] option no longer assumes Chu Tianming was released.
- life06 no longer names Mei Ying in the narration. Naming her made the talk wait until Mei Ying had joined Cloudpeak, while the scene has Ming Yue meeting her as a stranger at Ye Mo's court.
- Life talks now name "Liu Qing" in full where she is on stage, so they wait for her. t06 and t08, where Liu Qing is far away, no longer name her, so they don't wait for her to arrive.
- Time spans now add up:
  - "three years" at Cloudpeak against "I'm twenty-seven" became "all this time";
  - "twenty years" of trusting her ears became fifteen (she was sold at 9 and heard lies from 12);
  - her backstory now explains "six years at the springs" against "four years since the dock".
- t08's [Urged the letter] option no longer reports a reply that hasn't been sent yet (the box goes to the courier in bond step IV).
- t07 and t09 no longer replay the bond step III and IV completion lines word for word.
- t10 no longer has her say "ten thousand years", which nothing had told her yet.
- Bond step III: "Scribe a Breaking Talisman" is now "Inscribe".
- Her profile's romance note no longer says the whole court knows they're courting, from day one.
- "any more" for "anymore".
- The t04 wording now matches ch3_b5 wherever she was standing.

**Bai Ruoxi** (47 fixes)
- She was expelled **four** years ago, as the moments and Leng Shuang's court say. The life talks said nine in eight places.
- "Frozen Citadel", not "Frost Palace".
- Her loss count to you is eighty before the first clean win, as M4 and life01 say. Two lines said forty-seven.
- Her clean win is "the night of the bathhouse" (it happened in the arena).
- No contractions in her voice: "I'll", "I'm" and "It's" are fixed in her echoes, lifeF and endings. "Mad" (American) is now "angry", and "gotten" is now "got".
- t09 has her say "my lord", against her "Equal. Not above". It now says "Haoran owes him a life".
- Path-dependent lines are now path-neutral:
  - Qin Haoran "broken" or with "nothing left";
  - Leng Shuang present in life10 only on the forgiven path;
  - her name "carved in stone" (only one life09 option carves it);
  - "Contested" (only one life08 option);
  - a song title from one option of Ming Yue's own talk.
- life03 no longer says "the founder" before ch6_b6 reveals it.
- Other files:
  - courtsA said the Bai sold her "to settle a debt"; there was never a debt.
  - Directions: Frostveil is north of Cloudpeak.
  - Main story ch3_b1: she loses in "three exchanges", as her arrival scene sets.
- Not applied: the helper's chalk-count changes for t06 and t07. Milestones and talks can play in either order, so no single count is right every time. See item 9 below.

## Bigger changes for your approval

Item 1 is the first-night pattern above. The rest, by companion:

**Lin Yue**
2. **Her arc ignores how chapter 2 ended.** The main story settles Lin Feng in ch2_b4 to b6: the tournament, then Elder Mo seizing him, then the Fate Harvest. Because talks come 12 real hours apart and bond steps need affection 45–75, all of the following reach the player *after* that:
   - **t02** "A Letter in an Old Man's Hand" (also gated to ch3) asks "Will you have to fight him?" and plans to "pull the old soul off him".
   - **Bond step III** sets "the Script's moment" at "the Azure Mist tournament", with "Elder Mo told him to watch". M3 says "after the tournament lightning".
   - **Bond step IV** asks you to spare him, "out of mercy or to let the leek grow", which can't be chosen if you already harvested him.

   *Suggest:*
   - Make step III the Script's *second* try, "at the Azure Mist lotus rites", and drop "Elder Mo told him to watch" (the ring is empty on the Harvested path).
   - Reword step IV as "whatever you did with his luck, let him live, and let her be the one who tells him what he became".
   - Rewrite t02 as a letter that comes after the wet grass.
3. **Two "death days".** M4 is "the date the Script set for her death", spent with you. t10 opens "Today is the day I was supposed to die" and has her planting at dawn. Both need affection 78 and the finished quest, so they can play in either order. *Suggest:* give t10 `minMilestones: 4` and make it "the day after".

**Su Tang**
4. **t03 "Gossip Hour, Unofficial" and M1 "Gossip Hour" are the same scene.** Both have Han Feng owing a chicken, Lu Chen and the dummy, and "I've told you a hundred secrets, you've told me none". *Suggest:* give M1 new items (it is the official gossip hour, now with an agenda).

**Ming Yue**
5. **Her bond banquets (steps II and III) come after Chu Tianming's arc ends in ch3_b5**, but still treat his charm as live. *Suggest:* step II becomes a Correction: "Whatever you did with his luck, Heaven lends him one more night of peach-blossom charm."
6. **Her backstory and Liu Qing's contradict each other.**
   - Ming Yue: both were sold onto a Crimson-river boat and bought their freedom together; then came the quarrel on the dock, four years ago.
   - Liu Qing: sold to the Jade Pavilion; she bought Ming Yue's contract eight years ago; and in her bond step III Ming Yue is "inside the burning wing".

   *Suggest:* keep Ming Yue's version (about 20 scenes and her ending use it) and rewrite Liu Qing's to match. "Twelve years" becomes eighteen in both romance notes.
7. **Liu Qing can be at Cloudpeak while Ming Yue's t03–t09 say they haven't spoken in four years.** The pair arc `pa_no_sour_notes` (ch5) shows them as lovers, possibly before t09 reunites them. *Suggest:* add `flag: "bond_mingyue_complete"` to that arc, and consider gating Liu Qing's arrival on it too.
8. life09's villain option "Every hero I've eaten" needs `req: { flag: "ye_xuan_harvested" }`. life10 can play after ch11_b4, where Chu's Echo was already destroyed: "Heaven writes him again…".

**Bai Ruoxi**
9. **Her talks replay her milestones** (part of item 1).
   - t08 replays the M2 kiss, but its noble and villain options have no kiss, which contradicts M2 if it already played.
   - t10 replays M4.
   - t06 and t07 open with bond step II and III text.

   The chalk-mark counts drift for the same reason. *Suggest:* `minMilestones: 2` on t08 and `4` on t10, each rewritten as the aftermath. Then fix the counts once the order is fixed.
10. **life04 to life06 can play before chapter 6.** They mention the frozen lake, Leng Shuang and Qin Haoran's fate. Add `minChapter: 7` to `ruoxi_life04`; life05 and life06 follow through the chain.
11. **Her duel record with Qin Shuang is told four ways:**
    - her pack: one draw, "losing to none";
    - ch6_b2: eleven duels, no loss admitted;
    - lifeF and pairArcsA: fourteen duels, seven each;
    - talksB: Ruoxi won.

    *Suggest one canon:* fourteen duels, seven each, and one draw on a frozen river.
12. **Co-stars who may not be recruited:**
    - t02 S3 is all Ming Yue;
    - life02 has Qingxue in all three beats.

    t09 invites Qin Shuang to Cloudpeak, where she may already live, and the invite flag from t02 is never read.
13. **Joint scenes pair her romantically with Qingxue** (`first_snow_spar`). The bible gives Ruoxi no female pair. The same goes for Chi Lian × Ming Yue and Yan Ming × Dugu Xue. *Decide:* add these pairs to bible §7, or keep those scenes to the player.
14. **Her biggest life choice is never used.** In life04 she either becomes Bai clan head or founds her own school. Neither flag is read anywhere: not later in her talks, not in her ending. Also, life01's "Both" option sets only the day-count flag. *Suggest:* one variant line per choice in the devoted ending, and a line in life06.

**All four**
15. **Choices that are never followed up.** These flags are set and never read anywhere (they only show in the Pulse flag list):
    - **Lin Yue (13):** the most visible are `linyue_spies_on_mo` (you ask her to spy on the ring) and `linyue_letter_warned` / `linyue_letter_dictated`.
    - **Su Tang (7):** the most visible are `sutang_spreads_saint` / `sutang_spreads_fear` (what the teahouses say about you) and `sutang_ran_lin_hao`.
    - **Ming Yue (7):** among them `mingyue_life_tour` / `mingyue_life_hall_ear`.
    - **Ruoxi (6):** among them `ruoxi_life_bai_head` / `ruoxi_life_own_school`.

    Each is a cheap callback: one option or one line in a later talk or ending.
16. **Repetition.**
    - Ming Yue says "darling" 218 times in about 34,000 words.
    - Ruoxi has 36 "eleven"s and 11 "not a compliment"s.
    - Lin Yue's "medically" and "healers are…" carry many of her jokes.

    Trimming about a third of each would help.
17. **Talks that restage a bond-step completion verbatim** (Lin Yue t05 and t07, Su Tang t07, Ruoxi t06 and t07, and about 15 more companions). The player has just read the completion line, then the talk opens with it again. *Suggest:* open these talks a beat later.
18. **Idle thoughts are never shown.** `idleThoughts` is authored for every companion but nothing in `src` reads it. Either wire it to the companion card, as the framework doc intends, or stop maintaining it.

## Notes on the medium

**Scenes to copy**
- **Lin Yue**
  - t01, the pulse that won't count: the healer's metaphor *is* the flirtation.
  - life01, the black thread in a lacquered box: burn it or keep it facing the sky. life10 pays off both.
  - life09: writing the names the Script erased into her herb book.
  - The Living Together first kiss "In Front of the Whole Queue" and first night "Two Pillows, Not Hidden" are the model for the bond-order rule: each names its milestone and plays the opposite note.
- **Su Tang**
  - t05, "The One She Sold Wrong": a comic character's worst secret, told in short, flat sentences.
  - t09 and life09: "the girl Heaven cannot see". Being unnamed in the Script becomes her power. This is the best use of the premise in this set.
  - life06, Plum in Ye Mo's kitchen: a real dilemma (one more night of listening, or bring her out now) with a conscience flag that pays off.
- **Ming Yue**
  - t06 villain: her ear for lies catches the *player's* sour note.
  - life07, "A Sour Note": a quarrel where she hears each answer differently.
  - life10: the Echo that is perfectly in tune, and "perfect is the tell".
- **Ruoxi**
  - t03, "Fight Like Grief".
  - t06 villain: "I was thrown out for objecting to the stage directions."
  - life10: she fights "like Grandmother, not like her art".
  - The tally wall runs through her whole arc: losses, then days, then the names of the dead.

**Reactivity:**
- All four react in their own voice to the chapter choices nearest them (Lin Feng ch2, Chu Tianming ch3, Qin Haoran ch6, Ye Xuan ch8, Cang ch9).
- Their own flags mostly pay off within their life talks.
- The weak spots are items 14 and 15: big choices with no echo later.

**Voice and address:** all consistent.
- Lin Yue: "Senior Brother", and "Xuanye" when brave.
- Su Tang: "Sect Master", and "Xuanye" in private later.
- Ming Yue: "darling".
- Ruoxi: no title, no contractions, "Partner" after M5.

No romance with men. Domain rulers stay at their courts or visit. No spoilers before their chapter after the fixes.

## Method

The scripts are now in the repo, in `scripts/narrative/` (`dump.ts`, `overlap.ts`, `fades.ts`, `unread-flags.sh`). Originally:
- **Dump.** Load every pack, talk, moment and Living Together pack through `tsx`, and write one readable text file per companion: profile, bond quest and milestones; talks with their unlocks, options, gates and flags; moments and Living Together.
- **Overlap.** Split each milestone `sceneText` and bond `completionReply` into sentences, and list every talk that contains the same sentence. This finds the replays in item 1, item 17 and the Su Tang item.
- **Fades.** List every main talk (t01–t10) with an `isFadeToBlack` option, with its unlock. All 31 women have one.
- **Unread flags.** For each `setFlag` in the companion files, count quoted uses of the flag anywhere else in `src`.

## Decisions taken (director's pass)

The owner gave the director the same mandate as in Session 1: decide, implement, and write new
material where it helps. Everything below is done and pushed.

**1. The order of firsts, game-wide (all 31 women).**
- Every main talk with a fade-to-black now waits for milestone 4 (`minMilestones: 4`) and reads as a *later* night that remembers the first. Where a talk's other stages only make sense before intimacy, its fade became a near miss that sets the milestone up instead:
  - Lin Yue t08: "On the night I was written to die."
  - Ming Yue t08: "I'll write us a duet."
  - Wan'er t07: "the dress rehearsal".
  - Shen Lian t09.
- Talks that replayed the first kiss wait for milestone 2 and are now a second kiss:
  - Su Tang t08: "it was never a sample".
  - Ruoxi t08: "Sixty-Two".
  - Qingxue t08: the second snowfall.
  - And fifteen more.
- Talks that staged the milestone-5 ceremony are now its eve:
  - Ming Yue's song is one bar short until the ribbon is tied.
  - Qingcheng's seals are still unpressed.
  - Hua Qing's "Eleven was never a good number" leaves "Twelve" for the ceremony.
- About 40 talks that opened by repeating a bond step's completion reply now open a beat later. This includes the men.
- Result: the overlap script finds no woman's main talk repeating her M2, M4 or M5, against 145 overlap rows before.
- The rule is now in the bible (§2): milestone 2 is the first kiss and milestone 4 the first night; scenes before them are near misses, and scenes after them remember them.

**2. Lin Yue and chapter 2.**
- t02 is now a letter from her brother that she couldn't bring herself to open until after the wet grass.
- The lightning comes at the Azure Mist lotus rites, as the Script's second try. Bond step III, M3 and t07 match, and nothing depends on Elder Mo still being in the ring.
- Bond step IV: "whatever you have done with his luck, let him live."

**3. Two "death days" (Lin Yue).** t10 waits for M4 and is now the morning after the night she was written to die.

**4. Su Tang's gossip hour.** M1 is now the *official* gossip hour, with a bell, new items, and the Sovereign's one secret: he can't whistle.

**5. Ming Yue's banquets.** Bond step II is now a Correction: Heaven lends Chu Tianming one more season of charm, whatever you did with his luck.

**6 and 7. Ming Yue and Liu Qing: one history, and nothing together before they make up.**
- The shared history (the boat, four years since the dock, eighteen years together) is applied across:
  - both packs, talksB and lifeB;
  - the reach-outs, the pair arc, the court and joint scenes;
  - the roster and storyQuests.
- New engine features:
  - `unlock.waitsFor` on talks: the talk waits for a flag without holding up the ones after it, the same way talks already wait for a co-star.
  - `flag` on court scenes and joint scenes.
- Liu Qing's talks, court scenes, joint scenes and pair arc that show the two together now wait for `bond_mingyue_complete`.
- Liu Qing's bond step III now has Ming Yue, four years silent, first through the door of the burning wing.
- Ming Yue's M3 is now the part of the dock she never said, not a retelling of t03.

**8.** Ming Yue life09's "Every hero I've eaten" became "broken", so it is true on every path. Life10's Echo is "one more copy".

**10.** Ruoxi's life04 waits for chapter 7, so she is not summoned by a Queen she has not yet met.

**11.** Ruoxi and Qin Shuang: fourteen duels, seven each, one draw on a frozen river. This is in the bible, her pack, ch6_b2, lifeF and talksB.

**12.** Ruoxi's t09 no longer invites Qin Shuang to the mountain she may already live on. The note is left on her weapon rack, and the challenge is in the arena.

**13. Joint scenes.** Kept. The bible now explains that "close" invitations are nights two trusted friends share *with the Sovereign*, not a romance between them.

**14 and 15. Choices that now matter later.**
- New options pick up choices that were never mentioned again:
  - Lin Yue: spying on the ring, and the letter you once dictated in her voice.
  - Su Tang: the saint story or the silence in her teahouses, and the acorn plan.
  - Ming Yue: the tour or the Shadow Hall.
  - Ruoxi: clan head or her own school, when the Queen summons her.
- The epilogue's Fate Ledger now has 17 lines for these four companions' life choices: the clinic, the teahouses, the boat, the clan seal, the Queen, and more.

**16.** About 57 of Ming Yue's "darling"s are removed (a third of them in each scene file).

**18. Idle thoughts are shown.** On quiet days the companion card shows one private thought per real day. More open as affection grows, and thoughts naming someone who hasn't joined yet are skipped.

**Left for the next sessions**
- Some men's talks still share single lines with their milestones (Lu Chen, Han Feng, Gu Wen, Yan Feiyan, Tie Shan, Yan Luo, Mo Qing). These read as echoes, not replays, but they should be checked when those companions are read.
- **Edge case:** the "eve" talks open at affection 85 and M5 at 92. A very fast player could see the ceremony first. A `maxMilestones` unlock would fix this if it ever shows up in play.
- Ming Yue's bond step I (mending the pipa) can come before t03, which still shows it cracked.
- Ruoxi's life01 "Both" option only sets the day-count flag.
- M1 and M3 overlaps with early talks remain for several companions (Hua Qing t01, Chi Lian t01 and t03, and others). Check them in Sessions 3–5.
