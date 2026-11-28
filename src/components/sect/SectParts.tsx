// Small shared pieces for the Sect screens (map, building screens, crafting rows).
import React from "react";
import { formatNum } from "../../utils/formatNum";
import { useGameNav } from "../shell/navContext";
import type { CostLine } from "../../data/sectBuildings";
import type { ActiveBondCommission } from "../../data/storyQuests";
import { DaoImg } from "../DaoImg";
import { Button, InkIcon, ItemIcon, Panel, ScrollHeader, Seal, Stagger, cx } from "../ui";
import type { ItemKind } from "../ui";

/** Maps a cost line id ("res:copper_ore", "herb:grass", "pill:qiPill" …) to its item art. */
export function costLineItem(id: string): { kind: ItemKind; key: string } | null {
  const [prefix, key] = id.split(":");
  if (!key) return null;
  const kind: ItemKind | null =
    prefix === "res"
      ? "resource"
      : prefix === "herb"
      ? "crop"
      : prefix === "pill"
      ? "pill"
      : prefix === "scroll"
      ? "scroll"
      : null;
  return kind ? { kind, key } : null;
}

/** Spirit-stone glyph in a small gold coin (stones have no item art). */
export const StoneCoin: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <span
    aria-hidden="true"
    className="grid shrink-0 place-items-center rounded-full bg-[radial-gradient(circle_at_40%_35%,#f3dc9c,#b0832b)] text-[#5a3d0c]"
    style={{ width: size, height: size }}
  >
    <InkIcon name="stones" size={Math.round(size * 0.7)} />
  </span>
);

/**
 * One recipe input: item art + have/need. Red when short. The full name is the
 * accessible label (and tooltip), so rows stay compact like Melvor's input icons.
 */
export const NeedChip: React.FC<{
  kind?: ItemKind;
  itemKey?: string;
  /** Spirit stones instead of an item. */
  stones?: boolean;
  label: string;
  have: number;
  need: number;
  /** Show the item name after the art (upgrade costs). */
  showName?: boolean;
}> = ({ kind, itemKey, stones, label, have, need, showName }) => {
  const ok = have >= need;
  return (
    <span
      title={`${label}: ${have.toLocaleString()} / ${need.toLocaleString()}`}
      aria-label={`${label} ${have} of ${need}`}
      className={cx(
        "inline-flex h-7 max-w-full items-center gap-1 rounded-full border pl-[3px] pr-2 text-[11.5px] font-semibold tabular-nums",
        ok ? "border-ink-2/20 bg-paper-4 text-ink" : "border-vermilion/35 bg-[#f8e6dd] text-vermilion"
      )}
    >
      {stones || !kind || !itemKey ? (
        <StoneCoin size={20} />
      ) : (
        <ItemIcon kind={kind} itemKey={itemKey} size={20} className="rounded-full" />
      )}
      {showName && <span className="min-w-0 truncate font-medium text-ink-2">{label}</span>}
      <span className="shrink-0">
        {stones ? formatNum(need) : `${formatNum(have)}/${formatNum(need)}`}
      </span>
    </span>
  );
};

/** A cost as NeedChips (used by upgrades, studies, drills, soil and expedition supplies). */
export const CostChipRow: React.FC<{ lines: CostLine[]; showNames?: boolean; className?: string }> = ({
  lines,
  showNames,
  className,
}) => {
  if (lines.length === 0) return <span className="text-[11.5px] font-semibold text-jade">Free</span>;
  return (
    <div className={cx("flex flex-wrap gap-1", className)}>
      {lines.map((l) => {
        const item = costLineItem(l.id);
        return (
          <NeedChip
            key={l.id}
            kind={item?.kind}
            itemKey={item?.key}
            stones={l.id === "stones"}
            label={l.label}
            have={l.have}
            need={l.need}
            showName={showNames}
          />
        );
      })}
    </div>
  );
};

