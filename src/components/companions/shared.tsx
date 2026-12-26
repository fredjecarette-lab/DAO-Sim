import { smallArt } from "../../utils/smallArt";
import { flushSync } from "react-dom";
import { clampGlide } from "../../utils/foldMotion";
import React from "react";
import { sceneText } from "../ui/SceneText";
import { faceFor } from "../../data/artRegistry";
import { Check, Heart, HeartCrack, Lock, Swords } from "lucide-react";
import { pulseRomanceShift, type RomanceShift } from "../../game/interRomance";
import { usePref } from "../../game/prefs";
import { bondScenePace } from "../../game/bondPacing";
import type {
  AlignmentInfo,
  Companion,
  CropKey,
  GameState,
  MilestoneSceneDef,
  SectPulseChoice,
  SectPulseEvent,
} from "../../types/game";
import type { TailoredGiftKey } from "../../data/gameData";
import { COMPANION_GIFT_CATALOG } from "../../data/gameData";
import { DaoImg } from "../DaoImg";
import { FoldToggle, ItemIcon, cx } from "../ui";
import { showWhereToFind, type SourceKind } from "../../data/itemSources";
import "../../styles/sleek-companions.css";

/* ------------------------------------------------------------------ helpers */

/** Has this talk of hers been heard? */
export function heardTalk(game: GameState, companionId: string, talkId: string): boolean {
  return (game.companionStoryProgress?.[companionId]?.completedEpisodes ?? []).includes(talkId);
}

/** Has every unlock requirement of a bond scene been met? */
export function isMilestoneMet(
  m: MilestoneSceneDef,
  c: Companion,
  game: GameState,
  alignment: AlignmentInfo
): boolean {
  if (c.affection < m.reqAffection) return false;
  if (c.trust < m.reqTrust) return false;
  if (m.reqQuestStage !== undefined && (game.companionQuests?.[c.id] ?? 0) < m.reqQuestStage) return false;
  if (m.reqTalk && !heardTalk(game, c.id, m.reqTalk)) return false;
  if (m.reqAwe !== undefined && c.awe < m.reqAwe) return false;
  if (m.reqRenown !== undefined && game.fame.renown < m.reqRenown) return false;
  if (m.reqDread !== undefined && game.fame.dread < m.reqDread) return false;
  if (m.reqAlignment && !m.reqAlignment.includes(alignment.type)) return false;
  // Her talks first, and a rest between scenes (game/bondPacing.ts).
  if (bondScenePace(m, c, game)) return false;
  return true;
}

/** Missing requirements of a bond scene, e.g. ["Affection 12/30", "Trust 4/20"]. */
export function getMilestoneGaps(
  m: MilestoneSceneDef,
  c: Companion,
  game: GameState,
  alignment: AlignmentInfo
): string[] {
  const gaps: string[] = [];
  const affLabel = c.gender === "male" ? "Brotherhood" : "Affection";
  if (c.affection < m.reqAffection) gaps.push(`${affLabel} ${c.affection}/${m.reqAffection}`);
  if (c.trust < m.reqTrust) gaps.push(`Trust ${c.trust}/${m.reqTrust}`);
  if (m.reqQuestStage !== undefined && (game.companionQuests?.[c.id] ?? 0) < m.reqQuestStage) {
    gaps.push(`Tale ${["", "I", "II", "III", "IV", "V"][m.reqQuestStage] ?? m.reqQuestStage}`);
  }
  if (m.reqTalk && !heardTalk(game, c.id, m.reqTalk)) gaps.push("After your next talk");
  if (m.reqAwe !== undefined && c.awe < m.reqAwe) gaps.push(`Awe ${c.awe}/${m.reqAwe}`);
  if (m.reqRenown !== undefined && game.fame.renown < m.reqRenown)
    gaps.push(`Renown ${game.fame.renown}/${m.reqRenown}`);
  if (m.reqDread !== undefined && game.fame.dread < m.reqDread) gaps.push(`Dread ${game.fame.dread}/${m.reqDread}`);
  if (m.reqAlignment && !m.reqAlignment.includes(alignment.type)) gaps.push(`Path: ${m.reqAlignment.join(" or ")}`);
  // Pacing last, and only once the authored talk it names (if any) is heard, so one "next talk" is shown.
  const pace = m.reqTalk && !heardTalk(game, c.id, m.reqTalk) ? null : bondScenePace(m, c, game);
  if (pace) gaps.push(pace);
  return gaps;
}

