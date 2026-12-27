// Small shared pieces for the Sect screens (map, building screens, crafting rows).
import React, { useState } from "react";
import { useSleek } from "../../utils/uiStyle";
import { Lock } from "lucide-react";
import { FoldToggle } from "../ui/FoldToggle";
import { SmoothCollapse } from "../ui/SmoothCollapse";
import { formatNum } from "../../utils/formatNum";
import { useGameNav } from "../shell/navContext";
import type { CostLine } from "../../data/sectBuildings";
import type { ActiveBondCommission, CommissionNeed } from "../../data/storyQuests";
import { RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { CROPS, PILLS } from "../../data/gameData";
import type { IdleSkillId } from "../../types/game";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { levelForXp } from "../../data/skills/xp";
import { DaoImg } from "../DaoImg";
import { smallArt } from "../../utils/smallArt";
import { Button, InkIcon, ItemIcon, Panel, ScrollHeader, Seal, Sheet, Stagger, cx } from "../ui";
import type { ItemKind } from "../ui";
import { showWhereToFind, type SourceKind } from "../../data/itemSources";
import { useCraftBatch } from "../skills/craftBatch";
import { openItemInfo, type ItemInfoRequest } from "../../utils/itemInfo";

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
 * One recipe input: item art + have/need. Red when short. A missing input also shows its name (an icon and
 * "0/2" alone could not be told apart); the full name is always the accessible label and tooltip.
 */
export const NeedChip: React.FC<{
  kind?: ItemKind;
  itemKey?: string;
  /** Spirit stones instead of an item. */
  stones?: boolean;
  label: string;
  have: number;
  need: number;
  /** Show the item name after the art: only in a detail sheet (a formula's page). Elsewhere a chip is the icon and
   *  the amount, and a tap opens the item's sheet: what it is and where to find it (owner, Dec 2026). */
  showName?: boolean;
}> = ({ kind, itemKey, stones, label, have, need, showName }) => {
  const ok = have >= need;
  const named = Boolean(showName);
  // Every ingredient can be tapped for its sheet (data/itemSources.ts): a missing one opens on where to get it.
  const tappable = !stones && Boolean(itemKey) && kind != null && (SOURCE_KINDS as string[]).includes(kind);
  const findable = tappable && !ok;
  const find = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (findable) showWhereToFind(kind as SourceKind, itemKey!, label);
    else openItemInfo(kind!, itemKey!);
  };
  return (
    <span
      title={`${label}: ${have.toLocaleString()} / ${need.toLocaleString()}`}
      aria-label={`${label} ${have} of ${need}${findable ? ", tap to see where to find it" : tappable ? ", tap for its page" : ""}`}
      {...(tappable
        ? { role: "button", tabIndex: 0, onClick: find, onKeyDown: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && find(e) }
        : {})}
      className={cx(
        "need-chip inline-flex h-7 max-w-full items-center gap-1 rounded-full border pl-[3px] pr-2 text-[11.5px] font-semibold tabular-nums",
        ok ? "border-ink-2/20 bg-paper-4 text-ink" : "border-vermilion/35 bg-[#f8e6dd] text-vermilion",
        tappable && "pressable tap-40 cursor-pointer"
      )}
    >
      {stones || !kind || !itemKey ? (
        <StoneCoin size={20} />
      ) : (
        <ItemIcon kind={kind} itemKey={itemKey} size={22} className="rounded-full" />
      )}
      {named && (
        <span className={cx("min-w-0 truncate font-medium", ok ? "text-ink-2" : "max-w-[8.5rem] text-vermilion")}>{label}</span>
      )}
      <span className="shrink-0">
        {stones ? formatNum(need) : `${formatNum(have)}/${formatNum(need)}`}
      </span>
    </span>
  );
};
const SOURCE_KINDS: SourceKind[] = ["resource", "crop", "seed", "pill", "scroll", "dish", "tool", "gear"];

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

/** A slim tile on a hall's page for a side matter (its commissions, the Ladder of Arms) that opens in a sheet, so the
 *  page holds one job: its recipes (owner, Dec 2026: “a lot of menu options… maybe breaking it out in panels”). */
