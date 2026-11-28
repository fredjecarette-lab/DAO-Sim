import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cx } from "./cx";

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
  /** Spotlight id for the interactive tutorial. */
  tutorialId?: string;
  /** Prefix for per-tab `data-tutorial` ids (`${prefix}-${tab.id}`). */
  tabTutorialPrefix?: string;
}

let lastRibbonTap = 0;

/**
 * True for a moment after the player tapped a ribbon tab. Views that reset the scroll when their
 * sub-view changes skip it then: a tab tap keeps the tab row where it is (the content below it
 * changes), while a jump from elsewhere in the app still opens the new screen at the top.
 */
export function ribbonTapJustHappened(): boolean {
  return Date.now() - lastRibbonTap < 700;
}

/** If the tab row has scrolled up under the top bar, bring it back just below the bar. */
function keepRowInView(row: HTMLElement) {
  const bar = document.querySelector("[data-app-topbar]")?.getBoundingClientRect().bottom ?? 0;
  const top = row.getBoundingClientRect().top;
  if (top < bar + 4) window.scrollBy({ top: top - bar - 8, left: 0, behavior: "auto" });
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
  tutorialId,
  tabTutorialPrefix,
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

  // After a tap, keep the row (and so the new tab's content) in view instead of jumping to the page top.
  const firstRef = useRef(true);
  useLayoutEffect(() => {
    if (firstRef.current) {
      firstRef.current = false;
      return;
    }
    const row = rowRef.current;
    if (!row || !ribbonTapJustHappened()) return;
    keepRowInView(row);
    const raf = requestAnimationFrame(() => keepRowInView(row));
    return () => cancelAnimationFrame(raf);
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

  return (
    <div
      ref={rowRef}
      role="tablist"
      aria-label={label}
      data-tutorial={tutorialId}
      className={cx(
        "no-scrollbar smooth-scroll relative -mx-1 mb-3 flex snap-x snap-mandatory gap-1.5 overflow-x-auto px-1",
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
            data-tutorial={tabTutorialPrefix ? `${tabTutorialPrefix}-${tab.id}` : undefined}
            onClick={() => {
              lastRibbonTap = Date.now();
              onChange(tab.id);
            }}
            className={cx(
              "pressable relative flex min-h-[44px] min-w-max shrink-0 grow basis-0 snap-start items-center justify-center gap-1.5 whitespace-nowrap px-3 pb-1.5 pt-2 text-[13px] transition-colors",
              active
                ? "font-bold text-vermilion"
                : "font-semibold text-ink-2 hover:text-ink"
            )}
          >
            <span>{tab.label}</span>
            {badge !== null && (
              <span
                aria-label={badge ? `${badge} waiting` : "new"}
                className={cx(
                  "inline-flex items-center justify-center rounded-full bg-vermilion font-bold text-white",
                  badge ? "h-4 min-w-4 px-1 text-[10px] leading-none" : "h-2 w-2"
                )}
              >
                {badge}
              </span>
            )}
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-ink-2/20" />
          </button>
        );
      })}
      {bar && (
        <span
          aria-hidden="true"
          className="ribbon-bar pointer-events-none absolute bottom-0 left-0 h-[3px] rounded-full bg-vermilion"
          style={{ width: bar.w, transform: `translateX(${bar.x}px)` }}
        />
      )}
    </div>
  );
}
