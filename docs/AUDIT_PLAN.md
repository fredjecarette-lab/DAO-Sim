# Narrative audit plan

The full text check before new content. **To start it, open a new session and say:**

> Run the narrative audit in docs/AUDIT_PLAN.md, starting with Session 1.

There are about 1.5 million words of game text, so reading everything would use several million
tokens. This plan reads in full only what shapes the experience most, and samples the rest. Each
session below fits comfortably in one sitting. Do one session at a time and stop between them, so
the owner keeps control of their usage limits.

## Already done (machine checks, cheap, re-run any time)

| Command | What it catches |
|---|---|
| `npm run audit:text` | typos and doubled words, unclosed `*actions*` and “quotes”, spacing, leftover placeholders, misspelt companion names, American spellings (the house style is British) |
| `npm run audit:dialogue` | repeated lines, shared templates across companions, pasted profile phrases, wrong pronouns, men in romance lines |
| `npm test` | engine rules (pacing, no stacking, unlocks) |
| `codespell src/data -L empress,ore,…` | dictionary misspellings: all hits on 21 Nov were real words or deliberate (a lisp, a joke) |

All of these were clean on 21 Nov 2026. The reading below is for what scripts can't judge.

## What the reader checks (every session)

1. **Story sense:** events follow on, motives are clear, and nothing contradicts `docs/STORY_BIBLE.md` or `docs/CONTINUITY_NOTES.md`.
2. **Character:** each companion sounds like themselves and keeps their form of address. Men stay brotherhood only. Domain rulers stay at their courts.
3. **World fit:** xianxia terms are used consistently (realms, sects, the Script / the Pen / the Echoes). No spoilers before their chapter.
4. **Writing quality:** clear, vivid, no filler or clichés. Grammar and punctuation, in British spelling. Choices read as real choices.
5. **Game fit:** the text matches what the player actually did, the unlock gates and the stats. Rewards make sense. Idle progress is reflected in the writing (realm, sect, deeds).
6. **The medium:** branching that matters, choices remembered later, reactivity to the idle game, pacing. Note the best scenes as examples to copy.

**Fix as you go:**
- *Small fixes* (grammar, a wrong name, a clunky line): fix them directly.
- *Bigger rewrites:* list them in the report for the owner to approve first.

## Sessions

**Session 1: the main story** (about 70K words)
- Files: `src/data/mainStory.ts`, `src/data/storyQuests.ts`, `src/data/consequences/`.
- Read in full, in story order, and check against the story bible.
- Output: fixes, plus a list of story-level problems.

**Sessions 2–4: the 10 central companions** (about 3 to 4 companions per session)
- Who: Lin Yue, Su Tang, Ming Yue, Ruoxi, Gu Qingcheng, Wan'er, Shen Lian, Qingxue, Han Feng and Chi Lian. These are the first met and the most present in the main story.
- What to read for each, in full:
  - their pack (bond milestones), in `companions/pack*.ts`;
  - their talks, in `companions/talks*.ts`;
  - their life scenes, in `companions/life*.ts`;
  - their everyday moments, in `companions/moments*.ts`;
  - their Living Together pack, in `companions/living*.ts`.
- Check the order of their story: talks → milestones → closeness scenes.

**Note after Session 2.** Part of Sessions 3–5's work is already done game-wide: the order of
firsts (milestone 2 = first kiss, milestone 4 = first night, milestone 5 = the ceremony) was
fixed in every talk file, and talks no longer restage bond-step replies. When reading the
remaining companions, check those rewrites read well and look for the leftovers listed at the
end of `docs/AUDIT_SESSION2.md`.

**Session 5: sampling the rest**
- The other 31 companions: read each one's first talk, one milestone, one life scene and one Living Together scene.
- Pair arcs, court and joint scenes, and echoes: sample about 10%.
- Domains, lore, world and Spirit Walk: sample about 10%.
- If a sample shows a pattern problem, search for it across all the files with a script rather than reading everything.

**Session 6: director's report**
- How well the game uses the visual-novel / dating-sim format, and how well it ties into the idle game.
- What's strongest, what's missing, and the top 10 improvements by impact. Publish this as a page for the owner.

**Session 7: the director's full audit (requested by the owner before new content)**
- A full read of *all* text, not a sample, against an AAA bar: story sense, characters who fit the
  story and the world, side content and dialogue that make sense in the game, story and lore,
  and clean grammar.
- Plus a judgement on the medium: are we using the visual-novel and dating-sim form to its limit,
  and does the writing tie into the idle game so the player feels they grow?
- Split it across several sessions by file group, with the machine checks and the overlap,
  fade and unread-flag scripts (see `AUDIT_SESSION2.md`, Method) run first so the reading
  goes to what scripts can't judge.

## Saving tokens

- Start each session in a **fresh chat**: a long conversation re-sends its history with every message.
- Read files directly in the main session. Use at most one or two helper agents per session, each with a narrow brief, because every agent re-reads its own files.
- Only use browser tests if a fix changes how something is shown on screen.
- One PR per session, merged by the owner.
