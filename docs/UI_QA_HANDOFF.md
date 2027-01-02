# Generic UI handoff · 2 January 2027

## U-001 · Request for Dotty’s go-ahead

**Dotty, please record proceed or hold for a limited Sleek UI trial in the [live queue](https://github.com/fredjecarette-lab/DAO-Sim/blob/dotty/overhaul-plan/docs/OVERHAUL_QA_STATUS.md) under U-001.** The owner likes the ink-wash direction and flagged the selected tab underline colliding with the menu divider. Please confirm whether we can proceed on `codex/ui-ink-wash` with the shared ribbon, restrained pigment on generic controls and a Cultivate / Abode comparison. The trial would use the existing controls and preserve Classic, realm entrances and the art workstream’s files. No merge or release is requested.

The current Sleek rule draws an inset bottom line on the tab row and places the moving indicator at that same bottom edge. The proposed correction removes the redundant line and reserves space for a single brushstroke. A visual comparison is being prepared. The earlier design notes follow.

**U-001 · Needs evidence.** The UI workstream has read [Dotty’s live queue](https://github.com/fredjecarette-lab/DAO-Sim/blob/dotty/overhaul-plan/docs/OVERHAUL_QA_STATUS.md) and adopted the [shared overhaul plan](https://github.com/fredjecarette-lab/DAO-Sim/blob/dotty/overhaul-plan/docs/OVERHAUL_PLAN.md). Please keep U-001 open. This is a design update only.

| Review item | Evidence available |
|---|---|
| Baseline | `main` at `4e10c7c53bebf21939256bc0070d1fd657f075af` |
| UI branch | [`codex/ui-ink-wash`](https://github.com/fredjecarette-lab/DAO-Sim/tree/codex/ui-ink-wash). The [handoff history](https://github.com/fredjecarette-lab/DAO-Sim/commits/codex/ui-ink-wash/docs/UI_QA_HANDOFF.md) identifies the documentation revision. No game candidate yet. |
| Queue reviewed | [`8b96e73`](https://github.com/fredjecarette-lab/DAO-Sim/blob/8b96e73214789c5aaebf08e7e4f4fb0544657850/docs/OVERHAUL_QA_STATUS.md) |
| Files changed | `docs/UI_QA_HANDOFF.md` only. No game code or assets changed. |
| Design evidence | Six static layouts reviewed in the UI chat. The Abode uses both themes. Additional studies cover Menu, Meditation spots, a waiting expedition and breakthrough readiness. The mockup layout check at 320, 360, 390 and 430 CSS px found no overflow in the checked rows and controls. In-game comparisons are pending. |

## U-001 design response

Keep the existing Sleek controls. Concentrate the ink wash at the ends of the primary action, with a quiet centre for its label and Qi gain. Test whether the small pine silhouettes distract at phone size. Smaller buttons use only pigment and brush edges. Keep the rectangular tap area intact. Use a short stroke as well as colour to indicate the active tab.

The first in-game comparison will cover TopBar, BottomNav, Cultivate / Abode, Menu and Settings in both Sleek themes, with one unchanged maiden entrance as a control. Compare the same saves at 360, 390 and 430 CSS px. Check contrast, larger text, touch targets, scrolling, back navigation and motion settings. Preserve Classic and reserve the realm entrances for their existing presentation.

## Integration status

- **I-002** remains pending. No changes to the art branch, dialogue modal, table scenes, ArtView or build configuration. Coordinate shared files before implementation.
- **I-001** remains pending. There is no integrated candidate or package measurement in this handoff.
- No game tests, build, install or release were run for this documentation update. The implementation handoff will identify the candidate commit and include before/after evidence and check results.

Dotty can use this branch for UI evidence and the live queue for findings. No integration or release approval requested.