export const HallTile: React.FC<{ glyph: string; title: string; sub: React.ReactNode; dot?: boolean; onClick: () => void }> = ({
  glyph,
  title,
  sub,
  dot,
  onClick,
}) => (
  <button type="button" onClick={onClick} className="ui-panel pressable relative flex min-h-[56px] w-full min-w-0 items-center gap-2 px-2.5 py-2 text-left">
    <span className="relative shrink-0">
      <Seal glyph={glyph} tone="ink" size={26} />
      {dot && <span className="gz-ready-dot absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-gold" aria-hidden="true" />}
    </span>
    <span className="min-w-0 flex-1">
      <span className="block truncate text-[12.5px] font-bold leading-tight text-ink">{title}</span>
      <span className="mt-0.5 block truncate text-[11px] font-semibold tabular-nums leading-tight text-ink-3">{sub}</span>
    </span>
  </button>
);

/** Hall tiles side by side (one fills the width). */
export const HallTiles: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const n = React.Children.toArray(children).filter(Boolean).length;
  if (!n) return null;
  return <div className={cx("grid gap-2", n > 1 ? "grid-cols-2" : "grid-cols-1")}>{children}</div>;
};

/** Companion bond commissions for a workshop (alchemy / forge / scrolls): a tile with how many wait and are ready,
 *  the requests in a sheet. Nothing when none wait. */
export const CommissionsPanel: React.FC<{
  commissions: ActiveBondCommission[];
  deliverLabel: string;
  onDeliver?: (companionId: string) => void;
  /** Deliver every ready one at once (game/commissions.ts). */
  onDeliverAll?: (companionIds: string[]) => void;
}> = (props) =>
  props.commissions.length ? (
    <HallTiles>
      <CommissionsTile {...props} />
    </HallTiles>
  ) : null;

export const CommissionsTile: React.FC<{
  commissions: ActiveBondCommission[];
  deliverLabel: string;
  onDeliver?: (companionId: string) => void;
  onDeliverAll?: (companionIds: string[]) => void;
}> = ({ commissions, deliverLabel, onDeliver, onDeliverAll }) => {
  const nav = useGameNav();
  const sleek = useSleek();
  const [open, setOpen] = useState(false);
  const ready = commissions.filter((c) => c.canComplete).length;
  if (commissions.length === 0) return null;
  return (
    <>
      <HallTile
        glyph="託"
        title="Commissions"
        sub={
          <>
            {ready ? <span className="text-jade">{ready} of {commissions.length} ready</span> : `${commissions.length} waiting`}
          </>
        }
        dot={ready > 0}
        onClick={() => setOpen(true)}
      />
      <Sheet open={open} onClose={() => setOpen(false)} title="Commissions" subtitle={`${commissions.length} waiting${ready ? ` · ${ready} ready` : ""}`}>
      {/* Many ready at once (17 of 19 in a long game): one tap for all, the same delivery as each row's. */}
      {onDeliverAll && ready > 1 && (
        <Button
          variant="jade"
          block
          className="mb-3"
          onClick={() => {
            onDeliverAll(commissions.filter((c) => c.canComplete).map((c) => c.companionId));
            setOpen(false);
          }}
        >
          {deliverLabel} all ({ready})
        </Button>
      )}
      <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
        {commissions.map((cm) => (
          <li key={cm.companionId} className="py-2.5 first:pt-0 last:pb-0">
            <div className="flex items-center gap-3">
              {/* Tap for her page (Story); what the request needs is listed right below. */}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  nav?.jump("companions", `quest:${cm.companionId}`);
                }}
                className="pressable flex min-w-0 flex-1 items-center gap-3 text-left"
                aria-label={`${cm.companionName}'s request: ${cm.stepTitle}`}
              >
                <DaoImg
                  src={smallArt(cm.portraitUrl) ?? cm.portraitUrl}
                  alt={cm.companionName}
                  className="h-11 w-11 shrink-0 rounded-lg border border-ink-2/25 object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">
                    {cm.companionName} · {cm.stepTitle}
                  </div>
                  <span className="text-[11px] font-semibold text-gold">{cm.gender === "male" ? "His" : "Her"} tale ›</span>
                </div>
              </button>
              {onDeliver &&
                (cm.canComplete ? (
                  <Button variant={sleek ? "ghost" : "jade"} size="sm" className={sleek ? "shrink-0 !text-jade" : undefined} onClick={() => onDeliver(cm.companionId)}>
                    {deliverLabel}
                  </Button>
                ) : (
                  <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-ink-3">{/* A tale rests between chapters (game/taleRest.ts): a bare “in 10h” said nothing of what was waited for. */}
                    {cm.restIn ? `Tale rests · ${cm.restIn.replace(/^in /, "")}` : "Not ready"}
                  </span>
                ))}
            </div>
            {/* What it asks for, here in the hall (playtest: you had to check her page or the Dao Path). Items show
                what you have; a missing one can be tapped to see where to find it. */}
            <CommissionNeeds needs={cm.needs} />
          </li>
        ))}
      </Stagger>
      </Sheet>
    </>
  );
};