/** Gift catalog entry → ItemIcon kind/key (pills vs. herbs). */
export function giftIconProps(key: TailoredGiftKey): { kind: "pill" | "crop"; itemKey: string } {
  const def = COMPANION_GIFT_CATALOG.find((g) => g.key === key);
  return def?.category === "pill" ? { kind: "pill", itemKey: key } : { kind: "crop", itemKey: key };
}

export const herbReqsMet = (reqs: Partial<Record<CropKey, number>> | undefined, herbs: Record<CropKey, number>) =>
  !reqs || (Object.entries(reqs) as [CropKey, number][]).every(([k, n]) => (herbs[k] ?? 0) >= n);

/* --------------------------------------------------------------- primitives */

/** Companion portrait (or her initials on her colour if the art fails). */
export const Portrait: React.FC<{
  c: Companion;
  src?: string;
  alt?: string;
  className?: string;
  round?: boolean;
}> = ({ c, src, alt, className, round }) => (
  // Drawn at 128 px or less everywhere: the 256 px copy (a phone decoded the 896×1200 portrait for every 40 px face);
  // a drop-in look or boudoir portrait its smallest copy (faceFor), not the 1200×1600 original.
  <DaoImg
    src={smallArt(faceFor(src ?? c.portraitUrl)) ?? ""}
    alt={alt ?? c.name}
    className={cx("shrink-0 object-cover object-top", round ? "rounded-full" : "rounded-md", className)}
    fallback={
      <span
        className={cx(
          "grid shrink-0 place-items-center font-heading font-bold text-[#fbfaf6]",
          round ? "rounded-full" : "rounded-md",
          className
        )}
        style={{ backgroundColor: c.bg }}
      >
        {c.name.slice(0, 2)}
      </span>
    }
  />
);

/** Two overlapping round portraits (pulse events, court bonds). */
export const PortraitPair: React.FC<{ a?: Companion; b?: Companion; className?: string }> = ({
  a,
  b,
  className = "h-9 w-9",
}) => (
  <span className="flex shrink-0 -space-x-2.5">
    {a && <Portrait c={a} round className={cx("border-2 border-paper-2 shadow-sm", className)} />}
    {b && <Portrait c={b} round className={cx("border-2 border-paper-2 shadow-sm", className)} />}
  </span>
);

/** An item a requirement names: tapping the chip opens its sheet, on where to get it (data/itemSources.ts). */
export type ReqItem = { kind: SourceKind; key: string };

/** Requirement pill: jade with a tick when met, vermilion when still missing. Naming an item, it can be tapped. */
export const ReqChip: React.FC<{
  label: string;
  met: boolean;
  /** The item it asks for (opens its sheet). */
  item?: ReqItem;
  /** Or any other way to say where it comes from. */
  onFind?: () => void;
}> = ({ label, met, item, onFind }) => {
  const cls = cx(
    "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
    met ? "bg-jade/12 text-jade" : "bg-vermilion/10 text-vermilion"
  );
  const inner = (
    <>
      {met ? <Check className="h-3 w-3" aria-hidden="true" /> : <Lock className="h-2.5 w-2.5" aria-hidden="true" />}
      {label}
    </>
  );
  const find = onFind ?? (item ? () => showWhereToFind(item.kind, item.key) : undefined);
  // An ingredient can be tapped for its sheet: where it is made or found.
  return find ? (
    <button type="button" className={cx(cls, "pressable tap-40 underline decoration-dotted underline-offset-2")} onClick={find} aria-label={`${label}: where to find it`}>
      {inner}
    </button>
  ) : (
    <span className={cls}>{inner}</span>
  );
};

