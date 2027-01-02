# Overhaul QA handoff

This is the live review queue for both workstreams. Refresh it from the `dotty/overhaul-plan` branch at the start of each work batch and before handing off changes. Do not rely on a cached copy. Follow the [overhaul plan](OVERHAUL_PLAN.md). Address matching open items; report completion and evidence in your own work branch or handoff. Dotty maintains this queue independently.

## 2 January 2027, initial review

| ID | Owner | Priority | Status | Finding / next action |
|---|---|---|---|---|
| A-001 | Art | P2 | Open | On `codex/yunxi-integration`, `yunxi_flirty_alt2.webp` and `yunxi_bashful_alt3.webp` are extremely similar in facial expression and angle. Preserve facial identity but make emotion distinct through gaze/mouth/brows, posture and gestures. Compare to the approved base. Apply to other expression variants where needed. |
| A-002 | Art | P1 gate | Pending evidence | Submit character identity comparison sheet (same-scale faces + full poses), old/new story contact sheets, canon/asset-ID checks, anatomy and motion review for the complete Yun Xi candidate. Unique clothing and romantic styling for adults should reflect occasion/personality; retain age-appropriate treatment of children. Avoid repeating a face angle as a substitute for identity consistency. |
| U-001 | UI | P2 | Design pass / limited implementation go-ahead | Independently reviewed all six static screens in the three-page ink-wash PDF and UI handoff. Direction is approved for the first reversible in-game slice on the UI branch, subject to U-002/U-003. Runtime visual/interaction acceptance is still pending; no wide rollout or merge. Preserve UI_PARTS and realm maiden presentation. |
| U-002 | UI | P1 | Open | Fix the active tab brush underline overlapping the header/menu divider: reserve its own vertical space, clip within the tab strip, and keep the separator clear. At 320–430 px and enlarged text, ensure bamboo/menu ornaments never intersect titles, close controls or touch zones. Show light/dark evidence. |
| U-003 | UI | P2 | Open | Keep landscape detail on the large Meditate action only; quiet centre for label/Qi, plain pigment for compact actions, smooth focus/disabled states. Soften the shiny, beveled cultivation ring to matte jade/ink without sacrificing legibility. Check six bottom-nav icons are understandable and have accessible labels; keep action placement stable when breakthrough readiness changes and preserve existing actions. Verify the same save/actual season art in both themes. |
| I-001 | Integration | P0 gate | Pending evidence | Latest published APK app-1.0.615 is 2,140,547,976 bytes (6.61 MiB to the 2 GiB ceiling). Yun Xi branch has 246 changes and +23.83 MiB in source WebPs, not an actual APK delta. Build the exact integrated candidate locally without publishing; measure and profile assets if needed. No main push to test. |
| I-002 | Integration | P1 gate | Pending evidence | Yun Xi candidate modifies shared dialogue/table/ArtView and Vite code alongside art. UI work should avoid touching the dialogue modal until coordinated. Submit real-app screenshots, motion on/off, save/load, and mandatory build/engine checks. |

| A-003 | Art | P2 | Open | Motion should feel alive rather than almost static: gentle hair sway and small natural head tilts where feasible, with stable facial identity, neck alignment, anatomy and seamless loops. Compare with motion off and check for visible warping. |

## Positive findings
Spot check of eight Yun Xi cutouts and four conversation paintings on the integration branch found good recognisability and richly detailed clothing; the story paintings show better variation in pose and scene composition than the expression cutouts. This is a sample, not a full acceptance review.

## Next presentation scope (after generic UI exemplar)
| ID | Owner | Priority | Status | Finding / next action |
|---|---|---|---|---|
| G-001 | UI / Art | P2 | Upcoming | Owner wants crafting, gathering and hunting presentation to be a major upgrade, with distinct illustrated backgrounds, recognisable character action/rest/yield poses, believable motions and atmospheric effects. Audit existing stages and their state contracts first, share one in-game vertical slice of each, both themes, motion off and phone-sized evidence. Preserve engine mechanics and existing controls; coordinate art asset IDs and package budgets. |
| G-002 | UI | P2 | Upcoming | Owner is interested in a full sect/world map presentation overhaul. Treat as separate navigation prototypes after shared UI and work/hunt slice are reviewed; preserve regions, unlocks, progression and tap targets. |
| I-004 | Integration | P1 gate | Upcoming | A months-long story and animation expansion requires a sustainable package budget. Evaluate a versioned offline-capable asset-pack architecture behind the existing art registry; measure core and packs separately and test old saves, missing packs and offline resumes. Do not start migration or reduce master art quality without an approved technical prototype. |