const NEED_KIND: Partial<Record<CommissionNeed["kind"], ItemKind>> = { resource: "resource", crop: "crop", pill: "pill", scroll: "scroll" };
function needName(n: CommissionNeed): string {
  const k = n.key ?? "";
  if (n.kind === "resource") return RESOURCES[k as keyof typeof RESOURCES]?.name ?? k;
  if (n.kind === "crop") return CROPS[k as keyof typeof CROPS]?.name ?? k;
  if (n.kind === "pill") return PILLS.find((p) => p.key === k)?.name ?? k;
  if (n.kind === "scroll") return SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k;
  return k;
}
const CommissionNeeds: React.FC<{ needs: CommissionNeed[] }> = ({ needs }) => {
  // Items always (with what you have); bond and power needs only while they are still short.
  const items = needs.filter((n) => NEED_KIND[n.kind] || n.kind === "stones");
  const rest = needs.filter((n) => !NEED_KIND[n.kind] && n.kind !== "stones" && n.have < n.need);
  if (!items.length && !rest.length) return null;
  const label = (n: CommissionNeed) =>
    n.kind === "forged" ? `${n.need} forged` : n.kind === "power" ? `${formatNum(n.need)} Power` : n.kind === "affection" ? `Bond ${n.need}` : `Trust ${n.need}`;
  return (
    <div className="mt-1.5 flex flex-wrap gap-1 pl-14">
      {items.map((n) =>
        n.kind === "stones" ? (
          <NeedChip key="stones" stones label="Spirit Stones" have={n.have} need={n.need} />
        ) : (
          <NeedChip key={`${n.kind}:${n.key}`} kind={NEED_KIND[n.kind]} itemKey={n.key} label={needName(n)} have={n.have} need={n.need} />
        )
      )}
      {rest.map((n) => (
        <span key={n.kind} className="inline-flex h-7 items-center gap-1 rounded-full border border-vermilion/35 bg-[#f8e6dd] px-2 text-[11.5px] font-semibold tabular-nums text-vermilion">
          <Lock className="h-3 w-3" aria-hidden="true" />
          {label(n)}
          {n.kind === "forged" && <span className="opacity-80"> · {n.have}/{n.need}</span>}
        </span>
      ))}
    </div>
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
      <div className="text-[11.5px] text-ink-3">Restore to Lv.1 to begin</div>
    </div>
    <Button variant="gold" size="sm" onClick={onOpenUpgrades}>
      Restore
    </Button>
  </Panel>
);

/** Locked / requirement note shown where an action button would be: a lock and "Needs Forging Lv.3". */
export const LockNote: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <span
    className={cx(
      "inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[12px] font-semibold text-ink-3",
      className
    )}
  >
    <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
    <span>Needs {children}</span>
  </span>
);

/** "Alchemy Lv.4 ›": a skill's level, linked to its record in Character › Life. */
export const SkillLink: React.FC<{ skill: IdleSkillId; xp: number; className?: string }> = ({ skill, xp, className }) => {
  const nav = useGameNav();
  const label = `${SKILL_DEFS[skill].name} Lv.${levelForXp(xp)}`;
  if (!nav) return <span className={cx("text-[12px] font-semibold tabular-nums text-gold", className)}>{label}</span>;
  return (
    <button
      type="button"
      onClick={() => nav.jump("character", `life:${skill}`)}
      aria-label={`${label}: open the skill's record`}
      className={cx("pressable inline-flex min-h-[44px] items-center text-[12px] font-semibold tabular-nums text-gold", className)}
    >
      {label} ›
    </button>
  );
};