const STAT_TONE = {
  vermilion: "bg-vermilion/10 text-vermilion",
  jade: "bg-jade/12 text-jade",
  gold: "bg-gold/15 text-[#8a6418]",
  violet: "bg-[#593b8b]/10 text-[#593b8b]",
  ink: "bg-ink/8 text-ink-2",
};

/** The bond's colour: vermilion hearts (Affection) for women, jade swords (Brotherhood) for men. */
export const bondTone = (c: Pick<Companion, "gender">): "jade" | "vermilion" => (c.gender === "male" ? "jade" : "vermilion");

/** The bond mark beside hearts and bond counts: a heart for women, crossed swords for men (takes the text colour). */
export const BondIcon: React.FC<{ c: Pick<Companion, "gender">; className?: string }> = ({ c, className }) =>
  c.gender === "male" ? (
    <Swords className={cx("shrink-0", className)} aria-hidden="true" />
  ) : (
    <Heart className={cx("shrink-0 fill-current", className)} aria-hidden="true" />
  );

/** Compact relationship stat chip (Affection 30, Trust 25 …). */
export const StatChip: React.FC<{ label: string; value: React.ReactNode; tone?: keyof typeof STAT_TONE }> = ({
  label,
  value,
  tone = "ink",
}) => (
  <span className={cx("inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-semibold", STAT_TONE[tone])}>
    <span className="opacity-75">{label}</span>
    <span className="font-bold tabular-nums">{value}</span>
  </span>
);

/** details/summary with a rotating chevron; content unrolls when opened. */
export const Collapse: React.FC<{
  title: React.ReactNode;
  meta?: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  className?: string;
}> = ({ title, meta, children, defaultOpen, className }) => (
  <details className={cx("group", className)} open={defaultOpen}>
    <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
      <span className="min-w-0 flex-1 line-clamp-2 leading-snug font-heading text-[15px] font-extrabold text-ink">{title}</span>
      {meta != null && <span className="shrink-0 text-[11.5px] font-medium tabular-nums text-ink-3">{meta}</span>}
      <FoldToggle />
    </summary>
    <div className="pb-1 pt-1">{children}</div>
  </details>
);

/** Labelled paragraph row inside an About section. */
export const InfoRow: React.FC<{ label: string; tone?: string; children: React.ReactNode }> = ({
  label,
  tone = "text-gold",
  children,
}) => (
  <div className="py-2 text-[12.5px] leading-relaxed text-ink-2">
    <div className={cx("co-label mb-0.5 text-[11px] font-bold uppercase tracking-[0.08em]", tone)}>{label}</div>
    {children}
  </div>
);

