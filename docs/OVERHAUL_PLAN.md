# DAO-Sim visual overhaul: production and acceptance plan

**Owner:** Frederik (final creative and release decisions). **Coordination and review:** Dotty. **Workstreams:** art/animation and generic UI. This document proposes a shared process; it does not authorise a release or change game behaviour.

## Live coordination (read every batch)
The shared [live QA handoff queue](OVERHAUL_QA_STATUS.md) is maintained on this branch by Dotty. Both workstreams must refetch **the latest version** at the start of each new batch, before committing an integration candidate and before asking for acceptance. Resolve matching open findings or report why they remain blocked. Include the QA IDs and evidence in your batch handoff. Do not copy stale instructions into a separate file. This asynchronous workflow lets work continue without the owner having to relay individual QA messages.

## Beyond the current overhaul
See the [next chapter roadmap](NEXT_CHAPTER_ROADMAP.md) for the audited story inventory, future companion interactions, presentation vertical slices, and post-ending direction. These are future priorities, not permission to change systems during the current visual pass.

## North star
Sovereign of the Fated Dao should feel like a living illustrated cultivation novel: luminous, richly rendered Chinese ink-wash character art; quiet, spacious, legible interface; realm maidens retain their extraordinary, distinct presentation. Every replacement must be visibly better than its predecessor in the actual game, not just in a standalone gallery. Preserve the existing writing, systems, saves, character identities, and unlock order. The long-term experience is a personal idle/dating/RPG/visual novel with memorable companion interactions and months of meaningful progression, designed to be enjoyable in short, interrupted phone sessions as well as longer play. Keep it comfortable to operate one-handed, silent if desired, and easy to resume; make the world and cast feel alive rather than adding repetitive progression padding.

## Ownership and handoffs
| Workstream | Owns | Handoff |
|---|---|---|
| Art and motion | Reference sheets, canonical scene art, asset manifest, cutouts, animation specifically tied to art | Old/new contact sheets; exact asset IDs, source dialogue, dimension/byte deltas, motion previews and review results |
| Generic UI | Shared controls and theme tokens, spacing, hierarchy, navigation, responsive layout, generic screens | Before/after phone screenshots in both themes; changed files, visual regression evidence, interaction and accessibility checks |
| Coordination / QA | Independent evidence review, cross-stream integration and prioritised defect list | Pass/hold decision and concrete repro/next action; no approval by assertion alone |
| Owner | Major creative decisions and release approval | Approve exemplar and release only after merged test build is acceptable |

Do not edit the other workstream's files without an explicit handoff. Shared files such as `src/components/ArtView.tsx`, `FullscreenDialogueModal.tsx`, table components, `src/index.css`, `src/App.tsx`, `vite.config.ts`, theme tokens and asset registry require coordination. Keep branches separate; rebase/merge the latest main normally without rewriting shared history. Never push to main for a preview.

## Milestones
1. **Baseline / contract:** Record current main and each work branch. Use `docs/UI_PARTS.md`, `CLAUDE.md`, `docs/STORY_BIBLE.md`, the existing art catalogue/registry and canonical story data. Baseline screenshots, build size and tests; note what is not verified.
2. **Yun Xi exemplar:** Finish a single complete production-quality route covering the existing dialogue/story art, wardrobe/poses, table/minigames and transitions. Use the best approved art as the style anchor. Verify every scene against actual dialogue and story continuity. No broad maiden batches until exemplar passes.
3. **Generic UI exemplar in parallel:** Start with shell, navigation, Abode, a cultivation/progression page, inventory/list, workshop and modal. Keep shared components from UI_PARTS; refine them instead of inventing competing control families. Paper/ink light theme and calm ink/lacquer dark theme; matte surfaces, 20 px between blocks and 18 px vertical panel padding as the documented Sleek baseline. Use whitespace, concise in-world labels, clear states and intentional amber/jade/cinnabar accents. Avoid excess borders, glow, nested frames and art-obscuring chrome. Realm halls/maiden-specific presentation are out of scope until the generic UI is stable.
4. **Integration vertical slice:** Combine candidate art + UI on a dedicated integration branch. Play the exact Yun Xi route and the generic pages on representative phone widths (360, 390, 430 CSS px), both themes, with motion enabled and disabled. Fix cross-stream problems before scaling.
5. **Controlled rollout:** Art in character-sized batches in unlock order; UI in cohesive screen families. Reuse the accepted reference and components. Review per batch; reject regressions instead of replacing all assets indiscriminately.
6. **Gameplay presentation pass:** After the first generic UI slice is reviewed, treat crafting, gathering and hunting as high-impact screen families. Audit existing simulation/state and illustrated assets before making new ones. Pick one vertical slice for each: a work scene with accurate action/rest/yield phases, resource interaction and matching props; a hunting encounter with readable transition, strike, impact, defeat/loot and idle/offline behaviour. Build art/animation in the established ink-wash style. Use varied character-appropriate poses, distinctive location/station backdrops and controlled environmental effects. Plan sect/world-map redesigns as separate navigable prototypes once core screens are stable. Do not silently change mechanics or progression. Preserve responsive rendering, saves, motion settings and APK budget.
7. **Release:** Full checks, representative early/mid/late saves, Classic fallback, Android test build/install, package size and performance. Owner reviews the combined build before main is changed. Verify release points at intended commit and includes art.