/**
 * Splits a recipe list: everything open now plus the next `soon` that open later stay in view; the rest
 * fold under "Opens later (n) ›".
 */
/** A recipe list in the order its levels open (skill level, then hall level), keeping the written order among equals. */
export function byLevel<T>(items: readonly T[], ...levels: ((t: T) => number)[]): T[] {
  return [...items].sort((a, b) => {
    for (const lv of levels) {
      const d = lv(a) - lv(b);
      if (d) return d;
    }
    return 0;
  });
}

export function splitSoon<T>(items: T[], isOpen: (t: T) => boolean, soon = 2): { now: T[]; later: T[] } {
  const now: T[] = [];
  const later: T[] = [];
  let locked = 0;
  items.forEach((t) => {
    if (isOpen(t)) now.push(t);
    else if (locked++ < soon) now.push(t);
    else later.push(t);
  });
  return { now, later };
}

/** The folded tail of a recipe list: "Opens later (21) ›", tap to show the rest. */
export function LaterFold<T>({ items, render, label = "Opens later" }: { items: T[]; render: (t: T) => React.ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  if (items.length === 0) return null;
  return (
    <>
      <SmoothCollapse open={open}>
        <ul className="divide-y divide-[color:var(--hairline)] border-t border-[color:var(--hairline)]">{items.map(render)}</ul>
      </SmoothCollapse>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="pressable mt-1 flex min-h-[44px] w-full items-center gap-1.5 border-t border-[color:var(--hairline)] pt-1 text-left text-[12.5px] font-semibold text-vermilion"
      >
        <Lock className="h-3.5 w-3.5 shrink-0 text-ink-3" aria-hidden="true" />
        {open ? "Hide" : `${label} (${items.length}) ›`}
      </button>
    </>
  );
}

/** A description kept to one line; tap to read it in full. */
export const ClampText: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      aria-expanded={open}
      onClick={() => setOpen((o) => !o)}
      className={cx("w-full text-left text-[11.5px] leading-snug text-ink-3", open ? "block" : "line-clamp-1", className)}
    >
      {children}
    </button>
  );
};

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

/** One input of a recipe, for the Sleek rows: what one piece needs and what you hold. */
export interface NeedSpec {
  kind?: ItemKind;
  itemKey?: string;
  /** Spirit stones instead of an item. */
  stones?: boolean;
  label: string;
  have: number;
  need: number;
}

/** A recipe's stones, materials and herbs as NeedSpecs. */
export function recipeNeeds(o: {
  stones?: number;
  stonesHave?: number;
  materials?: Partial<Record<string, number>>;
  resources?: Partial<Record<string, number>>;
  herbs?: Partial<Record<string, number>>;
  herbStore?: Partial<Record<string, number>>;
}): NeedSpec[] {
  const out: NeedSpec[] = [];
  if (o.stones) out.push({ stones: true, label: "Spirit Stones", have: o.stonesHave ?? 0, need: o.stones });
  for (const [k, n] of Object.entries(o.herbs ?? {}))
    if (n) out.push({ kind: "crop", itemKey: k, label: CROPS[k as keyof typeof CROPS]?.name ?? k, have: o.herbStore?.[k] ?? 0, need: n });
  for (const [k, n] of Object.entries(o.materials ?? {}))
    if (n) out.push({ kind: "resource", itemKey: k, label: RESOURCES[k as keyof typeof RESOURCES]?.name ?? k, have: o.resources?.[k] ?? 0, need: n });
  return out;
}

/** How many pieces your stock pays for (no inputs: as many as you like). */
export const affordable = (needs: NeedSpec[]): number =>
  needs.length === 0 ? Infinity : Math.min(...needs.map((n) => (n.need > 0 ? Math.floor(n.have / n.need) : Infinity)));

