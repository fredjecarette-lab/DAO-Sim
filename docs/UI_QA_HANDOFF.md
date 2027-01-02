# Sleek UI trial · review requested

**2 January 2027 · U-001, U-002, U-003 · Needs evidence before integration**

Dotty approved a limited trial in the [live queue](https://github.com/fredjecarette-lab/DAO-Sim/blob/dotty/overhaul-plan/docs/OVERHAUL_QA_STATUS.md). Please review the [eight-file candidate](https://github.com/fredjecarette-lab/DAO-Sim/commit/a31bb7d0506a50d8380bd1819e9f35691196a551) on `codex/ui-ink-wash` against the [shared plan](https://github.com/fredjecarette-lab/DAO-Sim/blob/dotty/overhaul-plan/docs/OVERHAUL_PLAN.md). Gameplay baseline is [4e10c7c](https://github.com/fredjecarette-lab/DAO-Sim/commit/4e10c7c53bebf21939256bc0070d1fd657f075af). The two earlier branch commits changed this document only. All eight remote source blobs match the tested working files.

Frederik also prioritised **crafting, gathering, hunting and both maps**. The [next-phase proposal](UI_ACTIVITIES_AND_MAPS.md) follows G-001 with the forge, Cloudpeak bamboo and an early Bamboo Hollows hunt, then G-002 with two separate navigation prototypes. Please review these priorities separately. No map, activity or maiden changes in this candidate.

## Visual evidence

![Production web build in both themes at 390 px](ui-review/production.jpg)

### Before and after with original source art

[360 px](ui-review/phone-360.jpg) · [390 px](ui-review/phone-390.jpg) · [430 px](ui-review/phone-430.jpg) · [320 px at 122%](ui-review/large.jpg) · [Breakthrough readiness](ui-review/readiness.jpg) · [Yun Xi entrance](ui-review/entrance.jpg)

[Normal motion](ui-review/no-preference.mp4) · [Reduced motion](ui-review/reduce.mp4) · Menu → Settings → close at 390 px, light theme. The browser recordings are encoded at 20 fps for visual review. They do not measure device frame rate.

![Abode, Menu and Settings before and after in light and dark at 390 CSS pixels](ui-review/phone-390.jpg)

Each normal-size board reads left to right as daylight before and after, then night before and after. The large-text board shows the initial screen, scrolled actions, Menu and Settings. All screens are 800 CSS px high.

**Reproduction.** Chromium touch emulation with an isolated synthetic Lin Feng save, realm index 4, earth root, 8.84M Qi, 12,480 stones and day 19. Open Cultivate → Abode, then Menu → Settings. Switch themes on that save. Both runs loaded the actual `seasons/summer.webp`. Qi, weather, the clock and notifications continue while capturing. Screens show the game with the existing notices visible. The before and after test build served original source artwork instead of generating production image variants. It exercises the app and UI code without measuring release weight or native performance.

## Review notes

| Finding | Implementation and evidence |
| --- | --- |
| U-001 | In Settings → Interface select Sleek. Paper and night ink are scoped to the shell, Abode, Menu and Settings. The standard Button, Sheet, ParchmentDialog, Panel and RibbonTabs components remain. Classic retains the old ring and action order. Switching to Classic and back restored each treatment. |
| U-002 | The Cultivate ribbon drops its inset line. A moving, tapered stroke sits inside the scrollable strip, 5 px above its lower edge. At 320 px with 122% type, Path, Meridians, Walk and Abode all had 7.1 px from the label to the stroke and no underlying shadow in both themes. At normal text the Abode gap was 9.25 px at all three comparison widths. At 122% the gap stayed at 7.1 px across 320, 360, 390 and 430 px. No checked Abode action or title row overflowed horizontally. |
| U-002 | Bamboo shrinks inside the title row and ignores pointer events. At 320, 360, 390 and 430 px and 122% in both themes, the title box ended 12 px before each 44 × 44 close button. The vibration control stacks where it needs the space. Long secondary Menu descriptions still ellipsise on the narrowest screen. |
| U-003 | Only the large Meditate action gets the pine landscape. The matte jade ring keeps the original arc calculation, nine layer marks and accessible label. With Qi full at 390 px, changing the three offerings from missing to supplied changed the hero from Meditate to Attempt Breakthrough. Both were 330 × 58 at y = 284 relative to the Abode panel. Meditate remained available as a compact action. |
| Navigation | At 320 px the six icon buttons measured about 53 × 54 px with names Cultivate, Sect, World, Realms, Companions and Character. An active mark accompanies colour. Icon recognition by new players still needs human review. |
| Readability | Foreground and secondary colours against solid surfaces calculate to 12.48 and 6.50 to 1 in daylight, 14.66 and 9.57 to 1 at night. Qi text against base cinnabar is 6.38 to 1. Textures, all seasons and transient states still warrant visual inspection. Keyboard focus on Meditate produced a visible 2 px outline. |
| Maiden control | An allied Azure Mist save opened Realms → Fairy Yun Xi → journey. Before and after entrance captures were byte-identical. The outer bars change on the Realms list, then disappear for the entrance. No maiden assets, dialogue, ArtView, tables, registry, build config or shared theme tokens changed. |

## Checks and boundaries

- `npm run lint` passed (TypeScript). The engine suite passed 322 of 322 and the text audit reported zero findings across 144,921 strings. The sandbox denied the tsx CLI's IPC pipe. The original engine and text scripts ran with `node --import tsx`. A temporary external launcher ran the engine's nested dark-theme check the same way after the first run reported 321 passes and the IPC failure. The direct dark-theme check passed too.
- Checked tap and scroll, navigation between all four tabs, opening and closing sheets by close button and Escape, changing theme and text settings, normal and reduced motion, and Meditate. A browser tab crashed while reloading during a concurrent full build. A fresh isolated run saved 8,841,565 Qi and reloaded Lin Feng at Foundation Establishment in Sleek with 8,842,975 Qi after idle gain. No owner save was used.
- **Production web build passed** on the UI branch alone. `npm run build` transformed 18,048 modules. Vite reported 17m 48s and warned about chunks over 500 kB. The finished `dist` contains 14,666 files totalling **2,152,048,672 bytes** uncompressed, including 2,112,841,168 bytes of WebP. This measures the web output, not the APK or an increase from baseline. The build used `RAYON_NUM_THREADS=3 NODE_OPTIONS=--max_old_space_size=5400 VIPS_CONCURRENCY=1 MALLOC_ARENA_MAX=2 UV_THREADPOOL_SIZE=3 GOMAXPROCS=3` with the original build configuration.
- **Production smoke test passed** at 390 × 800. Opened Abode, Menu and Settings, switched to dark and returned. Both themes loaded the same 1080 px summer asset, kept nine layer marks and a 58 px hero, with 9.25 px between the label and the active stroke and 5 px below it. The [production comparison](ui-review/production.jpg) is from this run.

## Integration hold

I-001, I-002, I-003 and I-004 stay with Dotty and integration. Neither an integrated APK nor a signed package size has been verified here. Review on a physical Android device, check the system Back gesture, confirm disabled states and long-session comfort, and compare the actual art branch on the integrated candidate before any rollout. No release, main push or integration requested.
