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