/**
 * Sleek: a recipe's inputs for the whole order (the batch picker's ×N): the icon and the amount it takes; only an
 * input you are short of says what you hold, in red, and a tap on it says where to find it.
 */
export const SleekNeeds: React.FC<{ needs: NeedSpec[]; times: number }> = ({ needs, times }) => (
  <>
    {needs.map((n) => {
      const need = n.need * times;
      const short = n.have < need;
      const findable = short && !n.stones && Boolean(n.itemKey) && n.kind != null && (SOURCE_KINDS as string[]).includes(n.kind);
      // Short: where to find it. Enough: what it is (the item's sheet).
      const about = !findable && !n.stones && Boolean(n.itemKey) && n.kind != null;
      const find = (e: React.SyntheticEvent) => {
        e.stopPropagation();
        if (findable) showWhereToFind(n.kind as SourceKind, n.itemKey!, n.label);
        else openItemInfo(n.kind!, n.itemKey!);
      };
      const tap = findable || about;
      return (
        <span
          key={n.stones ? "stones" : `${n.kind}:${n.itemKey}`}
          title={`${n.label}: needs ${need.toLocaleString()}, you have ${n.have.toLocaleString()}`}
          aria-label={`${n.label}: needs ${need}, you have ${n.have}${findable ? ", tap to see where to find it" : ""}`}
          {...(tap ? { role: "button", tabIndex: 0, onClick: find, onKeyDown: (e: React.KeyboardEvent) => (e.key === "Enter" || e.key === " ") && find(e) } : {})}
          className={cx(
            "inline-flex h-6 items-center gap-1 rounded-md pl-0.5 pr-1 text-[12px] font-semibold tabular-nums",
            short ? "bg-vermilion/10 text-vermilion" : "text-ink",
            tap && "pressable cursor-pointer"
          )}
        >
          {n.stones || !n.kind || !n.itemKey ? <StoneCoin size={18} /> : <ItemIcon kind={n.kind} itemKey={n.itemKey} size={18} className="rounded-full" />}
          {formatNum(need)}
          {short && <span className="font-medium opacity-80">· have {formatNum(n.have)}</span>}
        </span>
      );
    })}
  </>
);

/**
 * Sleek interface (utils/uiStyle.ts): one recipe, blueprint or order as a quiet row. The icon, the name and a few
 * pills, the action on the right; underneath, what this order needs and how many you can make. The description
 * waits behind a tap on the name (or the row opens its own sheet, `onOpen`).
 */