## Yun Xi conversation batch 07 review (2 January, 13:43 CET)
**Hold for release/integration; proceed with scoped corrections.** Reviewed the [batch 07 handoff](https://github.com/fredjecarette-lab/DAO-Sim/blob/codex/yunxi-conversations-07/docs/qa/yunxi-07/README.md), 3 face sheets, key reference, story sheets 2/4/5, and 390 px dark still. Excellent progress on distinct head angles, hair, lighting and story composition while retaining a recognisable face. The lotus reference is a strong working anchor; owner approval of the definitive identity still pending.

| ID | Owner | Priority | Status | Finding / next action |
|---|---|---|---|---|
| A-004 | Art | P1 | Open | Confirmed story staging: t08 beat 2 already uses the leaning-on-shoulder art intended for beat 3; hold the upright stargazing pose until dialogue specifies shoulder contact. life07 beat 3 reuses visible falling-snow art although the snow has stopped. life10 beat 2 reuses the distant Echo from beat 1 although it has reached the ninetieth terrace; provide visual progression (nearer silhouette/ice, canon-accurate hero) and cold cracked pools. Preserve the final broken-ring payoff. |
| A-005 | Art | P2 | Open | Face sheets show excellent overall identity and varied perspectives. Check t10b and life10c against the approved anchor at equivalent frontal angle: slightly softer/rounder features and eye/lip treatment may drift at the emotional beats. Preserve emotion without redesigning her. Check bridge optional portrait for soft rendering, remove if unused. The second-autumn outfits/staging and gate story are particularly successful. |
| I-003 | Art / integration | P0 | Hold | Batch 07 reports both web and Android Vite builds killed (exit 137), no signed APK or normal-play save/navigation verification. Final type, tea, story, text, catalogue and engine logs exited 0 (322 engine checks); these are reported results, not an independent rerun. Build exact candidate in an environment with adequate memory and Android SDK without publishing. Package-size gate I-001 still open; 07 adds another 23,568,804 source WebP bytes atop the prior branch. |
| A-006 | Art | P1 gate | Pending | Review all remaining full-size originals and flagged limbs against the anchor, record individual verdicts and confirm normal-route unlocks; don't treat automated geometry flags or sampled phone fixtures as full acceptance. The rescue screenshot respects the canon horn and protective, age-appropriate setting. |

## UI review verdict (2 January, 13:30 CET)
**Go ahead with the limited implementation slice** (TopBar, BottomNav, Cultivate/Abode, Menu/Settings) on `codex/ui-ink-wash`, not main. The design is artistically coherent: the painted cinnabar stroke is a distinctive primary action; restrained paper/night surfaces and ink dividers complement the game art. The six phone mockups show clear hierarchy. Use the existing shared components rather than replacing gameplay or rewriting state logic. Fix U-002 as part of the prototype. Confirm U-003 and all checklist gates in real-app comparisons, then post an updated [UI QA handoff](https://github.com/fredjecarette-lab/DAO-Sim/blob/codex/ui-ink-wash/docs/UI_QA_HANDOFF.md) with branch commit, before/after screenshots in both themes at representative widths, unchanged maiden entrance, and actual test results. No game code was changed by the QA review; no runtime/build or APK acceptance yet. Do not start a broad screen-family rollout until this slice is reviewed.

## Workstream adoption (2 January, 13:25 CET)
The art workstream acknowledged the shared checklist and placed the candidate on hold pending package-size evidence. The UI workstream acknowledged the shared plan and remains in design exploration. This confirms checklist uptake, not a fresh live-queue fetch or acceptance. Both workstreams should cite QA IDs and evidence in the next handoff.

## Handoff format
For each batch report: branch/commit; asset or screen IDs; old/new evidence; which open QA IDs were addressed; tests and measured size (when relevant); outstanding issues. Keep main untouched until acceptance and release approval.

New issues and changed verdicts will be recorded here. Existing IDs stay stable.