/** Numbered choice button on paper (pulse events, pavilion, dialogue). */
export const InkChoice: React.FC<{
  index: number;
  label: React.ReactNode;
  sub?: React.ReactNode;
  badge?: React.ReactNode;
  aside?: React.ReactNode;
  disabled?: boolean;
  onClick: () => void;
  className?: string;
}> = ({ index, label, sub, badge, aside, disabled, onClick, className }) => (
  <button
    type="button"
    data-choice=""
    disabled={disabled}
    onClick={onClick}
    className={cx(
      "pressable group flex min-h-[48px] w-full items-start gap-2.5 rounded-lg border border-ink/20 bg-paper-4/80 px-3 py-2.5 text-left transition-colors hover:border-gold hover:bg-paper-4 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
  >
    <span className="mt-px grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-bold tabular-nums text-paper-2 transition-colors group-hover:bg-vermilion">
      {index}
    </span>
    <span className="min-w-0 flex-1">
      {badge && <span className="mb-1 flex flex-wrap items-center gap-1">{badge}</span>}
      <span className="block text-[13.5px] font-semibold leading-snug text-ink">{label}</span>
      {sub}
    </span>
    {aside && <span className="mt-0.5 shrink-0">{aside}</span>}
  </button>
);

/* ------------------------------------------------------------ pulse events */

const pulseGain = (ch: SectPulseChoice) => {
  const parts: string[] = [];
  if (ch.actorAff || ch.targetAff) parts.push(`+${Math.max(ch.actorAff ?? 0, ch.targetAff ?? 0)} ♥`);
  if (ch.actorTrust || ch.targetTrust) parts.push(`+${Math.max(ch.actorTrust ?? 0, ch.targetTrust ?? 0)} Trust`);
  return parts.join(" · ");
};

/** One overheard Inner-Court / courtyard scene with its reply choices. */
/** A choice that brings two women closer (heart) or parts them (broken heart). */
export const RomanceMark: React.FC<{ shift: RomanceShift; className?: string }> = ({ shift, className }) =>
  shift === "closer" ? (
    <Heart aria-label="Brings them closer" className={cx("inline-block h-3.5 w-3.5 shrink-0 fill-current text-vermilion", className)} />
  ) : shift === "apart" ? (
    <HeartCrack aria-label="Parts them" className={cx("inline-block h-3.5 w-3.5 shrink-0 text-ink-3", className)} />
  ) : null;

/** Where two women stand: three small hearts, filled for a crush, courting, lovers. */
export const RomanceLadder: React.FC<{ stage: number }> = ({ stage }) => (
  <span className="flex shrink-0 items-center gap-0.5" aria-label={["Secret crush", "Courting", "Lovers"][stage]}>
    {[0, 1, 2].map((i) => (
      <Heart key={i} aria-hidden="true" className={cx("h-3 w-3", i <= stage ? "fill-current text-vermilion" : "text-ink-3/50")} />
    ))}
  </span>
);

export const PulseEventView: React.FC<{
  ev: SectPulseEvent;
  compMap: Map<string, Companion>;
  onResolve: (eventId: string, choice: SectPulseChoice) => void;
}> = ({ ev, compMap, onResolve }) => {
  const showChoiceEffects = usePref("showChoiceEffects");
  const actor = compMap.get(ev.actorId);
  const target = compMap.get(ev.targetId);
  const scene = (
    <>
      <p className="mt-2 text-[12.5px] leading-relaxed text-ink-2">{ev.summary}</p>
      {ev.dialogueLines && ev.dialogueLines.length > 0 && (
        <div className="mt-2.5 space-y-2">
          {ev.dialogueLines.map((line, idx) => {
            const spk = compMap.get(line.speakerId);
            const second = line.speakerId === ev.targetId;
            return (
              <div key={idx} className={cx("flex items-start gap-2", second && "flex-row-reverse")}>
                {spk && <Portrait c={spk} round className="mt-0.5 h-7 w-7 border border-gold/60" />}
                <div
                  className={cx(
                    "ui-speech max-w-[84%] rounded-lg border px-3 py-1.5 shadow-[0_1px_3px_rgba(20,20,30,0.08)]",
                    second ? "rounded-tr-sm border-gold/35 bg-[#f6f3eb]" : "rounded-tl-sm border-ink/12 bg-paper-4"
                  )}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-gold">
                    <span className="truncate">{line.speakerName}</span>
                    {line.emotion && <span className="shrink-0 font-semibold text-[#593b8b]">{line.emotion}</span>}
                  </div>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-ink">{sceneText(line.text, "text-ink-3")}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
  return (
    <article className="py-3 first:pt-0 last:pb-0">
      <div className="flex items-center gap-2.5">
        <PortraitPair a={actor} b={target} />
        <div className="min-w-0 flex-1">
          <h4 className="font-heading text-[14.5px] font-bold leading-snug text-ink">{ev.title}</h4>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[11px] text-ink-3">
            <span className="tabular-nums">Day {ev.day}</span>
            {ev.bondContextTag && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#593b8b]">{ev.bondContextTag}</span>
              </>
            )}
          </div>
        </div>
      </div>
      {ev.resolved ? (
        <>
          {ev.resolutionText && (
            <div className="mt-2 space-y-1.5">
              {ev.resolutionText.split(/\n\n+/).map((para, i, all) =>
                i === all.length - 1 ? (
                  <p key={i} className="text-[12.5px] font-medium italic leading-relaxed text-jade">
                    {para.replace(/\*/g, "")}
                  </p>
                ) : (
                  <p key={i} className="text-[13px] leading-relaxed text-ink-2">
                    {sceneText(para, "text-ink-3")}
                  </p>
                )
              )}
            </div>
          )}
          <details className="group mt-1">
            <summary className="pressable inline-flex min-h-[36px] cursor-pointer list-none items-center gap-1 text-[12px] font-semibold text-ink-3 [&::-webkit-details-marker]:hidden">
              Read the scene
              <FoldToggle size="sm" />
            </summary>
            <div>{scene}</div>
          </details>
        </>
      ) : (
        <>
          {scene}
          <div className="mt-3 space-y-1.5">
            <p className="co-label text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">Step in</p>
            {ev.choices.map((ch, i) => {
              const gain = showChoiceEffects ? pulseGain(ch) : "";
              const shift = pulseRomanceShift(actor, target, ch);
              return (
                <InkChoice
                  key={i}
                  index={i + 1}
                  label={ch.label}
                  onClick={() => onResolve(ev.id, ch)}
                  aside={
                    gain || shift ? (
                      <span className="flex items-center gap-1.5">
                        <RomanceMark shift={shift} />
                        {gain && <span className="text-[11px] font-bold tabular-nums text-jade">{gain}</span>}
                      </span>
                    ) : undefined
                  }
                />
              );
            })}
          </div>
        </>
      )}
    </article>
  );
};

export const giftCount = (
  key: TailoredGiftKey,
  qiPillCount: number,
  incenseCount: number,
  herbs: Record<CropKey, number>
) => (key === "qiPill" ? qiPillCount : key === "lotusIncense" ? incenseCount : herbs[key as CropKey] ?? 0);

/** Gift tile (Bag style): item art, owned count, Loved/Liked marker. */
export const GiftTile: React.FC<{
  giftKey: TailoredGiftKey;
  name: string;
  count: number;
  loved: boolean;
  liked: boolean;
  disabled: boolean;
  onGive: () => void;
}> = ({ giftKey, name, count, loved, liked, disabled, onGive }) => {
  const icon = giftIconProps(giftKey);
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onGive}
      aria-label={`Give ${name} (${count} owned)${loved ? ", loved" : liked ? ", liked" : ""}`}
      className="pressable flex min-w-0 flex-col items-center gap-1 rounded-lg p-1 text-center disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span className="relative w-full">
        <ItemIcon
          kind={icon.kind}
          itemKey={icon.itemKey}
          count={count}
          edgeColor={loved ? "var(--vermilion)" : liked ? "var(--jade)" : undefined}
        />
        {count === 1 && (
          <span className="absolute bottom-0.5 right-0.5 rounded bg-paper-2/90 px-1 text-[11px] font-bold leading-tight tabular-nums text-ink">
            1
          </span>
        )}
      </span>
      <span className="line-clamp-2 w-full break-words text-[11px] font-semibold leading-tight text-ink">{name}</span>
      <span
        className={cx(
          "text-[11px] font-bold leading-none",
          loved ? "text-vermilion" : liked ? "text-jade" : "text-ink-3"
        )}
      >
        {/* Only what tells something; a plain gift leaves the line blank (it kept the tiles even). */}
        {loved ? "Loved" : liked ? "Liked" : count > 0 ? "\u00a0" : "None"}
      </span>
    </button>
  );
};

/**
 * Sleek: a passage folded to a few lines; a tap opens it in full and another folds it again ("text there when you
 * want to read it"). Classic callers keep their own paragraph.
 */
export const TapClamp: React.FC<{ lines?: 1 | 2 | 3; className?: string; children: React.ReactNode }> = ({
  lines = 2,
  className,
  children,
}) => {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  // The passage opens or folds at once and what lies below glides after it (utils/foldMotion.ts).
  const toggle = () => {
    const el = ref.current;
    const next = !open;
    if (!el) return setOpen(next);
    clampGlide(el, () => flushSync(() => setOpen(next)), () => flushSync(() => setOpen(!next)), !next);
  };
  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      aria-expanded={open}
      onClick={toggle}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), toggle())}
      className={cx(
        "cursor-pointer",
        !open && (lines === 1 ? "line-clamp-1" : lines === 2 ? "line-clamp-2" : "line-clamp-3"),
        className
      )}
    >
      {children}
    </div>
  );
};
