# Fairy Yun Xi · Conversation art and movement

**HOLD for Dotty’s independent review.** This draft covers the art workstream. No sign-off or release is implied. Review the [shared criteria](https://github.com/fredjecarette-lab/DAO-Sim/blob/dotty/overhaul-plan/docs/OVERHAUL_PLAN.md) before considering integration.

| Revision | Scope |
|---|---|
| `4e10c7c53bebf21939256bc0070d1fd657f075af` | Main observed for this review. A main push publishes a release. |
| `codex/yunxi-integration` at `e75c0979d71c7593a70ec349bc2044be666d14c8` | Draft base. Its 246-file change from main includes [shared files](shared-from-main.txt) that require coordination. |
| `fc0920c45a399c6921cf2e451fbdfe662f4e383b` | Conversation staging, painting and review tooling. |
| `980fc48df17d09db11260dcd077a3b9104e75de2` | More wind in free locks of hair and low-amplitude listening tilts. Same art. |
| `codex/yunxi-conversations-07` at `139f7695238cd41ad6a968c743056e84bda184e4` | Final code under review, including the last spring mist cue. Subsequent files under docs/qa are evidence only. |

## How to review

1. Open the [private phone preview](https://yun-xi-azure-mist.flourishingcroft513.chatgpt.site/#life08). The existing dialogue component runs with isolated progress. Use Answer to advance, and compare the result with [the shot list and canonical narration](dialogue.json). The [chapter selector](https://yun-xi-azure-mist.flourishingcroft513.chatgpt.site/#portraits) also lets you step through the 20 episodes without changing a real save.
2. Use [the lotus painting](anchor.webp) and [the identity and costume sheet](evidence/key.jpg) as working references. Compare the same-scale faces in [sheet 1](evidence/faces-1.jpg), [sheet 2](evidence/faces-2.jpg) and [sheet 3](evidence/faces-3.jpg). Confirm the reference set with Frederik. It is still pending human approval.
3. Compare the base gallery image with all three story beats in order. Open the [first](evidence/story-1.jpg), [second](evidence/story-2.jpg), [third](evidence/story-3.jpg), [fourth](evidence/story-4.jpg) and [fifth](evidence/story-5.jpg) sheets and the [wardrobe comparison](evidence/wardrobe.jpg). Inspect originals at 100% as well as on a phone. Keep the earlier art wherever a replacement is weaker.
4. Record a human verdict against each item in the [asset register](review.md). Compare hands to their contact points, follow both arms from the shoulder and check elbow position, foreshortening, occluded fingers, leg support and fabric overlaps. The [first](landmarks-06.json) and [second](landmarks.json) landmark reports contain working file names from the source-art runs. Match by ID. They help focus inspection and do not establish correctness. The earlier automated and assistant labels only allowed staging.
5. [Changed files](changes.txt) lists the 71 code, tool and art paths relative to the draft base. [Asset manifest](assets.json) records exact paths and tuples of width, height and bytes, with null for additions. 14 replacements and 31 additions take the changed WebP set from 4,529,560 to 28,098,364 bytes, an increase of 23,568,804 bytes. These are source sizes.

## Yun Xi’s identity

The [story bible](../../STORY_BIBLE.md) describes the 120-year-old guardian of Azure Mist as appearing 26. Check for an adult face with an oval taper, almond-shaped grey eyes about an eye apart in front view, gently arched dark brows, a narrow nose and rose lips. Keep the long black waves, clean hairline and small blue leaf motif from the reference. The pin, jewels, loose hair and robe may change with the scene. The intended silhouette is slender with soft curves, a believable ribcage and natural waist. She reads as medium to tall when standing. No precise height is specified. Check the profile and downcast gaze against the nearly frontal views. A relaxed smile and a guarded expression should retain the same jaw, eyelids and age.

Mei’er’s horn is a story detail. [Children of the Velvet Abyss](../../../src/data/companions/lifeD.ts#L193) describes a six-year-old demon-blooded girl rescued from a wagon. The [final beat](../../../src/data/companions/lifeD.ts#L207) mentions her horn again. Keep both appearances protective and age-appropriate. Check the blanket, supporting hand and sleeping posture.

## Motion and phone evidence

- [Compare the two renderers](evidence/tilt.mp4) for 12 seconds. Earlier motion is on the left, revised on the right. This comparison steps the renderer at 24 frames per second. It is not a device performance test. [Measured rotations](tilt.json) cover 42 paintings with multiple response cues. In the first autumn shot peak roll changes from 1.17° to 1.45°. The loose hair has a slower travelling wave. Hand contacts stay pinned. The sleeping-child shot retains its previous motion settings. Tea keeps its separate pavilion animation.
- [Autumn chat](evidence/autumn-live.mp4) and [earlier chat](evidence/second-autumn.mp4) use the actual UI in a browser fixture. Screen captures have uneven cadence under load. Use the private preview to judge timing. Compare [rescue](evidence/gamelife061.png), [rest](evidence/gamelife062.png), [autumn](evidence/gamelife081.png) and [closing beat](evidence/gamelife082.png) from the earlier staging run.
- Sleek, Chromium mobile emulation, on the rescue opening after the motion change. [Measured bounds and canvas visibility](phones.json) show no horizontal overflow. [Draw counts](checks/rest.log) on the final autumn preview show a stop and restart after synthetic document visibility changes and after toggling reduced motion.

| Phone | Paper | Dark |
|---|---|---|
| 360 × 800 | [motion](evidence/360-light-motion.jpg) · [still](evidence/360-light-still.jpg) | [motion](evidence/360-dark-motion.jpg) · [still](evidence/360-dark-still.jpg) |
| 390 × 844 | [motion](evidence/390-light-motion.jpg) · [still](evidence/390-light-still.jpg) | [motion](evidence/390-dark-motion.jpg) · [still](evidence/390-dark-still.jpg) |
| 430 × 932 | [motion](evidence/430-light-motion.jpg) · [still](evidence/430-light-still.jpg) | [motion](evidence/430-dark-motion.jpg) · [still](evidence/430-dark-still.jpg) |

## Checks and unresolved work

| Gate | Result and action |
|---|---|
| Story and poses | [Story snapshot](checks/final-story.log) and [contact checks](checks/final-tea.log) passed. 20 episodes, 197 replies and 27 routes covered by scripts. Staging smoke-tested all 15 newly covered episodes through the selector and opened their chat. Only sample choices played through. The intimate t10 branch can transition to the existing night illustration. Confirm unlocks in a normal playthrough. |
| Type and engine | [TypeScript](checks/final-type.log) passed. [322 engine checks passed](checks/final-engine.log). The normal tsx launcher hit an IPC permission error. The rerun used node --import tsx, including a local wrapper forwarding nested npx tsx calls to Node. No launcher changes in the game. Compare the [original](checks/results.txt) and [final](checks/results-final.txt) invocations. |
| Text and coverage | [144,923 strings](checks/final-text.log) with no findings, [6,585 catalogue entries](checks/final-coverage.log) covered. [Final dialogue audit](checks/final-audit.log) returned exit 0 but flagged 18% repeats within five draws in Spirit Walk. [Earlier run](checks/audit-node.log) had no warnings. That system and the audit are unchanged in the draft. Recheck separately with controlled randomness. |
| Continuity | In life03 compare [the spring](evidence/gamelife031.png) and [final white mist](evidence/gamelife032.png). The lantern now disappears as written. Check full view too. |
| P1 review | Check t08 beat 2 for an early shoulder lean, life07 beat 3 for snow after it stops, and life10 beat 2 for whether the confrontation reads with the Echo offscreen. Verify all face, apparent age, anatomy, wardrobe and upgrade decisions before acceptance. Confirm alternate study usage and remove unnecessary textures before shipping. |
| P0 build and size | Standard Vite web and Android builds of fc0920c were killed with exit 137 during the build. The next two code changes do not change bitmap payload. No installed Android SDK or measured APK here. The plan reports only 6.61 MiB to spare on app-1.0.615. Measure the exact combined build in dist and its signed APK against the 2 GiB limit without publishing. |
| Integration | Full dev server navigation timed out during startup after bypassing the tsx IPC error. The phone fixture does not establish save/load, Classic compatibility, minigame cutouts, on-device idle, offscreen canvas, thermal behaviour, scroll/decode performance or the combined UI. Run on representative early, mid and late saves in both themes and motion settings. Review the base’s shared diff with the UI owner before integration. |

Keep this branch on hold until Dotty reviews the evidence and the remaining mandatory checks pass. Frederik retains final creative and release decisions.


## Additional verification

Run `node docs/qa/yunxi-07/replay-motion.mjs` from the repository root to reproduce the tilt and contact regression checks. [All 42 layouts passed](checks/replay.txt) across seven cues each. The check measures the pose function and samples each fixed region. It cannot certify image anatomy or GPU rendering.

The [size investigation](checks/size.md) found **2,148,501,412 bytes** in the diagnostic Android dist folder. This is roughly 1 MiB over the limit before packaging. The actual APK size is unknown. All 26 applicable full and tile variants for the changed Gemini registry entries matched. The release hold remains.

The diagnostic build booted to the new-player creation modal in Chromium at 390 × 844 in [Sleek light](evidence/start-light.jpg) and [Sleek dark](evidence/start-dark.jpg). These are fresh-start checks only. They do not cover a played save or an Android install.
