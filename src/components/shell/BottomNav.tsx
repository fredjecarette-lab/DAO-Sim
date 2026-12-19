import React, { startTransition, useEffect, useState } from "react";
import type { TabId } from "../../types/game";
import { InkIcon, InkIconName, cx } from "../ui";

const ITEMS: { id: TabId; label: string; icon: InkIconName }[] = [
  { id: "cultivate", label: "Cultivate", icon: "cultivate" },
  { id: "sect", label: "Sect", icon: "sect" },
  { id: "expeditions", label: "World", icon: "world" },
  { id: "sovereigns", label: "Realms", icon: "realms" },
  { id: "companions", label: "Companions", icon: "companions" },
  { id: "character", label: "Character", icon: "character" },
];

interface BottomNavProps {
  current: TabId;
  onSelect: (tab: TabId) => void;
  /** Small red badges per tab (e.g. unread companion messages). */
  badges?: Partial<Record<TabId, number>>;
  /** Tabs the story has opened (a story-led game, game/storyUnlocks.ts); all when unset. */
  open?: Partial<Record<TabId, boolean>>;
  /** Tabs just opened by the current scene, its task still to do: a gold glow. */
  fresh?: ReadonlySet<TabId>;
}

/**
 * Dark lacquered-wood bottom navigation with ink icons and a gold active state.
 * The tapped tab lights up at once; the (heavier) new screen renders as a transition, so the gold
 * marker never waits for it and the tap feels instant.
 */
export const BottomNav: React.FC<BottomNavProps> = ({ current, onSelect, badges = {}, open, fresh }) => {
  const items = ITEMS.filter((it) => open?.[it.id] !== false);
  const [shown, setShown] = useState(current);
  useEffect(() => setShown(current), [current]);
  const select = (tab: TabId) => {
    setShown(tab);
    startTransition(() => onSelect(tab));
  };
  return (
  <nav
    aria-label="Mobile Navigation"
    data-app-bottomnav=""
    data-under-scene=""
    className="ui-lacquer fixed inset-x-0 bottom-0 z-30 border-t-2 border-gold shadow-[0_-6px_18px_-8px_rgba(15,11,8,0.5)]"
    style={{ paddingBottom: "max(var(--safe-bottom), 8px)", background: "linear-gradient(#25262d,#1a130e)" }}
  >
    <div className="mx-auto grid h-[var(--nav-h)] w-full max-w-3xl" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
      {items.map((item) => {
        const active = shown === item.id;
        const glow = !active && Boolean(fresh?.has(item.id));
        const badge = badges[item.id] ?? 0;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => select(item.id)}
            aria-current={active ? "page" : undefined}
            aria-label={badge > 0 ? `${item.label}, ${badge} new` : item.label}
            className={cx(
              "pressable relative flex min-w-0 flex-col items-center justify-center gap-1 transition-colors",
              active ? "text-[#f3cf7a]" : "text-[#cdb98f] hover:text-[#f1eee6]"
            )}
          >
            {/* Active: a soft lantern glow behind the icon and a thin brush stroke under the label
                (no marker on the top edge: it read as a bump on the gold border). */}
            {(active || glow) && (
              <span aria-hidden="true" className={cx("nav-glow pointer-events-none absolute left-1/2 top-1 h-11 w-14 -translate-x-1/2 rounded-full", glow && "nav-fresh")} />
            )}
            <span key={active ? "on" : "off"} className={cx("relative", active && "nav-pop")}>
              <InkIcon name={item.icon} size={23} />
              {glow && badge <= 0 && (
                <span aria-hidden="true" className="absolute -right-1.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#f3cf7a] shadow-[0_0_6px_#f3cf7a]" />
              )}
              {badge > 0 && (
                <span aria-hidden="true" className="nav-badge absolute -right-2 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-vermilion px-1 text-[9.5px] font-bold leading-none text-white">
                  {badge > 9 ? "9+" : badge}
                </span>
              )}
            </span>
            <span className={cx("relative max-w-full whitespace-nowrap px-0.5 font-semibold leading-none", items.length > 5 ? "text-[9.75px] tracking-[-0.025em]" : "text-[10.5px] tracking-[-0.01em]")}>
              {item.label}
              {active && <span aria-hidden="true" className="nav-stroke absolute -bottom-[5px] left-1/2 h-[1.5px] w-7 -translate-x-1/2" />}
            </span>
          </button>
        );
      })}
    </div>
  </nav>
  );
};
