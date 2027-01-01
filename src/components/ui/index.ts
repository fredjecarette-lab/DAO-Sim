/**
 * "Scroll & Ink" UI primitives. Build every screen from these:
 *
 *  Panel         paper card with gold inner thread (the only card; never nest)
 *  ScrollHeader  section title + brushed underline, optional meta/right slot
 *  RibbonTabs    silk-ribbon tab bar (even widths, scrolls with snap if crowded)
 *  Button        primary (vermilion) / gold / jade / ghost / quiet, ≥44px tall
 *  Seal          red seal-stamp glyph badge (optionally stamps in)
 *  StatTile      label/value well (Power, Qi/s …)
 *  ProgressBar   jade/gold/vermilion/violet bar
 *  ScrollCard    wooden-roller scroll for story text
 *  Chip, FilterChips   pill chips / single-select filter row
 *  EmptyState    placeholder for empty or locked lists
 *  ChoicePicker  the game's own select: a button that unrolls portraits or icons in place
 *  Sheet         bottom sheet dialog (detail views, pickers, menus)
 *  AmountPicker  how many: big number, a ruler wheel to drag or fling, − / +, quick picks
 *  FullScreenPage full-screen paper page with lacquer header (Journal)
 *  InkIcon       ink-brush icon set
 *  ItemIcon      item tile: real illustration via itemIllustrations.ts, or a parchment
 *                glyph placeholder in the same frame; optional rarity edge, count, marker
 */
export { Panel } from "./Panel";
export type { PanelProps } from "./Panel";
export { ScrollHeader } from "./ScrollHeader";
export { RibbonTabs, ribbonTapJustHappened, focusRibbon } from "./RibbonTabs";
export { tapThen } from "./tapThen";
export type { RibbonTab } from "./RibbonTabs";
export { Button } from "./Button";
export { BackLink } from "./BackLink";
export type { ButtonVariant } from "./Button";
export { Seal } from "./Seal";
export { ArtSeal } from "./ArtSeal";
export { HoloFoil } from "./HoloFoil";
export type { SealTone } from "./Seal";
export { StatTile } from "./StatTile";
export { ProgressBar, CycleBar, TimedBar } from "./ProgressBar";
export { CAULDRON, CarvedStation, Cauldron, STATIONS, type CarvedStationId, useBrewTone } from "./Brew";
export { QiBar, QiLiquid } from "./QiLiquid";
export { ScrollCard } from "./ScrollCard";
export { Chip, FilterChips } from "./Chip";
export { EmptyState } from "./EmptyState";
export { Sheet, FullScreenPage } from "./Sheet";
export { InkIcon } from "./InkIcons";
export { DaoWait } from "./DaoWait";
export { FoldToggle } from "./FoldToggle";
export { SmoothCollapse } from "./SmoothCollapse";
export { ChoicePicker } from "./ChoicePicker";
export { AmountPicker } from "./AmountPicker";
export type { ChoiceOption } from "./ChoicePicker";
/** ItemIcon: the one item tile (art from itemIllustrations.ts, glyph placeholder otherwise). */
export { ItemIcon, resolveItemArt } from "./ItemIcon";
export { ArtHero, ItemHero, rarityGlow } from "./ItemHero";
export type { ItemKind } from "./ItemIcon";
export type { InkIconName } from "./InkIcons";
export { cx } from "./cx";

/*
 * Motion helpers (smooth clicking, flipping and scrolling — all honour reduced motion):
 *
 *  .pressable (CSS class)  quick scale-down + ink darken on press, springs back.
 *                          Already on Button, Chip, RibbonTabs, nav, slots, rows.
 *  .smooth-scroll (CSS)    smooth programmatic scroll + touch momentum.
 *  .anim-unroll (CSS)      scroll-unroll entrance (Panel animate prop uses it).
 *  .anim-seal-stamp (CSS)  stamp-in with ink spread (Seal stamp prop uses it).
 *  .anim-stagger + --i     staggered fade-up per child (see Stagger).
 *  <FadeSwitch switchKey index>  page-flip cross-fade/slide when the key changes
 *                          (wrap tab content; pass the tab's index for direction).
 *  <Reveal>                motion-based scroll-unroll for any block on mount.
 *  <Stagger as="ul">       staggers its direct children (25ms apart, ≤250ms).
 *  <TickNumber value>      number that ticks to its new value.
 *  RibbonTabs              sliding vermilion indicator (CSS transform, measured on tab change).
 *  Sheet / FullScreenPage  slide up + backdrop fade, animated close (AnimatePresence).
 *  App root is wrapped in <MotionConfig reducedMotion="user">.
 */
export { FadeSwitch, Reveal, Stagger, TickNumber, EASE_GLIDE, EASE_INK, AnimatePresence, motion } from "./Motion";
export { useSceneLayer } from "./useSceneLayer";
