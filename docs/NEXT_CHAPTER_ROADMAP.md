# The next chapter of Sovereign of the Fated Dao

**Purpose:** Plan the game beyond the current art and UI overhaul. A beautiful, personal idle RPG/dating sim/visual novel with memorable companions, long-running stories and enjoyable short or extended sessions. It should feel like returning to a living cultivation world, not a daily checklist. This is a roadmap, not a request to change gameplay or ship a build now.

## 1. What is already here

This review uses main at `4e10c7c53bebf21939256bc0070d1fd657f075af`, the [Story Bible](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/docs/STORY_BIBLE.md), chapter and companion data, representative dialogue, and game systems. The story Bible and all 12 main chapter files were reviewed. Structural counts and representative side stories were examined; every line of the hundreds of companion scenes and all runtime routes have not yet been individually reviewed.

| Content | Current inventory / notes |
|---|---|
| Main campaign | 12 original chapters, 88 main beats in actual chapter files, three paths/endings. The bible's older approximate count is smaller. |
| Progression | 18 cultivation realms, including four Beyond realms after the Script's ending. |
| Companions | 41 story packs, ten realm maidens; personal tales and five milestones per character. |
| Dialogue | 410 main companion talks + 410 Life Together talks (ten of each per companion), typically multi-stage; 410 everyday moments. |
| Social world | 57 court scenes, 25 Entwined Fates pair arcs, 28 multi-companion Ties, 40 three-part Reign Tales (seven after the ending). Visits, favours, undertakings and work dialogue cover the cast. |
| Activities | Table games, wishes, personal pastimes, Spirit Walk, court life, ventures, work together, calls and gossip. Existing greetings already remember choices, time apart, rounds and moods. |
| Visual baseline | Candidate coverage log reports 41 gather/craft poses, 82 companion work poses, 7 hero combat poses, 41 companion combat figures, 140 creatures, 83 gathering props, 4 crafting props and 6 maps. Coverage is not visual quality acceptance. |

