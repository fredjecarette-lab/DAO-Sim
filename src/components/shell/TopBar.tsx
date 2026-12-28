import { thumbFor } from "../../data/artRegistry";
import { smallArt } from "../../utils/smallArt";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { formatNum } from "../../utils/formatNum";
import { closeWindows } from "../../utils/windowNav";
import type { IdleSkillId } from "../../types/game";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import type { WardrobeAnnouncement } from "../character/useWardrobeNews";
import { announceMs, type LevelUpAnnouncement } from "../skills/LevelUpToast";
import { SkillSeal } from "../skills/skillUi";
import { DaoImg } from "../DaoImg";
import { useAnimatedNumber } from "../RewardFlyOverlay";
import { useMotionIdle } from "../../utils/idleMotion";
import { InkIcon, ItemIcon, cx } from "../ui";

/** The idle action that is running (gathering or hunting), shown as a small button in the top bar. */
export interface ActiveGatherInfo {
  /** What it yields (gathering: the resource; hunting: the creature's id). */
  itemKey: string;
  /** "Woodcutting · Cloudpeak Bamboo", "Hunting · Ironclaw Mist Fox" */
  label: string;
  /** A count that rises with each yield (items owned, or kills): a rise shows a "+N" pop. */
  owned: number;
  /** The picture, when it isn't the resource's icon (hunting: the creature's painting). */
  picture?: React.ReactNode;
  onOpen: () => void;
}

/**
 * Top-bar shortcut to the running gathering action (playtest: "show it in the top bar so I can
 * navigate to that skill quickly, and pop up when I get an item"). New items pop a small "+N".
 */
const GatherChip: React.FC<{ info: ActiveGatherInfo }> = ({ info }) => {
  const prev = useRef({ key: info.itemKey, owned: info.owned });
  const [pop, setPop] = useState<{ n: number; id: number } | null>(null);
  useEffect(() => {
    const p = prev.current;
    if (p.key === info.itemKey && info.owned > p.owned) setPop({ n: info.owned - p.owned, id: Date.now() });
    prev.current = { key: info.itemKey, owned: info.owned };
  }, [info.itemKey, info.owned]);
  useEffect(() => {
    if (!pop) return;
    const t = window.setTimeout(() => setPop(null), 2600);
    return () => window.clearTimeout(t);
  }, [pop]);
  return (
    <button
      type="button"
      onClick={() => {
        closeWindows();
        info.onOpen();
      }}
      aria-label={`${info.label}: open it`}
      title={info.label}
      className="pressable relative grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-gold-2/45 hover:bg-white/5"
    >
      <span className="gather-chip-ring absolute inset-[3px] rounded-[8px]" aria-hidden="true" />
      {info.picture ?? <ItemIcon kind="resource" itemKey={info.itemKey} size={30} className="rounded-md" />}
      {pop && (
        <span
          key={pop.id}
          aria-live="polite"
          className="gather-chip-pop pointer-events-none absolute -bottom-1 left-1/2 rounded-full bg-jade px-1.5 text-[10.5px] font-bold leading-[16px] text-white shadow"
        >
          +{pop.n}
        </span>
      )}
    </button>
  );
};

/** 77,235 · 1.24M · 3.1B — keeps the stones chip narrow on phones. */
export function formatStones(n: number): string {
  return formatNum(Math.floor(n), { fixed: true });
}

interface TopBarProps {
  name: string;
  portraitUrl: string;
  portraitFilter?: string;
  realmName: string;
  alignmentLabel: string;
  /** Animated display value. */
  stones: number;
  qi: number;
  maxQi: number;
  journalCount: number;
  onOpenCharacter: () => void;
  onOpenJournal: () => void;
  onOpenMenu: () => void;
  /** The running idle gathering action, if any (hidden while its own page is open). */
  activeGather?: ActiveGatherInfo | null;
  /** A skill just levelled up: the bar announces it for a moment (tap opens the skill). */
  levelUp?: LevelUpAnnouncement | null;
  onOpenLevelUp?: (skill: IdleSkillId) => void;
  /** A Wardrobe look is ready to claim (tap opens the Wardrobe). */
  wardrobeNews?: WardrobeAnnouncement | null;
  onOpenWardrobe?: () => void;
  /** Tap on the stone count: where stones can go. */
  onOpenStones?: () => void;
}

