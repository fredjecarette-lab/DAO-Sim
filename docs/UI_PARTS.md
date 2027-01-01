# The parts of the interface

One of each (owner, 1 Jan 2027: “Different colours where needed, like realms, is okay but style should read the same”).
Before drawing a control by hand, take the one below. Colours may change with whose place it is; the shape may not.

| What | The one way | Where |
| --- | --- | --- |
| Main action | `Button` `primary` (cinnabar), `gold` (reward, upgrade), `jade` (confirm, wear): an ink wash, pigment at the rim | `ui/Button.tsx`, `.btn-lacquer` |
| Any other action | `Button` `ghost`; add `btn-go` when it can be done now (Brew, Talk, Hand in) | `.btn-ghost`, `.btn-go` |
| A way onward | words and “›” in gold: `cta-link`, or `Button` `quiet` | `.cta-link` |
| Chosen of several | `picked`: a gold wire on a faint gold wash. Add `border-gold` only if it already has a border | `.picked` |
| One of a few modes | `Segmented` | `ui/Segmented.tsx` |
| Filters | `FilterChips` / `Chip` | `ui/Chip.tsx` |
| One of many | `ChoicePicker` (the dropdown) | `ui/ChoicePicker.tsx` |
| Sections of a page | `RibbonTabs`, the brush stroke | `ui/RibbonTabs.tsx` |
| On or off | `Toggle`; `Switch` where the row is already the button | `ui/Toggle.tsx` |
| Opens and folds | `FoldToggle` with `SmoothCollapse` or `<details>` | `ui/FoldToggle.tsx` |
| Back | `BackLink` on a page; `.round-lacquer` over a painting | `ui/BackLink.tsx` |
| Close | the ink ✕ on paper; `.round-lacquer` ✕ over a painting, in the colour of whose place it is (`--round`, `companions/lacquer.ts`), else red | `index.css` |
| − and + | `.round-jade` | `index.css` |
| An answer to give | `.answer` | `index.css` |
| Arrows | `InkIcon` `chevronRight`, turned; “›” after words. Never ▾ ▼ ▸ | `ui/InkIcons.tsx` |
| Bars | `ProgressBar`; Qi and brews are poured (`QiBar`) | `ui/ProgressBar.tsx` |

**Corners** (Sleek): 14 px a card or window, 10 px a button, field or tile, 6 to 8 px a tag; round for chips and portraits. `rounded-md|lg|xl` already give these.

**Edges**: one fine line. A gold edge says “waits for you” or “chosen” and nothing else; a frame is never doubled, and there is no frame inside a frame.

**Colours**: red is for what needs you or what goes wrong (badges, warnings, something missing) and for the main action; gold for ways onward and what is won; jade for what runs, is ready or done; grey for the rest.

**Windows over a painting** (visits, tales, campaigns, halls): one wire, the corner flourishes of whose place it is, and nothing printed behind the words.