References: [chapters](https://github.com/fredjecarette-lab/DAO-Sim/tree/main/src/data/story/chapters), [companion catalogue](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/data/companions/index.ts), [visits](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/game/visits.ts), [table interaction](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/game/gameTable.ts), [art coverage evidence](https://github.com/fredjecarette-lab/DAO-Sim/blob/codex/yunxi-conversations-07/docs/qa/yunxi-07/checks/final-coverage.log).

The creative premise is excellent: Mo Xuanye is the misunderstood ancient sovereign resisting a corrupt Heavenly Script and discovering what it means to protect people rather than fulfil a predetermined role. Retain the emotional scars, tragic revelations and the cast's agency. The story bible's original pacing targets the finale around month three or later, with plenty of side content. Do not equate longevity with grinding or introduce artificial waiting merely to stretch the game.

## 2. First priority after the visual overhaul: find the stories already here

The game itself documents a real discovery issue: the owner's 31 December save had seen **1 of 39 Concord scenes** and **7 of 49 petitions**. [Tonight](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/game/tonight.ts) already attempts to surface one meaningful thing per day and does not penalise postponement. Expand this rather than introduce another quest board.

- A calm, spoiler-free invitation on the Abode: one rewarding thing to do now, and an alternative. Distinguish a quick chat (roughly 2–5 minutes), a scene/activity (10–15 minutes), or a longer story segment; let the player choose a favourite companion or discover someone neglected.
- A "continue where we left off" entry point, reliable dialogue resume after interruption, a short optional contextual recap. Preserve no-pressure play, no streaks or missed rewards.
- Make the presence and next story beat of familiar characters legible without dumping lock requirements into the UI. `visitNew` currently checks favours/scenes/asks but not all unseen visit topics; audit whether valuable conversations are surfaced.
- Audit real early, mid, and late saves, a favourite-focused route, and a return after 72 hours. Use existing late simulation and unlock logic to measure available, completed and blocked stories, avoiding spoiler-heavy UI or a new compulsory daily system.

**Acceptance:** a player can discover an authored scene they would otherwise miss and resume a story after a short interruption. Verify across saves, no changed unlock rules or artificial repeat rewards.

## 3. Make companion relationships feel lived-in

The strongest writing is the ordinary human detail alongside the cosmic stakes. Existing examples: Yun Xi's six-chapter *The House with One Door*, Lin Yue's medicinal experiments in *This Won't Taste Bad*, Chi Yue's *The Cup She Couldn't Break*, Su Tang trying to bring the sect together for dinner, Han Feng's kitchen dispute. These are strong models for character-specific sequels, not generic daily tasks.

- **Living presence:** a companion's current activity, place, time of day and plans should feel connected across visits, table games, work, strolls and the sect map. Use existing game state and authored character habits; avoid pretending full simulation exists when it does not.
- **Remember what mattered:** build on visit answers and recall, table gossip, work threads, book journal, Chronicle, standing and prior choices. Let a detail remembered in conversation appear in a later visit or a small scene: a gift made together, a promise fulfilled, a shared joke, a decision during a relationship milestone. Prioritise a handful of meaningful recalls, not endless relationship points.
- **Distinctive rituals and collaboration:** each companion's existing craft, pastime, temperament and preferences should shape activity variations. A scene can acknowledge a completed shared project, favourite place or seasonal memory. Different characters should remain recognisably themselves even after many months.
- **Sequel chapters:** design short 3–6 part arcs with a personal goal, choice that is remembered, brief activity, persistent visual/world consequence and a later check-in. Examples to develop after canon review: Yun Xi's first seasonal change at her goat hut, a Lin Yue/Su Tang clinic and kitchen collaboration, Ye Mo's private habits against her regal public presentation, the impact of Chi Yue's handmade cup.
- Keep romance consensual and adult, faithful to character personality and relationship milestone timing; elegant romantic styling and intimacy appropriate to each established scene. Preserve non-romantic brotherhood and other interpersonal relationships. No generic automated dialogue that invents canon or undermines character identity. Existing optional free talk can complement, not replace, high-quality authored writing.

**Acceptance:** choose one exemplar companion, build a small interaction that remembers a prior choice across two existing systems and returns later in a natural way. Test first kiss/night milestone ordering, player-name placeholders, all three alignment paths, old saves and repeated visits. Avoid adding new persistent fields if existing state can express the change.

## 4. Gameplay presentation: a world worth watching

The player spends considerable time in repeated idle actions, so upgrading these scenes has a disproportionate long-term payoff. They already have good foundations; a compelling overhaul should not throw them away.

| Vertical slice | Visual direction | Existing foundation |
|---|---|---|
| Forge | Painted workshop with believable depth. Hammer anticipation, contact, sparks at anvil, recovery, finished blade inspection; light changes with the actual forge fire. | [CraftStage](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/components/skills/CraftStage.tsx), existing lit/unlit matching rooms and recipe-coloured effects |
| Bamboo gathering | Choose a logging or mining scene first; action follows plant/tree/rock contact, resource changes on yield, distinct rest and collected-resource pose, subtle wind/light behind figure. | [GatherStage](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/components/skills/GatherStage.tsx), [work pose guide](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/data/workPoses.ts), registered props |
| Early hunt | A cinematic but readable encounter: layered region strip, anticipation/strike/impact/recover/defeat states, distinctive enemy silhouettes and ally combat poses, quiet rest; correct reward and death timing. | [HuntStage](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/components/world/HuntStage.tsx), existing engine-driven hunt view and [combat-check](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/scripts/combat-scene-check.ts) |

Current scenes have two work poses plus rest and yield, art-scaled variants and effects; companion pairs depict wind-up/action, so coverage is strong but their action sequences can become more expressive. For agreed vertical slices, author 4–6 distinct contact-aligned poses with matching proportions, hand/tool contact and foot anchors. Add deliberate easing and holds, small local animation (hair, cloth, steam, sparks, falling leaves), layered scenery and perspective shadows. Avoid full-body bobbing, repetitive generic particles, rapid unrelated cuts or full-frame video per loop. Vary work with favourite companions, but keep the idle action meaningful when played alone. Redraw the cropped alchemy yield pose specifically noted in workPoses rather than re-enable it.

**QA:** same real save, 360/390/430 px in both themes; work yield and strike/kill timing match engine, motion off works, idle/rest and backgrounded/resumed state stop correctly, no thermally excessive effects or new gameplay/reward logic. Run relevant existing stage labs, full engine checks and documented combat check for hunting. Compare actual APK/dist bytes.

## 5. Sect and world map refresh

These can make the cultivation world feel tangible: painted mountain paths, recognisable halls, rivers, distant regions, weather and light, a companion actually standing near their workplace.

- The existing [MountainSectMap](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/components/sect/MountainSectMap.tsx) and [InkWorldMap](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/src/components/world/InkWorldMap.tsx) already have navigable markers, routes, building-tier rings, day/night and ambience. Their canvases are 1000×1560 and 1000×2600. Use the existing [map registration guides](https://github.com/fredjecarette-lab/DAO-Sim/blob/main/scripts/map-guides.ts) so new art and interaction landmarks align.
- Start with one region in the world map and one cluster of sect halls. Build visual hierarchy and readability for locks, upgrades, places and current destination. Avoid markers and labels covering key art. Show actual in-game unlocks and relationship/visit presence where available.
- Consider gentle zoom-to-region/local detail after mastering a narrow phone layout; preserve simple tapping and back affordance, scroll position, route and unlock logic. Keep bespoke realm entrances special.

**Acceptance:** 320–430 px tests for taps, selected/locked state, location labels, scroll and return, both themes, motion settings and performance. Same geography and gameplay as baseline.

## 6. Beyond the ending: meaningful life after Heaven's Script

The four Beyond realms already exist (Unbound Heaven, World Bearer, Primordial Origin, Nameless Dao). Extend only after the current story routes and side content are discoverable and high-quality.

- Consequences of the final pen choice and chosen law: the world responds, companions have their own decisions, the sect rebuilds or adapts. Do not invent a bigger villain that invalidates the ending.
- Revisit early regions, unfinished personal goals and old institutions in changed circumstances. Connect existing codas, Chronicle and seven post-ending Tales. Make each new chapter a genuine change to life rather than another numeric gate.
- Seasonal and episodic successor stories: a small number of beautiful, carefully written chapters per arc with existing place art and portrait variants wherever appropriate. New art for meaningful turning points, not a custom image for every disposable line.

## 7. Make expansion sustainable

The current base APK has about 6.61 MiB to spare under GitHub's 2 GiB limit and the art workstream's larger candidate has not built successfully. Avoid another separate repository: it will not solve the package ceiling and risks divergent game state and updates. Explore versioned optional downloadable art packs that are available offline once installed, with stable asset IDs through `src/data/artRegistry.ts`, verified release manifests and local caching, existing master artwork intact, full and appropriately sized tile/icon variants, core story and UI assets always available, fallback art for missing packs, old saves independent of pack storage. Each downloadable artifact must satisfy its own release constraints. This is a technical feasibility study, not approval to move files or change the app yet.

Before scaling either workstream, measure exact candidate APK and profile bundles, investigate build-memory failure, and establish an actual Android test install/update route. Keep main untouched pending QA and owner approval.

## 8. Order of work

1. **Now:** approve Yun Xi's art exemplar and generic UI in both themes. Stabilise integrated build and package budget.
2. **During visual overhaul:** prototype forge, gathering and hunting presentation; repaint maps with registered targets; expand only after proven vertical slices.
3. **Immediately after art/UI:** improve discoverability and interrupt/resume using existing Tonight and companion routes.
4. **Next:** one living-companion memory/relationship exemplar; review at each milestone with the owner, then expand to favourite and less-seen companions deliberately.
5. **Over months:** authored successor arcs and Beyond stories, plus curated visual/content packs that fit the app's installation constraints.

## 9. Remaining narrative review

Inventory is a starting point, not a claim that the entire script has been individually checked. Review the 820 talks, personal tales/milestones, everyday moments, courts, Ties, Concord, Realm Hall/visits/undertakings, both early and late routes in chapter order and character sets. Record gate, preceding events, canon detail, relationship stage and cross-story recalls; spot-check runtime paths and save/reload behavior. Prioritise Yun Xi, favourite characters and the main narrative first, and update the roadmap as new evidence emerges. Preserve existing narrative quality; no wholesale rewriting merely for novelty.