/** Like the level-up news: the look's portrait, its name in gold, and a tap opens the Wardrobe. */
const WardrobeBanner: React.FC<{ news: WardrobeAnnouncement; onOpen?: () => void }> = ({ news, onOpen }) => (
  <button
    key={news.key}
    type="button"
    onClick={() => {
      closeWindows();
      onOpen?.();
    }}
    className="topbar-news pressable absolute inset-0 flex items-center gap-2.5 overflow-hidden pl-3 pr-3 text-left"
    role="status"
    aria-label={`${news.blessed ? "New vestments" : "A new look"}: ${news.name}. Open the Wardrobe`}
  >
    <span className="topbar-news-seal block h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-gold-2 bg-lacquer-2">
      <DaoImg src={news.portraitUrl} alt="" className="h-full w-full scale-[1.35] object-cover object-[center_14%]" />
    </span>
    <span className="min-w-0 flex-1 leading-tight">
      <span className="topbar-news-title block truncate font-heading text-[15px] font-bold tracking-[0.02em]">
        {news.blessed ? "New vestments" : "A new look"}: {news.name}
      </span>
      <span className="block truncate text-[11px] text-[#c9c3b4]">
        {news.more > 0 ? `+${news.more} more · ` : ""}Try it on in the Wardrobe
      </span>
    </span>
    <span className="topbar-news-sheen pointer-events-none absolute inset-y-0 w-1/3" aria-hidden="true" />
  </button>
);

/**
 * The bar turns into the news for a moment: the skill's seal, "Mining reached Lv.12" in gold, a sheen
 * sweeping across and a few glints on the words; the usual row fades back when it ends.
 */
const LevelUpBanner: React.FC<{ news: LevelUpAnnouncement; onOpen?: (skill: IdleSkillId) => void }> = ({ news, onOpen }) => (
  <button
    key={news.key}
    type="button"
    onClick={() => {
      closeWindows();
      onOpen?.(news.skill);
    }}
    className="topbar-news pressable absolute inset-0 flex items-center gap-2.5 overflow-hidden pl-3 pr-3 text-left"
    style={{ animationDuration: `${announceMs(news)}ms` }}
    role="status"
    aria-label={`${SKILL_DEFS[news.skill].name} reached Lv.${news.level}${news.opens.length ? `, opening ${news.opens.map((o) => o.name).join(", ")}` : ""}: open the skill`}
  >
    <span className="topbar-news-seal shrink-0">
      <SkillSeal skill={news.skill} size={32} stamp />
    </span>
    <span className="min-w-0 flex-1 leading-tight">
      <span className="topbar-news-title block truncate font-heading text-[15px] font-bold tracking-[0.02em]">
        {SKILL_DEFS[news.skill].name} reached Lv.{news.level}
      </span>
      <span className="block truncate text-[11px] text-[#c9c3b4]">
        {/* What the level opens comes first (RuneScape's “You can now…”), then any milestone reward. */}
        {news.mastery ? (
          <span className="topbar-news-opens font-semibold text-[#f1d796]">Mastery opened: {news.mastery.name}</span>
        ) : news.opens.length ? (
          <span className="topbar-news-opens">
            Opens <b className="font-semibold text-[#f1d796]">{news.opens[0].name}</b>
            {news.opens.length > 1 ? ` and ${news.opens.length - 1} more` : ""}
          </span>
        ) : (
          news.reward ?? "Your craft deepens."
        )}
        {(news.mastery || news.opens.length > 0) && news.reward ? ` · ${news.reward}` : ""}
      </span>
    </span>
    {/* The first new thing's picture, set down beside the words a beat after them. */}
    {!news.mastery && news.opens[0]?.icon && (
      <span className="topbar-news-gift relative z-[1] shrink-0" aria-hidden="true">
        <ItemIcon kind={news.opens[0].icon.kind} itemKey={news.opens[0].icon.key} artKey={news.opens[0].icon.artKey} size={34} rarity={null} />
      </span>
    )}
    <span className="topbar-news-glints pointer-events-none absolute inset-y-0 left-12 w-[60%]" aria-hidden="true">
      <i style={{ left: "18%", top: "26%", animationDelay: "420ms" }} />
      <i style={{ left: "52%", top: "18%", animationDelay: "760ms" }} />
      <i style={{ left: "78%", top: "38%", animationDelay: "1080ms" }} />
    </span>
    <span className="topbar-news-sheen pointer-events-none absolute inset-y-0 w-1/3" aria-hidden="true" />
  </button>
);

