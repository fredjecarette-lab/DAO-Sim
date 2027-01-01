import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "./cx";
import { bottomNavTop, bringToTop, keepInView, scrollParent, settle, topBarBottom } from "../../utils/pageScroll";

export interface RibbonTab<T extends string> {
  id: T;
  label: string;
  /** Red count badge (hidden when 0/undefined) or `true` for a dot. */
  badge?: number | boolean;
}

export interface RibbonTabsProps<T extends string> {
  tabs: RibbonTab<T>[];
  value: T;
  onChange: (id: T) => void;
  /** Accessible name of the tab list. */
  label: string;
  className?: string;
}

let lastRibbonTap = 0;
let focusNext = false;

/**
 * Call just before switching a tab from somewhere else on the page (the craft's "Tools ›", a header's
 * "Upgrades"): the row then comes up under the top bar so the new tab's content is in view, and the views that
 * reset the scroll on a tab change leave it alone.
 */
export function focusRibbon(): void {
  lastRibbonTap = Date.now();
  focusNext = true;
}

/**
 * True for a moment after the player tapped a ribbon tab. Views that reset the scroll when their
 * sub-view changes skip it then: a tab tap keeps the tab row where it is (the content below it
 * changes), while a jump from elsewhere in the app still opens the new screen at the top.
 */
export function ribbonTapJustHappened(): boolean {
  return Date.now() - lastRibbonTap < 700;
}

/**
 * The tab's content fills at least the screen below the row, so the row can always come up under the top bar: a
 * short tab (Tools) no longer clamps the page and drops the row (and what you opened) below the screen.
 * The room is added at the bottom of the block that holds the row and its content (min-height on that block), never
 * inside the first thing under the row: that stretched the welcome-back card and other notices to a full screen
 * (Dec 2026). A row wrapped on its own counts as its wrapper; inside a sheet's scroll box, the last block takes it.
 */
function fillBelow(row: HTMLElement) {
  const box = scrollParent(row);
  const view = box ? box.clientHeight : bottomNavTop() - topBarBottom();
  const h = Math.max(0, Math.round(view - row.offsetHeight - 24));
  // The row, or the wrapper it sits alone in, whose siblings are the tab's content.
  let anchor: HTMLElement = row;
  while (!anchor.nextElementSibling && anchor.parentElement && anchor.parentElement !== box) anchor = anchor.parentElement;
  const holder = anchor.parentElement;
  if (!holder) return;
  if (holder === box) {
    let last = anchor.nextElementSibling as HTMLElement | null;
    while (last?.nextElementSibling) last = last.nextElementSibling as HTMLElement;
    if (last && last.style.minHeight !== `${h}px`) last.style.minHeight = `${h}px`;
    return;
  }
  const want = `${Math.round(anchor.getBoundingClientRect().bottom - holder.getBoundingClientRect().top + h)}px`;
  if (holder.style.minHeight !== want) holder.style.minHeight = want;
}

/**
 * Silk-ribbon tab bar. Tabs share the width evenly; when labels do not fit they keep
 * their natural width and the row scrolls horizontally with snap (text never squashes).
 * Active tab: vermilion label; one vermilion underline slides between tabs (CSS transform). It is
 * measured only when the tab or the row size changes, never on the game's per-second re-renders,
 * so it stays smooth and costs nothing while idle.
 * Pair with <FadeSwitch switchKey={value} index={…}> around the content for the page-flip.
 */
