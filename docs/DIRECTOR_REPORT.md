# Director's report (narrative audit, Session 6)

How well the game uses the visual-novel / dating-sim form, and how well the writing ties into the
idle game. I played it as a player would, measured it, implemented the cheap improvements, and
ranked the rest. This is the Markdown copy of the published report page
(https://claude.ai/artifact/M1RRFcd4iU6t6U4gRfiwrA, private to the owner until shared).

## Update after Session 7

The four open items of the top ten (4, 7, 9 and 10) were done in a follow-up session; see
`docs/AUDIT_SESSION7.md`. Talks that notice the idle game: 6% → 11%. Dispatches that read the player's story:
2 → 20 of 50. A typical playthrough's scenes that react to the player: 37% → 41%. Two more faults found on the
way are fixed: dispatch outcomes were shown only in the sect log, and nine rumours could be told as news after
their chapter was decided. The Sovereign's name now follows character creation everywhere (it was written out in 205 places).

## The verdict

**The writing is AAA. The machinery around it was hiding it.** After five audit sessions the prose,
the voices and the order of firsts hold across 1.5 million words. What a player actually saw was
weaker than the data: every talk showed raw asterisks, a locked option kept naming the choice you
didn't make, the main story never remembered a single decision, and the idle game's biggest moment
(a breakthrough) said nothing in the story's voice. Those were cheap to fix, and are fixed.

What remains is mostly **reactivity to the idle game**. Choices are remembered well (54% of talks
read a flag), but only 6% of talks notice the Sovereign's realm, renown or dread. That is the one
place where the two halves of the game still feel like parallel games, and it is the top item below.

## What the player sees (play-through)

I started a fresh game in Playwright and followed the tutorial (character creation, spirit root,
the first breakthrough), then loaded crafted saves built from the real data for chapter 4 and for a
finished run. Screenshots at deviceScaleFactor 1.

- **The first hour** is strong. The prologue is in the world ("Fate Sight · Memory of your first
  life"), the tutorial speaks in the Script's terms, and Lin Yue arrives within minutes. Two faults:
  the prologue's vow said "all Nine Realms" (the world is the Nine Provinces everywhere else: fixed),
  and the breakthrough result was pure numbers, so a failed first breakthrough ("Qi Backlash") felt
  like a penalty rather than a Correction (fixed: a line per realm, and a Correction line on failure).
- **A talk with a locked option** (Su Qingxue, "A Tactical Error"): the scene card and the reply
  bubbles printed `*The second snowfall of the winter…*` with the asterisks showing. This was on every
  talk in the game (fixed: actions render in italics). The locked option reads "Req Nascent Soul", which
  is exactly right. Action prompts were wrapped in speech quotes (fixed), and the stats line said
  "Flag: Su Qingxue: Snow Kiss" (now "Remembered: …").
- **A pair arc** (The Marquis's Red Letter, The Sabre of Black Reed Pass): reads beautifully; the
  outcome stays above the next step with its rest timer. The ✦ choice for a closer bond is the model
  for surfacing hidden options.
- **A court** (Yun Xi's Lotus Pavilion): tribute, one news item, a petition and a greeting. The
  greeting depended only on the bond stage; it now notices growth (with renown 85 the first visit plays
  "Three righteous sects sent envoys up my terraces this month, and every one of them asked after you
  before he asked after the springs").
- **The epilogue** (a finished run, 25 companions, the Pen broken): one scrolling page of about
  4,400 words (19 minutes). The flag fates were a flat list of 64 paragraphs in story order, so a
  companion's fates were scattered among the Sons of Destiny's and the realms'. Now the world's fates stand alone
  (about 20), each companion's own fates sit under her ending, and the minor court is folded behind a
  toggle.

## Measurements

`npx tsx scripts/narrative/measure.ts` (new). Before = the session's starting commit.

| Measure | Before | After |
|---|---|---|
| Typical playthrough: scenes that react to a choice or the idle game (319 scenes: the central ten's talks and milestones, the main story, the 8 earliest pair arcs, 25 dispatches, 10 court visits) | 31% | 37% |
| … that react to the idle game (realm, renown, dread, path) | 4% | 7% |
| Talks that remember a choice (all 820) | 54% | 54% |
| Talks that react to the idle game or path | 6% | 6% |
| Main-story chapter openings that recall the last chapter's choice | 0 of 11 | 11 of 11 (33 lines) |
| Pair arcs with an idle-game choice | 3 of 25 | 25 of 25 |
| Court greetings that notice growth | 0 | 30 (3 per court) |
| Dispatches that read the player's choices | 2 of 50 | 2 of 50 |
| Locked talk options that say what they need | 100% (all 1,128 show a reason) | 100% |
| … that can never open (a callback to a choice made the other way), shown forever | 630 | 0 (hidden once the choice is closed) |
| Epilogue, typical finished run | ~64 fate paragraphs in one list + 10 realms + 25 endings ≈ 4,400 words | the same words, grouped: ~20 world fates; each companion's fates under her ending; minor court folded |

**How often a player meets each system** (content and pacing):

| System | Content | Cadence | Runs dry |
|---|---|---|---|
| Main talks | 410 (10 per companion) | one per companion per 12 h | ~5 days per companion |
| Life talks | 410 | after milestone 5, 24–72 h rests | months |
| Milestones / bond steps | 205 / 164 | by affection | with the arc |
| Living Together | 667 | one activity per companion per real day | replays allowed |
| Reach-outs | 289 | up to 4 a day across the court | ~10 weeks |
| Pair arcs | 25 arcs, 96 steps | 20 h between steps, 3 at once | ~5 weeks |
| Court scenes | 57 | 2 a day, plus 3 observed | **~2–3 weeks**, then generic templates |
| Joint scenes | 23 | once each, after milestone 4 with both | late game |
| Dispatches | 50 | repeat once all are seen | ~3 weeks, then repeats |
| Domain courts | 10 courts, 8–10 news each | hold court hourly | news after ~10 visits; greetings repeat |
| Echo talks | 129 | only after a rebirth | — |

## What's strongest (models to copy)

1. **Choices remembered in the companion's own voice.** 54% of talks read a flag, and the best name
   their source in the option: "[The thread]", "[Asked every day]", "[Never property]". Now a chip says
   "Remembers your choice" too. Model: Lin Yue's thread (life01 → life10), Su Tang's Plum (life06).
2. **The payoff milestone.** A milestone that answers a talk instead of retelling it: Qing Mo's
   ink-seller, Xuan Ji's three cups, Leng Shuang's thirty-one drafts (Session 4).
3. **Motifs as a private language.** Qingcheng's wine drop, Qingxue's seventh stance, Shen Lian's
   pulse, Wan'er's front row: each returns in a new key from first talk to epilogue (Session 3).
4. **The Script's second try.** Thirty bond steps, the campaigns and the courts share one rule: the
   Script tries again and the world reads true on all three outcomes (Sessions 4–5).
5. **The order of firsts as a system.** The bond story owns the first kiss and the first night
   everywhere; side systems (shared nights, weddings, the pavilion) are the reward for reaching them.
6. **Idle growth in her mouth, not a stat line.** Hua Qing's wards bow; Han Feng sits outside your
   door through a failed breakthrough; and now Feng Zhi's weiqi stones creep towards you ("Your qi has
   grown heavy enough to cheat without meaning to"), Ye Mo's courtiers move their knives to the far
   sleeve, and Yan Feiyan drinks first for once ("Then for once the list is in the right order").
7. **A scene in one exchange.** `cs_mask_and_believer`, `cs_ledger_no_debts` (court scenes);
   `pa_price_of_a_secret`, a three-step exam where the lie carries through (pair arcs).

## What's missing

- **The idle game in the talks.** 48 of 820 talks notice realm, renown or dread. Pair arcs and courts
  now all do; the talks, where the player spends most of their reading, mostly don't.
- **The main story's middle.** Chapter openings now remember; the 62 other beats are fixed text.
- **Dispatches repeat without remembering** (2 of 50 read a flag), and they are among the most-seen texts.
- **Court scenes run out first** (57 authored, ~2–3 weeks), after which the Inner Court falls back on
  generic templates.
- **Time away is felt only in numbers.** The welcome-back reaction exists for the closest companions;
  the away summary itself is a ledger.
- **Nits seen on screen:** the first bubble shows the disposition stage as an "Inner thought"
  ("Thawing Beneath the Frost"); the talk hint ("Complete Personal Quest Ch. I & reach 3♥ … before
  romantic flirting") is developer language.

## Top 10 improvements by impact

Cost: S = an hour or less; M = half a session; L = a session or more.

| # | Improvement | Impact | Cost | Status |
|---|---|---|---|---|
| 1 | Render `*actions*` as italics in talks; action prompts without speech quotes | Every talk looked unfinished | S | **Done** |
| 2 | The main story remembers: a recall line at each chapter's start for each outcome of the last chapter's decisive choice | The spine of the game now notices you | S (33 lines) | **Done** |
| 3 | Hide roads not taken (locked callbacks to a choice made the other way); keep every lock that can still open; "Remembers your choice" chip on callbacks | Choices feel remembered rather than withheld | S | **Done** |
| 4 | One idle-game option (realm, renown or dread) in a mid-arc talk of every companion, as a reaction inside an existing scene | Talks go from 6% to ~11% idle-reactive; the biggest remaining gap | M–L (41 options, a helper) | **Done** (Session 7: 41 options, 11%) |
| 5 | Idle hooks in every pair arc and every court | Growth answered where the player returns | M | **Done** (22 arc choices, 30 greetings) |
| 6 | Epilogue grouped by companion, minor court folded | 19 minutes of reading becomes a portrait gallery | S | **Done** |
| 7 | Dispatches remember: `text: (s) => …` branches for the 20 most-seen | The most repeated text stops going stale | M | **Done** (Session 7: 20 of 50) |
| 8 | Breakthrough results in the Script's voice | The idle game's biggest moment carries the story | S | **Done** |
| 9 | More court scenes, or a rest rule that spaces the 57 over the whole game | The Inner Court stops falling back on templates after ~3 weeks | L (writing) / S (pacing) | **Done** (Session 7: one new scene a day) |
| 10 | Use the new milestone flags (`ms_<id>_<n>`) in pair arcs and petitions: a real shared night or ceremony callback instead of a near miss once both have reached milestone 4 | Side stories follow the bond story | M | **Done** (Session 7: `outcomeAfter`, three near misses land) |

## Decisions this session

1. **Locked options that can never open are hidden.** 630 options called back to a choice made in an
   earlier talk and showed "Req: <the other choice>" forever to a player who chose otherwise. That reads
   as the game withholding, not remembering, and it spoils the road not taken. `openOptions` hides an
   option once its choice is closed (the talk that sets the flag is finished, or the main-story beat is
   past). Every lock that can still open (stats, realm, renown, a story still to come) stays visible with
   its reason, which is what makes the idle hooks work. This matches the pair arcs' rule (Session 5).
2. **Asterisks are markup, not text.** The house style uses `*actions*`; the talk view printed them.
   Fixed in the view rather than the data, so the style rule stays and the scripts still check it.
3. **The main story remembers at chapter openings, not mid-beat.** Recalling the last chapter's
   decisive choice once, beside the existing Samsara echo, is cheap, true on every path, and does not
   disturb the beats' pacing. The 62 other beats stay as they are.
4. **Court greetings that notice growth play once each.** A growth greeting replaces the stage
   greeting on the first visit its gate holds, then never repeats: it is an event, not a mood.
   Realm gates sit about two realms above where a player ends that sovereign's chapter.
5. **Every pair arc gets one idle hook, shown locked with its reason.** No `setFlag` (it would need a
   payoff) and no romance change. Labels name their source ("[Dread] …", "[Golden Core] …").
6. **The epilogue groups by owner.** A fate whose flag starts with a companion id goes under her ending;
   everything else stays in story order. The text was not cut: every line was earned by a choice.
7. **Milestone flags are derived, not only stored.** `ms_<id>_<n>` is set when a milestone is reached,
   and older saves derive it from the milestones already completed, so nothing written against it fails
   for an existing player.
8. **A pair arc that needs a co-star waits for her** (`withCompanions`), rather than blocking a step.
   Only Yan Ming and Dugu Xue's arc needs it (Tie Shan's shield); Su Tang's betting book is already the
   disciples'.
9. **"Resolve N domains (Realm)" now means that realm** (beat `targetId`, capped in
   `evaluateStoryObjective`).
10. **Kept / not done:** `opensAfterBeat` for courts (Session 5, leftover 7): court text already reads
    true on every timing, so the engine option adds nothing a player would see. The Lore Archive and
    Cinnabar Valley's text: not time-bound.
11. **Small fixes:** Chi Yue's growth greeting no longer knows his first life; Xing Lan's outcome mixed
    single and curly quotes for speech; Qingxue counts in points ("Point one"); four UI strings were in
    American spelling (rumor, armor, favorite).

## Session 5 leftovers

| # | Leftover | Status |
|---|---|---|
| 1 | The epilogue's length | Done: grouped by companion, minor court folded (decision 6) |
| 2 | Courts don't react to the idle game | Done: 30 growth greetings (decision 4) |
| 3 | City texts are static | Done: `CityDef.descLater`; Qingyun Market (ch4, ch9), Jade Harbour (ch5), the Starfall Citadel (ch10) |
| 4 | `withCompanions` on court scenes and pair-arc steps | Done for pair arcs (decision 8); court scenes already skip absent co-stars (`missingCostars`) |
| 5 | A flag when a milestone is reached | Done (decision 7); using it is item 10 |
| 6 | `conquered` counts any realm | Done (decision 9) |
| 7 | `opensAfterBeat` | Not done, by decision (decision 10) |
| 8 | Pair arcs read in full: 8 of 25 | Left for the optional full read (below) |
| 9 | Dead kiss and tryst handlers | Removed |

## Escalated to the owner

None needed a decision to proceed. Two are matters of taste worth a look:
- **The "Remembers your choice" chip** makes callbacks explicit (Telltale style). If you prefer callbacks
  to be felt rather than labelled, it is one line to remove.
- **Locked options for stats stay visible** ("Req Affection 60", "Req Nascent Soul"); only closed
  choice callbacks are hidden. If you want BG3-style hiding of everything locked, that is a one-line change,
  but it would also hide the idle hooks, which are the point.

## Method

- Played with Playwright (`deviceScaleFactor: 1`); saves for chapter 4, a court visit and a finished run
  were generated from the real data (main-story flags and talk flags picked from the data).
- Two helpers, each in its own worktree, wrote exact patches to their own files: helper A the 30 court
  growth greetings, helper B the 22 pair-arc hooks. I reviewed every line and applied them with
  `apply-patches.ts` (two voice fixes on top).
- New tool: `scripts/narrative/measure.ts`. New tests: roads not taken, milestone flags on load, a recall
  for every chapter outcome.
- `check-all.sh` was clean before every commit.

## What an optional full read should cover first

In order of what players see most and where the samples found faults:
1. **The 17 pair arcs not read in full** (chapters 6–11): the samples found co-stars, settled Sons of
   Destiny and a kiss with the Sovereign; this session added a choice to each, which should be read in
   context.
2. **The central ten's life talks** (100 talks): the most-read late-game text, and the source of most
   epilogue fates, which a player now reads together under each companion.
3. **Dispatches** (the 20 not read in Session 5), together with item 7 above.
4. **Court news and petitions of courts 3–10** (only openings were read).
5. **Moments and Living Together** (1,077 scenes, sampled one per companion).