## Art acceptance checklist
- Every asset matches its canonical ID, scene, location, character age/identity, outfit, expression, story beat and props. Treat the dialogue/canon as source of truth; no invented horns, markings, accessories, or other changes without story support.
- Consistent facial landmarks, silhouette and natural proportions across angles, poses, costumes and scenes. Vary head angle and composition. Inspect hands, arms, shoulders, legs, overlaps and occlusions at full size; automated flags aid, never replace, visual review.
- Preserve the personality and distinctive adult romantic aesthetic of each adult character; scenes involving children remain strictly age-appropriate and faithful to canon.
- Rich dimensional shading, controlled highlights on silk, jade and metals, soft ink atmosphere, crisp focal detail; no plastic rendering, flattened faces, or generic redesign. The owner wants a noticeable but tasteful step toward luminosity: deeper form and contact shadows, richer midtones and restrained satin/specular highlights on silk, hair, jade, metals and natural skin (not oily/plastic). Art should sit between detailed Chinese ink wash and oil painting, retaining soft brushwork and atmospheric backgrounds. Avoid globally raising contrast, bloom or gloss; materials respond differently to light. Keep generic UI matte. Compare a small A/B lighting treatment of an existing approved character painting before adopting across the set; preserve face, pose, anatomy, outfit, composition and canon, and retain the prior version if the treatment is worse. Compare old/new side-by-side; if not clearly better, retain the original.
- Cutouts must work on both paper and dark backgrounds, without halos, holes, cropped limbs or accidental transparency. Verify small thumbnail and in-game framing, not just source resolution.
- Subtle animation: breathing, blinking, gently swaying hair/cloth and atmospheric effects. Keep hands/arms still unless specifically validated. Check seamless loops and absence of warping, detached limbs or flicker; respect idle/offscreen/reduced-motion and battery settings.
- Prepare intake manifests and review galleries via existing scripts where appropriate; keep source quality and verify actual rendered art IDs/fallbacks. Avoid accidental changes to gameplay/data.

### Mandatory character identity and wardrobe review
A pretty single image cannot pass independently of its character set. For Yun Xi and each subsequent character, maintain an approved identity sheet (neutral front, three-quarter, profile if available, full body and two contrasting expressions). Record facial shape, eye spacing/shape, brows, nose, lips, age, build, height impression, hairline/colour, and canon-specific markings; distinguish permanent traits from deliberate story/outfit changes.

For every batch create a same-scale face crop contact sheet beside the approved reference, plus full-view thumbnails to compare proportions, silhouettes, clothing and pose variety. Review each new image against both the reference and immediate story neighbours. Require a human visual verdict for every face and anatomy flag before acceptance; similarity scoring is triage, not proof.

