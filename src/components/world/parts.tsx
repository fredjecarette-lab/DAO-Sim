import React from "react";
import { formatNum } from "../../utils/formatNum";
import type { CostLine } from "../../data/sectBuildings";
import { DaoImg } from "../DaoImg";
import { InkIcon, ItemIcon, cx } from "../ui";
import type { ItemKind } from "../ui";

/** Recommended power vs yours, coloured by how ready you are. */
export const PowerCheck: React.FC<{ rec: number; yours: number; className?: string; /** Combat Levels, not Power. */ level?: boolean }> = ({ rec, yours, className, level }) => {
  const ratio = rec > 0 ? yours / rec : 1;
  // Levels: within three below is a fair fight (the Martial overhaul); Power: within 80%.
  const tone = level ? (yours >= rec ? "text-jade" : yours >= rec - 3 ? "text-gold" : "text-vermilion") : ratio >= 1 ? "text-jade" : ratio >= 0.8 ? "text-gold" : "text-vermilion";
  if (level)
    return (
      <span className={cx("text-[11.5px] tabular-nums text-ink-3", className)}>
        Rec. <b className="font-semibold text-ink-2">Combat Lv {rec}</b>
        <span aria-hidden="true"> · </span>
        <span className={cx("font-semibold", tone)}>You Lv {yours}</span>
      </span>
    );
  return (
    <span className={cx("text-[11.5px] tabular-nums text-ink-3", className)}>
      Rec. <b className="font-semibold text-ink-2">{formatNum(rec)}</b>
      <span aria-hidden="true"> · </span>
      <span className={cx("font-semibold", tone)}>You {formatNum(yours)}</span>
    </span>
  );
};

/** Small static pill (status, modifier, reward). Not interactive. */
export const Tag: React.FC<{
  tone?: "ink" | "jade" | "gold" | "vermilion" | "violet";
  className?: string;
  children: React.ReactNode;
}> = ({ tone = "ink", className, children }) => (
  <span
    className={cx(
      "ui-tag inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
      tone === "ink" && "bg-ink/[0.07] text-ink-2",
      tone === "jade" && "bg-jade/12 text-jade",
      tone === "gold" && "bg-gold/15 text-[#8a6418]",
      tone === "vermilion" && "bg-vermilion/10 text-vermilion",
      tone === "violet" && "bg-[#593b8b]/10 text-[#593b8b]",
      className
    )}
  >
    {children}
  </span>
);

/** Art thumbnail with a parchment fallback. */
export const ArtThumb: React.FC<{
  src?: string;
  alt?: string;
  className?: string;
  imgClassName?: string;
  style?: React.CSSProperties;
}> = ({ src, alt = "", className, imgClassName, style }) => (
  <span className={cx("relative block shrink-0 overflow-hidden rounded-lg border border-ink-2/20 bg-paper-3", className)}>
    {src && (
      <DaoImg
        src={src}
        alt={alt}
        style={style}
        className={cx("h-full w-full object-cover", imgClassName)}
        fallback={<span className="block h-full w-full bg-paper-3" />}
      />
    )}
  </span>
);

/**
 * A painted landscape strip for a place (hunting ground, secret realm, city, domain). Renders nothing
 * until a picture exists, so a screen keeps its current look until the art is dropped in
 * (src/art/gemini/<category>/<id>.webp, see docs/gemini-content/PLACES_BRIEF.md).
 */
export const PlaceBanner: React.FC<{ src?: string; className?: string; position?: string }> = ({ src, className, position = "center 45%" }) =>
  src ? (
    <span className={cx("relative block overflow-hidden rounded-md border border-[color:var(--parch-edge)] bg-paper-3", className)}>
      <DaoImg src={src} alt="" className="h-full w-full object-cover" style={{ objectPosition: position }} fallback={<span className="block h-full w-full bg-paper-3" />} />
      {/* A soft paper fade at the bottom edge, so the painting settles into the page. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[rgba(20,16,10,0.22)] to-transparent" />
    </span>
  ) : null;

/** Collapsed flavour text ("About"). */
export const About: React.FC<{ label?: string; className?: string; children: React.ReactNode }> = ({
  label = "About",
  className,
  children,
}) => (
  <details className={cx("group", className)}>
    <summary className="pressable inline-flex min-h-[44px] cursor-pointer list-none items-center gap-1 text-[12px] font-semibold text-ink-3 hover:text-ink [&::-webkit-details-marker]:hidden">
      <span className="inline-block transition-transform duration-200 group-open:rotate-90">
        <InkIcon name="chevronRight" size={14} />
      </span>
      {label}
    </summary>
    <div className="anim-stagger pb-1 text-[12.5px] leading-relaxed text-ink-2">{children}</div>
  </details>
);

const costKind = (id: string): { kind: ItemKind; key: string } | null => {
  const [prefix, key] = id.split(":");
  if (!key) return null;
  if (prefix === "pill") return { kind: "pill", key };
  if (prefix === "scroll") return { kind: "scroll", key };
  if (prefix === "herb") return { kind: "crop", key };
  if (prefix === "res") return { kind: "resource", key };
  return null;
};

/** Supplies / costs with item art: have/need, red when short. */
export const SupplyChips: React.FC<{ lines: CostLine[] }> = ({ lines }) => (
  <div className="flex flex-wrap gap-1.5">
    {lines.map((l) => {
      const icon = costKind(l.id);
      return (
        <span
          key={l.id}
          title={l.label}
          className={cx(
            "inline-flex items-center gap-1.5 rounded-full py-0.5 pl-0.5 pr-2 text-[11px] font-semibold tabular-nums",
            l.ok ? "bg-ink/[0.06] text-ink-2" : "bg-vermilion/10 text-vermilion"
          )}
        >
          {icon && <ItemIcon kind={icon.kind} itemKey={icon.key} size={20} className="rounded-full" />}
          <span>{l.label}</span>
          {formatNum(l.have)}/{formatNum(l.need)}
        </span>
      );
    })}
  </div>
);

/** Collapsed list of locked entries at the bottom of a list. */
export const LockedList: React.FC<{
  title: string;
  rows: { id: string; name: string; sub: string; req: string }[];
}> = ({ title, rows }) => (
  <details className="ui-panel group px-3.5">
    <summary className="pressable flex min-h-[48px] cursor-pointer list-none items-center gap-2 text-[13px] font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
      <InkIcon name="lock" size={16} />
      <span className="flex-1">
        {title} <span className="tabular-nums text-ink-3">({rows.length})</span>
      </span>
      <span className="inline-block text-ink-3 transition-transform duration-200 group-open:rotate-90">
        <InkIcon name="chevronRight" size={16} />
      </span>
    </summary>
    <ul className="divide-y divide-[color:var(--hairline)] border-t border-[color:var(--hairline)] pb-1">
      {rows.map((r, i) => (
        <li key={r.id} className="anim-stagger flex items-center gap-3 py-2.5" style={{ ["--i" as string]: i }}>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[13px] font-semibold text-ink-2">{r.name}</div>
            <div className="text-[11.5px] leading-snug text-ink-3">{r.sub}</div>
          </div>
          <Tag className="shrink-0">{r.req}</Tag>
        </li>
      ))}
    </ul>
  </details>
);
