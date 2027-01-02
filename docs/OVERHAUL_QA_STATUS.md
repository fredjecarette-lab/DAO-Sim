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

## UI review verdict (2 January, 13:30 CET)
**Go ahead with the limited implementation slice** (TopBar, BottomNav, Cultivate/Abode, Menu/Settings) on `codex/ui-ink-wash`, not main. The design is artistically coherent: the painted cinnabar stroke is a distinctive primary action; restrained paper/night surfaces and ink dividers complement the game art. The six phone mockups show clear hierarchy. Use the existing shared components rather than replacing gameplay or rewriting state logic. Fix U-002 as part of the prototype. Confirm U-003 and all checklist gates in real-app comparisons, then post an updated [UI QA handoff](https://github.com/fredjecarette-lab/DAO-Sim/blob/codex/ui-ink-wash/docs/UI_QA_HANDOFF.md) with branch commit, before/after screenshots in both themes at representative widths, unchanged maiden entrance, and actual test results. No game code was changed by the QA review; no runtime/build or APK acceptance yet. Do not start a broad screen-family rollout until this slice is reviewed.

## Workstream adoption (2 January, 13:25 CET)
The art workstream acknowledged the shared checklist and placed the candidate on hold pending package-size evidence. The UI workstream acknowledged the shared plan and remains in design exploration. This confirms checklist uptake, not a fresh live-queue fetch or acceptance. Both workstreams should cite QA IDs and evidence in the next handoff.

## Handoff format
For each batch report: branch/commit; asset or screen IDs; old/new evidence; which open QA IDs were addressed; tests and measured size (when relevant); outstanding issues. Keep main untouched until acceptance and release approval.

New issues and changed verdicts will be recorded here. Existing IDs stay stable.