| Category | What reviewers should check |
|---|---|
| Identity | Same recognisable face and apparent age across expressions, angles, lighting, hair and costumes; no generic 'same face' across different maidens |
| Wardrobe | Distinctive character-specific silhouettes, fabrics, colour palettes, accessories; thoughtful variation by context, season, occasion and personality |
| Pose | Deliberate variety in gaze, head angle, stance and framing; believable anatomy and natural gestures; no repeated template |
| Romantic scenes (adults only) | Elegant, sensual character-appropriate lingerie and romantic poses where the story calls for them; intentional styling, flattering composition and clear adult appearance; preserve character identity and avoid gratuitous changes |
| Story continuity | Outfit, expression, props and staging match the text and adjacent images; no invented or missing canon details |
| Quality upgrade | Better lighting, rendering, texture and composition than the old image, without losing the character or original purpose |

Record asset ID, face verdict, age/anatomy verdict, wardrobe/scene verdict, comparison to original, and pass/hold/rework reason. A major identity mismatch, anatomy error or wrong story beat is a P1 hold even if the image is otherwise beautiful. Save the best approved references for reuse; mark weak images for individual revision rather than lowering the batch bar.

### Realm maiden wardrobe premium (owner direction, 2 January)
The ten adult realm maidens should be the most visually luxurious and alluring women in the game. Aim for finely rendered, sensually elegant fashion and intricate lace lingerie where the established adult relationship/story calls for it. Make each woman's collection distinctive, not a series of palette swaps or identical poses. Preserve her established adult apparent age, face, build and personality; beauty is not a requirement to make every woman look twenty or share the same body shape. The broader adult companion cast should have more variation in build, age, appearance, clothing preferences and temperament.

For wardrobe reviews: cover silhouettes, fabric/material, construction, layered silk, embroidery/lace motifs, believable folds and closures, jewellery, appropriate hairstyle, and the particular context. Check real variation within a collection (garment cut, lace design, accent colours, accessories, poses and setting), while sustaining each character's signature identity. The styling should be sensual, intimate and elegant, not generic or gratuitous. Images of children remain entirely age-appropriate.

The following are proposed identity-first starting points, not replacements for the canonical palette, artwork or scene description. Confirm the full character biography and existing wardrobe before designing each collection:

| Adult realm maiden | Canon character anchor | Possible fashion language |
|---|---|---|
| Fairy Yun Xi | Azure Mist guardian saintess | Translucent silk layers, lotus/mist motifs, delicate silver and jade lace; reserved elegance evolving into warmth. |
| Demoness Chi Lian | Hot-spring demoness of the Gorge | Bolder fiery motifs, intricate trailing lace, confident asymmetry and warm metal accents. |
| Princess Feng Zhi | Exiled royal ruler of the Metropolis | Refined court tailoring, silk brocade, premium gemstone details and ornate royal lace. |
| Matron Xuan Ji | Widowed matriarch of Sanctuary springs | Graceful mature silhouette, flowing botanical embroidery, refined layered lace and luxurious soft drapery. |
| Queen Leng Shuang | Frostveil Snow Queen | Frost/crystalline motifs, cool silks and silver lace, regal precision; vulnerability without losing her authority. |
| War-Queen Feng Ling | Conqueror of twelve banners | Bold structured silhouettes and rich embroidery, battle heritage subtly echoed in fine private fashion. |
| Empress Ye Mo | Velvet Abyss empress | Majestic dark luxurious fabrics, elaborate lace and imperial metalwork; preserve mature command. |
| Empress Hua Qing | Upper Heavens sovereign | Celestial imperial refinement, elaborate embroidered silks, dignified mature beauty and distinctive elegant lace. |
| Saintess Xing Lan | Starfall seer of the Script | Astral embroidery and fine constellation-like lace, delicate luminous layers and adult ethereal elegance. |
| Matriarch Chi Yue | Ancient rebel who tore the sky | Distinct mature character, dramatic antique motifs, rich ceremonial fabrics and bold elegant lace; never flatten her into a generic younger maiden. |

Maintain an outfit sheet with approved character faces, wardrobe labels, palette and motifs, pose ideas and actual scene/relationship gate. Review the outfit set as a collection; accept only artwork that is both a clear quality upgrade and uniquely hers.