/** Companion bond commissions for a workshop (alchemy / forge / scrolls). */
export const CommissionsPanel: React.FC<{
  commissions: ActiveBondCommission[];
  deliverLabel: string;
  onDeliver?: (companionId: string) => void;
}> = ({ commissions, deliverLabel, onDeliver }) => {
  const nav = useGameNav();
  if (commissions.length === 0) return null;
  return (
    <Panel animate>
      <ScrollHeader title="Commissions" meta={`${commissions.length} waiting`} />
      <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
        {commissions.map((cm) => (
          <li key={cm.companionId} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
            {/* Tap her request to read it in full on her Quests tab (what she asked, what it needs). */}
            <button
              type="button"
              onClick={() => nav?.jump("companions", `quest:${cm.companionId}`)}
              className="pressable flex min-w-0 flex-1 items-center gap-3 text-left"
              aria-label={`Read ${cm.companionName}'s request: ${cm.stepTitle}`}
            >
              <DaoImg
                src={cm.portraitUrl}
                alt={cm.companionName}
                className="h-11 w-11 shrink-0 rounded-lg border border-ink-2/25 object-cover object-top"
              />
              <div className="min-w-0 flex-1">
                <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">
                  {cm.companionName} · {cm.stepTitle}
                </div>
                <p className="line-clamp-2 text-[11.5px] leading-snug text-ink-3">{cm.stepPrompt}</p>
                <span className="text-[11px] font-semibold text-gold">Read her request ›</span>
              </div>
            </button>
            {onDeliver &&
              (cm.canComplete ? (
                <Button variant="jade" size="sm" onClick={() => onDeliver(cm.companionId)}>
                  {deliverLabel}
                </Button>
              ) : (
                <span className="shrink-0 text-[11.5px] font-semibold text-ink-3">Not ready</span>
              ))}
          </li>
        ))}
      </Stagger>
    </Panel>
  );
};

/** "This hall lies in ruins" slip with a Restore button (opens the Upgrades tab). */
export const BuildFirstNotice: React.FC<{ name: string; onOpenUpgrades: () => void }> = ({
  name,
  onOpenUpgrades,
}) => (
  <Panel padding="sm" className="flex items-center gap-3">
    <Seal glyph="廢" tone="muted" size={30} />
    <div className="min-w-0 flex-1">
      <div className="text-[13.5px] font-semibold text-ink">{name} lies in ruins</div>
      <div className="text-[11.5px] text-ink-3">Restore it to Lv.1 to begin.</div>
    </div>
    <Button variant="gold" size="sm" onClick={onOpenUpgrades}>
      Restore
    </Button>
  </Panel>
);

/** Locked / requirement note shown where an action button would be. */
export const LockNote: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <span
    className={cx(
      "inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[12px] font-semibold text-ink-3",
      className
    )}
  >
    <InkIcon name="lock" size={15} />
    {children}
  </span>
);

/** Collapsed "About" text (long flavour moved out of the main flow). */
export const AboutNote: React.FC<{ children: React.ReactNode; label?: string; className?: string }> = ({
  children,
  label = "About",
  className,
}) => (
  <details className={cx("group text-[12px] text-ink-3", className)}>
    <summary className="pressable flex min-h-[36px] cursor-pointer list-none items-center gap-1 font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
      <span className="transition-transform duration-200 group-open:rotate-90">
        <InkIcon name="chevronRight" size={14} />
      </span>
      {label}
    </summary>
    <div className="pb-1 pl-5 leading-relaxed">{children}</div>
  </details>
);

/** Thin labelled divider inside a Panel. */
export const SubHeading: React.FC<{ children: React.ReactNode; right?: React.ReactNode; className?: string }> = ({
  children,
  right,
  className,
}) => (
  <div className={cx("mb-1.5 flex items-center justify-between gap-2", className)}>
    <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">{children}</span>
    {right}
  </div>
);