export function RibbonTabs<T extends string>({
  tabs,
  value,
  onChange,
  label,
  className,
}: RibbonTabsProps<T>) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  // A row wider than the screen fades at its right edge while there is more to scroll to (playtest sweep:
  // "Annals" and other tabs were cut off with no hint that the row scrolls).
  const [moreRight, setMoreRight] = useState(false);
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const check = () => setMoreRight(row.scrollWidth > row.clientWidth + 2 && row.scrollLeft + row.clientWidth < row.scrollWidth - 6);
    check();
    row.addEventListener("scroll", check, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(check) : null;
    ro?.observe(row);
    return () => {
      row.removeEventListener("scroll", check);
      ro?.disconnect();
    };
  }, [tabs.length]);
  const [bar, setBar] = useState<{ x: number; w: number } | null>(null);
  const tabsKey = tabs.map((t) => `${t.id}:${t.label}`).join("|");

  // Place the underline under the active tab (and again whenever the row is resized).
  useLayoutEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const place = () => {
      const el = row.querySelector<HTMLElement>('[aria-selected="true"]');
      if (!el) return setBar(null);
      setBar((prev) => (prev && prev.x === el.offsetLeft && prev.w === el.offsetWidth ? prev : { x: el.offsetLeft, w: el.offsetWidth }));
    };
    place();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(place);
    ro.observe(row);
    return () => ro.disconnect();
  }, [value, tabsKey]);

  // After a tap, keep the row (and so the new tab's content) in view instead of jumping to the page top; after a
  // switch from elsewhere on the page (focusRibbon), bring the row up under the top bar.
  const firstRef = useRef(true);
  useLayoutEffect(() => {
    if (rowRef.current) fillBelow(rowRef.current);
  }, [value, tabsKey]);
  useLayoutEffect(() => {
    const row = rowRef.current;
    if (firstRef.current) {
      firstRef.current = false;
      if (!focusNext) return;
    }
    if (!row || !ribbonTapJustHappened()) return;
    const focus = focusNext;
    focusNext = false;
    // A row low on the screen (under a craft's scene) comes up too: the tab you tapped is what you want to see.
    const low = row.getBoundingClientRect().top > topBarBottom() + (bottomNavTop() - topBarBottom()) * 0.45;
    return settle(() => {
      fillBelow(row);
      if (focus || low) bringToTop(row);
      else keepInView(row);
    });
  }, [value]);

  // Keep the active ribbon in view without scrolling the page vertically.
  useEffect(() => {
    const row = rowRef.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    const el = row.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!el) return;
    const left = el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [value]);

  // A row of one is no choice: it stays hidden until a second tab opens ("Abode" alone on Cultivate, "Dao Tree"
  // alone on Character in a story-led game's first minutes).
  if (tabs.length <= 1) return null;
  return (
    <div
      ref={rowRef}
      role="tablist"
      aria-label={label}
      className={cx(
        "ribbon-row no-scrollbar smooth-scroll relative -mx-1 mb-3 flex snap-x snap-mandatory gap-1 overflow-x-auto px-1",
        className
      )}
      style={moreRight ? { WebkitMaskImage: "linear-gradient(to right, #000 82%, transparent)", maskImage: "linear-gradient(to right, #000 82%, transparent)" } : undefined}
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        const badge =
          tab.badge === true ? "" : typeof tab.badge === "number" && tab.badge > 0 ? String(tab.badge) : null;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              lastRibbonTap = Date.now();
              onChange(tab.id);
            }}
            className={cx(
              "pressable relative flex min-h-[44px] min-w-max shrink-0 grow basis-0 snap-start items-center justify-center gap-1.5 whitespace-nowrap px-2 pb-1.5 pt-2 text-[13px] transition-colors",
              active
                ? "font-bold text-vermilion"
                : "font-semibold text-ink-2 hover:text-ink"
            )}
          >
            {/* The count rides on the label's shoulder instead of beside it, so a row with badges still fits a
                small phone without scrolling (the Journal's five tabs, playtest Dec 2026). */}
            <span className="relative">
              {tab.label}
              {badge !== null && (
                <span
                  aria-label={badge ? `${badge} waiting` : "new"}
                  className={cx(
                    "absolute inline-flex items-center justify-center rounded-full bg-vermilion font-bold text-white",
                    badge ? "-right-3.5 -top-2 h-4 min-w-4 px-1 text-[10px] leading-none" : "-right-2.5 -top-0.5 h-2 w-2"
                  )}
                >
                  {badge}
                </span>
              )}
            </span>
            <span aria-hidden="true" className="ribbon-rule absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-ink-2/20" />
          </button>
        );
      })}
      {bar && (
        <span
          aria-hidden="true"
          className="ribbon-bar pointer-events-none absolute bottom-0 left-0 h-[3px] w-[100px] origin-left rounded-full bg-vermilion"
          // Moved and sized by transform alone (a width transition re-laid the row on every tap).
          style={{ transform: `translateX(${bar.x}px) scaleX(${bar.w / 100})` }}
        />
      )}
    </div>
  );
}