/** Sparks for the news wave: fixed, varied (across the width, from the middle out, two pulses). */
const WAVE_SPARKS = Array.from({ length: 34 }, (_, i) => {
  const r = (n: number) => ((Math.sin((i + 3) * 78.233 * n) * 43758.5453) % 1 + 1) % 1;
  const x = 4 + r(1) * 92;
  const fromMid = Math.abs(x - 50) / 50;
  const second = i % 3 === 0;
  return {
    x,
    fall: 60 + r(2) * 150,
    drift: (r(3) - 0.5) * 34,
    size: 3 + r(4) * 4,
    delay: Math.round(120 + fromMid * 520 + r(5) * 160 + (second ? 1700 : 0)),
    dur: Math.round(1300 + r(6) * 900),
    gold: r(7) > 0.25,
  };
});

/** The wave under the top bar when it announces something: a soft beam of light pours down from its gold edge and
 *  sparks fall and drift out of it, from the middle outwards, twice. */
const NewsWave: React.FC = () => (
  <span className="news-wave pointer-events-none absolute inset-x-0 top-full" aria-hidden="true">
    <span className="news-wave-beam" />
    <span className="news-wave-beam news-wave-beam-2" />
    {WAVE_SPARKS.map((p, i) => (
      <i
        key={i}
        className={p.gold ? "news-spark" : "news-spark news-spark-pale"}
        style={
          {
            left: `${p.x}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}ms`,
            animationDuration: `${p.dur}ms`,
            "--fall": `${p.fall}px`,
            "--drift": `${p.drift}px`,
          } as React.CSSProperties
        }
      />
    ))}
  </span>
);

/** The spirit dust around the Qi bar: fixed, varied grains (start, drift, speed, a few that swirl, some gold). */
const QI_DUST = Array.from({ length: 20 }, (_, i) => {
  const r = (n: number) => ((Math.sin((i + 1) * 12.9898 * n) * 43758.5453) % 1 + 1) % 1;
  const big = r(7) > 0.7;
  const swirl = r(8) > 0.6;
  return {
    x: Math.round(r(1) * 90),
    y: 10 + Math.round(r(2) * 80),
    dur: 26 + Math.round(r(4) * 18),
    delay: Math.round(r(5) * 44),
    o: +(0.5 + r(6) * 0.35).toFixed(2),
    // One of four fixed paths (index.css): small or larger grain, straight drift or one loop.
    path: swirl ? (big ? "pd" : "pc") : big ? "pb" : undefined,
    gold: r(9) > 0.65,
  };
});