export const SleekCraftRow: React.FC<{
  icon: React.ReactNode;
  name: React.ReactNode;
  tags?: React.ReactNode;
  desc?: React.ReactNode;
  /** The inputs; with them the row shows the order's needs (batch × each) and how many you can make. */
  needs?: NeedSpec[];
  /** One order makes this many (the batch picker); `all`: "as many as you can", shown per piece. */
  batch?: { count: number; all: boolean };
  /** Inputs drawn by the caller instead of `needs`. */
  costs?: React.ReactNode;
  /** The button, or nothing while locked. */
  action?: React.ReactNode;
  /** Small actions beside the main one (Use, Eat, Provisions). */
  extra?: React.ReactNode;
  /** "Forging Lv.30": shown in place of the inputs while it can't be made. */
  lock?: React.ReactNode;
  dim?: boolean;
  /** Open the item's own sheet instead of unfolding the description. */
  onOpen?: () => void;
  /** A picker or note under the row (whom a manual is for). */
  below?: React.ReactNode;
  /** The item the row makes: a tap on its icon opens the item's sheet (picture, lore: utils/itemInfo.ts), apart
   *  from the name, which unfolds the description. */
  info?: ItemInfoRequest;
}> = ({ icon, name, tags, desc, needs, batch, costs, action, extra, lock, dim, onOpen, below, info }) => {
  const [open, setOpen] = useState(false);
  const station = useCraftBatch();
  const b = batch ?? station;
  const times = b.all ? 1 : b.count;
  const can = needs ? affordable(needs) : null;
  const ready =
    can === null || lock ? null : can === Infinity ? null : can === 0 ? (
      <span className="ui-tag inline-flex h-6 items-center rounded-md px-1.5 text-[11px] font-semibold text-vermilion">Short</span>
    ) : can < times ? (
      <span className="ui-tag inline-flex h-6 items-center rounded-md bg-gold/15 px-1.5 text-[11px] font-semibold tabular-nums text-[#8a6418]">Only ×{formatNum(can)}</span>
    ) : (
      <span className="ui-tag inline-flex h-6 items-center rounded-md bg-jade/12 px-1.5 text-[11px] font-semibold tabular-nums text-jade">×{formatNum(can)} ready</span>
    );
  // Grid rows: the name, the facts (if any), the description (if any), then the needs.
  const descRow = tags ? 3 : 2;
  const needsRow = descRow + (desc && !onOpen ? 1 : 0);
  return (
    // One grid for every row (owner, Dec 2026: “I love clearly aligned buttons and text”), three columns like a
    // table: the icon; the name, its facts and what it needs, all on one left edge; the button and the count on one
    // right edge. A long name takes two lines rather than an ellipsis; the facts stay on one line (a long last one
    // fades); needs that run long wrap inside their own column, never under the button.
    <li className="py-2.5 first:pt-1 last:pb-0">
      <div
        className={cx(
          "grid grid-cols-[44px_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1",
          // A locked row fades, but not its "Needs …" line: faded grey on faded grey read at 2.6:1 in dark mode.
          dim && "[&>*:not([data-need])]:opacity-60"
        )}
      >
        <div className="col-start-1 self-start" style={{ gridRow: tags ? "1 / span 2" : "1" }}>
          {info ? (
            <button
              type="button"
              aria-label="About this item"
              onClick={() => openItemInfo(info.kind, info.key, info.artKey)}
              className="item-info-tap pressable block rounded-lg"
            >
              {icon}
            </button>
          ) : (
            icon
          )}
        </div>
        <button
          type="button"
          aria-expanded={!onOpen && desc ? open : undefined}
          onClick={() => (onOpen ? onOpen() : desc && setOpen((o) => !o))}
          className="col-start-2 min-w-0 text-left"
          style={{ gridRow: "1" }}
        >
          <span className="line-clamp-2 text-[14px] font-semibold leading-tight text-ink">{name}</span>
        </button>
        <div className="col-start-3 flex items-center justify-end gap-1.5" style={{ gridRow: "1" }}>
          {extra}
          {action ?? (lock ? <Lock className="h-4 w-4 shrink-0 text-ink-3" aria-hidden="true" /> : null)}
        </div>
        {tags && (
          <div className="sleek-facts col-span-2 col-start-2 flex min-w-0 flex-nowrap items-center gap-1 overflow-hidden" style={{ gridRow: "2" }}>
            {tags}
          </div>
        )}
        {desc && !onOpen && (
          <div className="col-span-2 col-start-2 min-w-0" style={{ gridRow: String(descRow) }}>
            <SmoothCollapse open={open}>
              <p className="text-[12px] leading-snug text-ink-3">{desc}</p>
            </SmoothCollapse>
          </div>
        )}
        {lock ? (
          <p data-need className="col-span-2 col-start-2 text-[11.5px] font-semibold text-ink-2" style={{ gridRow: String(needsRow) }}>
            Needs {lock}
          </p>
        ) : needs ? (
          <>
            <div className="col-start-2 mt-0.5 flex min-w-0 flex-wrap items-center gap-x-1 gap-y-1" style={{ gridRow: String(needsRow) }}>
              {times > 1 && <span className="text-[11px] font-semibold tabular-nums text-ink-3">×{times}</span>}
              <SleekNeeds needs={needs} times={times} />
            </div>
            {ready && (
              <span className="col-start-3 mt-0.5 justify-self-end self-start" style={{ gridRow: String(needsRow) }}>
                {ready}
              </span>
            )}
          </>
        ) : (
          costs && (
            <div className="col-span-2 col-start-2 flex flex-wrap gap-x-1" style={{ gridRow: String(needsRow) }}>
              {costs}
            </div>
          )
        )}
      </div>
      {below && <div className="mt-2 pl-[56px]">{below}</div>}
    </li>
  );
};