## UI acceptance checklist
- Sleek is the primary target (owner plays on Android); Classic must remain functional. Light and dark themes equally designed and tested. Keep distinct realm colours and immersion while preserving shared control shapes.
- Use the existing Button, Segmented, Chip, ChoicePicker, RibbonTabs, Toggle, BackLink and ProgressBar contracts. One border, consistent corners (14/10/6–8 px as documented), and a deliberate spacing scale. No decorative double frames, unnecessary copy, or competing custom controls.
- Clear primary, secondary, selected, disabled, locked, warning and progress states; do not rely on colour alone. Aim for 4.5:1 normal-text contrast, touch targets of about 44–48 CSS px, visible focus, and comfortable type. Check scrolling, long labels, safe areas, modals, back navigation and overlays.
- Confirm that image crops and text contrast hold against art in both themes; avoid covering faces, hands or focal story details. No glow that competes with the art.
- Test the real flows (not only static mockups): navigation, progress, inventory, gathering/crafting, settings, modal dismiss/back, companion navigation, minigame controls, and save/load.

## Technical and release gates
- On code/data changes: `npx tsc --noEmit`, `npm test`, `npx tsx scripts/text-lint.ts`, `npx vite build`. Run existing dialogue audit and art coverage as relevant. For hunting changes run the documented combat check. Capture command outcomes and exact commit.
- Run the app (`npx tsx server.ts`), set Sleek explicitly (`localStorage["fated-dao:ui"]="sleek"`), check both themes with representative saves and screen captures; old saves still load. Do not claim a visual or phone test unless actually performed.
- APK limit is **2 GiB**. The project docs report very little margin around Jan 1; measure `du -sb dist` for every art batch and the actual APK on the combined test build. Do not use another outDir for that measurement. Maintain headroom and no quality-damaging recompression as a shortcut; investigate asset delivery/variants if needed. No main push to test because main automatically publishes a release.
- Verify thumbnail/mid variants, no unintended giant downloads or scrolling decode regressions, and no new persistent animation work when hidden. Preserve accessibility, responsive layouts and performance.
- **Hard holds:** missing/wrong artwork; major anatomy, age or lore error; worse art; blocked or inaccessible UI; broken save/flow; check failure; missing release-size evidence or package beyond limit.

## Review workflow
For each candidate, submit:
- Branch + commit, scope, changed-file inventory and exact original/new asset IDs.
- Old/new screenshots or contact sheet; light/dark screenshots and in-game motion captures where applicable.
- Tests run/results, APK/dist size, compatibility and known limitations.
- QA verdict: **pass**, **hold** with reproducible blockers, or **needs evidence**. Severity P0 release/save blocker; P1 visible anatomy/canon/core UI failure; P2 polish; P3 optional. No merge on P0/P1 or unknown mandatory gates. Owner reviews milestones rather than every low-risk asset.

## Initial audit (2 Jan 2027)
- Latest examined main: `4e10c7c53bebf21939256bc0070d1fd657f075af`, PR #525, already standardises UI controls. Use the existing `docs/UI_PARTS.md` before restyling; do not redo recent unification unnecessarily.
- `codex/yunxi-integration` was 1 commit ahead / 0 behind that main, with 246 changed files (67 added, 179 modified), including art, dialogue modal, table/tea components and Vite config. Treat as a cross-stream integration candidate, not an art-only drop. Review its non-art diff, build and package size before any merge.
- No open issues were returned during initial audit. Screenshots, actual tests and package-size measurements have not been independently verified yet. Keep main untouched pending evidence.
- Size audit: published [app-1.0.615](https://github.com/fredjecarette-lab/DAO-Sim/releases/tag/app-1.0.615) APK is 2,140,547,976 bytes (6.61 MiB below the 2 GiB ceiling). The original branch diff adds approximately 23.83 MiB net in source WebPs, including 14.18 MiB in new tea/conversation textures. Source delta is not actual APK delta. Build the exact candidate APK without publishing; neither main push nor manual Android release dispatch is a private size check. Profile new textures and derived variants first if over budget; preserve full-screen art quality.
- UI first comparison: narrow-phone Cultivate/Abode (TopBar and BottomNav), Menu/Settings in both Sleek themes, plus one unchanged maiden entrance as a control. Do not edit FullscreenDialogueModal in the generic UI pass while Yun Xi integration modifies its art behaviour.
- For the initial Yun Xi branch, use its tea art guide and run `node --import tsx scripts/check-yunxi-tea.mjs` as part of the relevant checks. Validate story art and motion in the real route.