/** Sticky lacquer top bar: identity, spirit stones, Journal + menu, Qi bar underneath. */
export const TopBar: React.FC<TopBarProps> = ({
  name,
  portraitUrl,
  portraitFilter,
  realmName,
  alignmentLabel,
  stones,
  qi,
  maxQi,
  journalCount,
  onOpenCharacter,
  onOpenJournal,
  onOpenMenu,
  activeGather,
  levelUp,
  onOpenLevelUp,
  wardrobeNews,
  onOpenWardrobe,
  onOpenStones,
}) => {
  const qiPct = Math.max(0, Math.min(100, (qi / Math.max(1, maxQi)) * 100));
  // Qi arrives once a second (the idle tick): the fill glides across each second, slightly longer than the tick so it
  // never stops between updates. A drop (Qi spent on a breakthrough) eases down quickly instead. Transform only.
  const lastQiPct = useRef(qiPct);
  const qiFalling = qiPct < lastQiPct.current - 0.5;
  useEffect(() => {
    lastQiPct.current = qiPct;
  }, [qiPct]);
  // Resting (no touch for a while, utils/idleMotion.ts): step once a second, so the screen is redrawn once, not every frame.
  const resting = useMotionIdle();
  const qiGlide = qiFalling ? "transform 450ms ease-out" : resting ? "none" : "transform 1100ms linear";
  // The stones counter counts up here (when a reward flies to it), so only the bar redraws while it does.
  const shownStones = useAnimatedNumber(Math.floor(stones), 460, "stones");
  // Windows open below the bar (--topbar-bottom), so it keeps its height known to them.
  const ref = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Its full height, status-bar padding included: the padding (the phone's safe area) is often
    // only known after the first layout, and a content-box observer never sees it change.
    const set = () => document.documentElement.style.setProperty("--topbar-bottom", `${Math.round(el.getBoundingClientRect().bottom)}px`);
    set();
    const raf = requestAnimationFrame(set);
    window.addEventListener("resize", set);
    window.addEventListener("orientationchange", set);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(set) : null;
    ro?.observe(el, { box: "border-box" });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", set);
      window.removeEventListener("orientationchange", set);
      ro?.disconnect();
    };
  }, []);
  // Its buttons close any open window first, then go where you tapped.
  const go = (fn: () => void) => () => {
    closeWindows();
    fn();
  };
  const tightRealm = Boolean(activeGather) && realmName.length > 16;
  return (
    <header
      ref={ref}
      data-app-topbar=""
      data-under-scene=""
      // Above sheets, dialogs and pages (z 40-50), below scenes and story moments (z 55+): see utils/windowNav.ts.
      className="ui-lacquer sticky top-0 z-[52] border-b-2 border-gold shadow-[0_4px_14px_-6px_rgba(10,10,16,0.6)]"
      style={{ paddingTop: "var(--safe-top)" }}
    >
      <div className="relative mx-auto h-[var(--topbar-h)] w-full max-w-3xl">
      {levelUp ? <LevelUpBanner news={levelUp} onOpen={onOpenLevelUp} /> : wardrobeNews && <WardrobeBanner news={wardrobeNews} onOpen={onOpenWardrobe} />}
      {/* A wave of gold sparks falling from the bar while it carries the news, so the eye finds it. */}
      {((levelUp && !levelUp.quiet) || (!levelUp && wardrobeNews)) && <NewsWave key={levelUp ? `l${levelUp.key}` : `w${wardrobeNews!.key}`} />}
      <div className={cx("topbar-row flex h-full w-full items-center gap-2 pl-3 pr-2", (levelUp || wardrobeNews) && "topbar-row-away")}>
        <button
          type="button"
          onClick={go(onOpenCharacter)}
          aria-label={`${name}: open Character`}
          className="pressable flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 rounded-lg text-left"
        >
          <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-gold-2 bg-lacquer-2">
            <DaoImg
              // The hero's 1200 px portrait drawn at 36 px: its tile copy (perf audit, Dec 2026).
              src={portraitUrl ? thumbFor(smallArt(portraitUrl) ?? portraitUrl) : portraitUrl}
              alt=""
              style={{ filter: portraitFilter }}
              className="h-full w-full scale-[1.35] object-cover object-[center_14%]"
              fallback={
                <span className="grid h-full w-full place-items-center font-heading text-sm font-bold text-gold-2">
                  {name.slice(0, 1)}
                </span>
              }
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-[15px] font-bold tracking-[0.02em] text-[#f1eee6]">
              {name}
            </span>
            {/* Realm and path wrap as whole units (never cut off); the path is told apart by colour. Beside a running
                action a long realm name ran under its button: it takes both lines there, and the path waits. */}
            <span className="flex flex-wrap gap-x-1.5 text-[11px] leading-tight">
              <span className={cx("text-gold-2", !tightRealm && "whitespace-nowrap")}>{realmName}</span>
              {!tightRealm && <span className="whitespace-nowrap text-[#c9c3b4]">{alignmentLabel}</span>}
            </span>
          </span>
        </button>

        {activeGather && <GatherChip info={activeGather} />}

        {/* Tap: where stones can go (StonesSheet). */}
        <button
          type="button"
          data-reward-target="stones"
          title="Spirit Stones"
          onClick={onOpenStones ? go(onOpenStones) : undefined}
          className="pressable flex h-11 shrink-0 items-center"
        >
          {/* A 32 px pill in a 44 px tap. */}
          <span className="flex h-8 items-center gap-1 rounded-full border border-gold-2/50 bg-gold-2/15 px-2.5 text-[12px] font-bold tabular-nums text-[#f6dfa4]">
            <InkIcon name="stones" size={14} />
            <span aria-label={`${Math.floor(stones).toLocaleString()} Spirit Stones`}>{formatStones(shownStones)}</span>
          </span>
        </button>

        <button
          type="button"
          onClick={go(onOpenJournal)}
          aria-label={journalCount > 0 ? `Dao Journal, ${journalCount} waiting` : "Dao Journal"}
          className="pressable relative grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-gold-2/45 text-[#f1eee6] hover:bg-white/5"
        >
          <InkIcon name="journal" size={21} />
          {journalCount > 0 && (
            <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full border-[1.5px] border-[#18191e] bg-vermilion px-1 text-[10px] font-bold leading-none text-white">
              {journalCount > 9 ? "9+" : journalCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={go(onOpenMenu)}
          aria-label="Menu"
          className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-gold-2/45 text-[#f1eee6] hover:bg-white/5"
        >
          <InkIcon name="menu" size={21} />
        </button>
      </div>
      </div>
      <div
        data-reward-target="qi"
        role="progressbar"
        aria-label={`Qi ${Math.floor(qi).toLocaleString()} of ${maxQi.toLocaleString()}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(qiPct)}
        className="qibar-track relative h-[var(--qibar-h)] overflow-hidden"
      >
        <div
          data-qi-fill=""
          className="absolute inset-y-0 left-0 w-full overflow-hidden"
          style={{ transform: `translateX(${qiPct - 100}%)`, transition: qiGlide }}
        >
          {/* Qi flowing: shifting jade, two waves rippling at different speeds, a slow breath, drifting motes,
              and the glowing crest at the fill's edge (index.css .qibar-*). */}
          <span aria-hidden="true" className="qibar-flow" />
          <span aria-hidden="true" className="qibar-wave" />
          <span aria-hidden="true" className="qibar-breathe" />
          <span aria-hidden="true" className="qibar-mote" />
          <span aria-hidden="true" className="qibar-mote qm-b" />
          {qiPct > 1 && <span aria-hidden="true" className="qibar-crest" />}
          {/* Earned Qi flows in: a glint runs through the filled part (RewardFlyOverlay adds anim-qibar-surge). */}
          <span aria-hidden="true" className="qibar-flash" />
          <span aria-hidden="true" className="qibar-glint" />
        </div>
      </div>
      {/* Spirit dust drifting around the bar, only over the filled Qi. A window slides with the fill while the dust
          inside slides back the same amount, so the grains stay put and are revealed as the jade grows, all in
          transforms (no relayout each second). index.css .qibar-dust. */}
      <div aria-hidden="true" className="qibar-dust" style={{ transform: `translateX(${qiPct - 100}%)`, transition: qiGlide === "none" ? "opacity 1.2s ease" : `${qiGlide}, opacity 1.2s ease` }}>
        <div className="qibar-dust-in" style={{ transform: `translateX(${100 - qiPct}%)`, transition: qiGlide }}>
          {QI_DUST.map((d, i) => (
            <i key={i} style={{ left: `${d.x}%`, top: `${d.y}%`, opacity: d.o, ["--c" as string]: d.gold ? "#ffe2a0" : "#d8ffe9" }}>
              <b className={d.path} style={{ animationDuration: `${d.dur}s`, animationDelay: `${-d.delay}s` }} />
            </i>
          ))}
        </div>
      </div>
    </header>
  );
};
