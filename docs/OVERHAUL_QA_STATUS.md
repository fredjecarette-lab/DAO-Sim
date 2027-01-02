# Overhaul QA handoff

This is the live review queue for both workstreams. Refresh it from the `dotty/overhaul-plan` branch at the start of each work batch and before handing off changes. Do not rely on a cached copy. Follow the [overhaul plan](OVERHAUL_PLAN.md). Address matching open items; report completion and evidence in your own work branch or handoff. Dotty maintains this queue independently.

## 2 January 2027, initial review

| ID | Owner | Priority | Status | Finding / next action |
|---|---|---|---|---|
| A-001 | Art | P2 | Open | On `codex/yunxi-integration`, `yunxi_flirty_alt2.webp` and `yunxi_bashful_alt3.webp` are extremely similar in facial expression and angle. Preserve facial identity but make emotion distinct through gaze/mouth/brows, posture and gestures. Compare to the approved base. Apply to other expression variants where needed. |
| A-002 | Art | P1 gate | Pending evidence | Submit character identity comparison sheet (same-scale faces + full poses), old/new story contact sheets, canon/asset-ID checks, anatomy and motion review for the complete Yun Xi candidate. Unique clothing and romantic styling for adults should reflect occasion/personality; retain age-appropriate treatment of children. Avoid repeating a face angle as a substitute for identity consistency. |
| U-001 | UI | P2 | Open | Build on existing UI_PARTS controls. Generic UI should be quiet, spacious and readable; introduce recognisable but restrained ink-wash pigment/brush edges on buttons, not busy texture or reduced contrast. Show current vs new in light and dark on a narrow phone. Preserve the special realm maiden entrances. |
| I-001 | Integration | P0 gate | Pending evidence | Latest published APK app-1.0.615 is 2,140,547,976 bytes (6.61 MiB to the 2 GiB ceiling). Yun Xi branch has 246 changes and +23.83 MiB in source WebPs, not an actual APK delta. Build the exact integrated candidate locally without publishing; measure and profile assets if needed. No main push to test. |
| I-002 | Integration | P1 gate | Pending evidence | Yun Xi candidate modifies shared dialogue/table/ArtView and Vite code alongside art. UI work should avoid touching the dialogue modal until coordinated. Submit real-app screenshots, motion on/off, save/load, and mandatory build/engine checks. |

| A-003 | Art | P2 | Open | Motion should feel alive rather than almost static: gentle hair sway and small natural head tilts where feasible, with stable facial identity, neck alignment, anatomy and seamless loops. Compare with motion off and check for visible warping. |

## Positive findings
Spot check of eight Yun Xi cutouts and four conversation paintings on the integration branch found good recognisability and richly detailed clothing; the story paintings show better variation in pose and scene composition than the expression cutouts. This is a sample, not a full acceptance review.

## Workstream adoption (2 January, 13:25 CET)
The art workstream acknowledged the shared checklist and placed the candidate on hold pending package-size evidence. The UI workstream acknowledged the shared plan and remains in design exploration. This confirms checklist uptake, not a fresh live-queue fetch or acceptance. Both workstreams should cite QA IDs and evidence in the next handoff.

## Handoff format
For each batch report: branch/commit; asset or screen IDs; old/new evidence; which open QA IDs were addressed; tests and measured size (when relevant); outstanding issues. Keep main untouched until acceptance and release approval.

New issues and changed verdicts will be recorded here. Existing IDs stay stable.
