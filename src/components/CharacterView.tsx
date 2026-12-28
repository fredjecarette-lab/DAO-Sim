import { subTabOpen } from "../game/storyUnlocks";
import { scrollPageTop, settle } from "../utils/pageScroll";
import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  REALMS,
  TECHNIQUES,
  TECHNIQUE_MAX_MASTERY,
  calculateEconomyRates,
  getAlignment,
  getTechniqueMasteryLevel,
  getTechniqueMasteryQiBonus,
  getTechniqueMasteryThreshold,
} from "../data/gameData";
import type {
  AlignmentInfo,
  EquipPos,
  EquipSlot,
  GameState,
  JumpTarget,
  PillKey,
  ScrollKey,
  TechniqueDef,
} from "../types/game";
import { CITIES } from "../data/worldData";
import { Tag } from "./world/parts";
import { useSleek } from "../utils/uiStyle";
import { DaoTreeView } from "./character/DaoTreeView";
import { Button, FadeSwitch, FilterChips, FoldToggle, Panel, ProgressBar, RibbonTabs, ribbonTapJustHappened, ScrollHeader, ArtSeal, Seal, SmoothCollapse, StatTile, Stagger, cx } from "./ui";

const SUB_ORDER = ["hero", "bag", "life", "pets", "skills", "arts"];
import { HeroStats, HeroTab } from "./character/HeroTab";
import { LifeSkillsView, LifeSkillsViewProps } from "./skills/LifeSkillsView";
import { BagTab } from "./character/BagTab";
import { PetsTab } from "./character/PetsTab";
import { ACUPOINT_COUNT } from "../data/cultivation/meridians";
import { CULTIVATION_TUNING } from "../data/cultivation/tuning";
import { COURT_QI, masteryTier, pathResonance } from "../data/cultivation/techniques";
import { elementOf, rootPower } from "../data/cultivation/roots";
import { formatQi, formatRate } from "./cultivation/format";

/** Element seal glyph + colour for technique cards. */
const ELEMENT_STYLE: Record<NonNullable<TechniqueDef["element"]>, { glyph: string; tone: "ink" | "jade" | "vermilion" | "gold" }> = {
  Metal: { glyph: "金", tone: "ink" },
  Wood: { glyph: "木", tone: "jade" },
  Water: { glyph: "水", tone: "ink" },
  Fire: { glyph: "火", tone: "vermilion" },
  Earth: { glyph: "土", tone: "gold" },
  Thunder: { glyph: "雷", tone: "vermilion" },
  Ice: { glyph: "冰", tone: "jade" },
};

function formatDuration(totalSec: number): string {
  const s = Math.ceil(totalSec);
  if (s >= 3600) return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
  if (s >= 60) return `${Math.floor(s / 60)}m`;
  return `${s}s`;
}

export type CharacterSubView = "hero" | "bag" | "life" | "pets" | "skills" | "arts";

/** Old sub-view ids (links, saves of UI state) → new ones. */
export function normalizeCharacterSubView(sub?: string): CharacterSubView | null {
  if (!sub) return null;
  if (sub === "profile" || sub === "hero" || sub === "fame") return "hero";
  if (sub === "bag" || sub === "inventory" || sub === "gear") return "bag";
  if (sub === "skills" || sub === "dao") return "skills";
  if (sub === "life" || sub.startsWith("life:") || sub === "lifeskills") return "life";
  if (sub === "arts" || sub === "techniques") return "arts";
  if (sub === "pets" || sub === "cubs") return "pets";
  return null;
}

interface CharacterViewProps {
  subView: CharacterSubView;
  onChangeSubView: (view: CharacterSubView) => void;
  game: GameState;
  stats: HeroStats;
  portraitUrl: string;
  portraitFilter?: string;
  costumeName: string;
  alignment: AlignmentInfo;
  publicTitle: string;
  onOpenWardrobe: () => void;
  /** Looks earned and not yet claimed (badge on the Wardrobe button). */
  wardrobeClaimable?: number;
  onEquip: (slot: EquipPos, uid: string | null) => void;
  onSetStyle?: (style: import("../types/martial").CombatStyle) => void;
  onAutoEquip?: () => void;
  /** Put on a gear set's pieces you own (Hero › Sets). */
  onWearSet?: (key: string) => void;
  onEquipCompanion: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  /** Bag: smelt, fuse and keep spare gear. */
  gearCare: import("../hooks/useSectActions").GearCareActions;
  /** An item's new lore notes were read (Bag). */
  onLoreSeen?: (kind: import("../game/itemTally").LoreKind, id: string) => void;
  onConsumePill: (key: PillKey) => void;
  onUseScroll: (key: ScrollKey, companionId?: string) => void;
  onJump: (tab: JumpTarget, sub?: string) => void;
  /** Opens Word of you from Hero, beside Renown and Dread. */
  onOpenWord?: () => void;
  onSelectTechnique: (techId: string) => void;
  onTemperMeridian: () => void;
  onUpgradeSkill: (skillId: string) => void;
  onRefineInsight: () => void;
  /** Phase 7: Life Skills screen. */
  life: LifeSkillsViewProps;
}

export const CharacterView: React.FC<CharacterViewProps> = (props) => {
  const { subView, onChangeSubView, game } = props;
  const prevSubViewRef = useRef(subView);
  useLayoutEffect(() => {
    if (prevSubViewRef.current === subView) return;
    prevSubViewRef.current = subView;
    if (ribbonTapJustHappened()) return;
    return settle(() => scrollPageTop());
  }, [subView]);

  const spareGear = game.inventoryGear.some(
    (g) => !game.protagonistGear[g.slot] && !Object.values(game.companionGear).some((cg) => Object.values(cg ?? {}).includes(g.uid))
  );

  return (
    <div>
      <RibbonTabs<CharacterSubView>
        label="Character sections"
        value={subView}
        onChange={onChangeSubView}
        tabs={[
          { id: "hero", label: "Hero", badge: spareGear || undefined },
          { id: "bag", label: "Bag" },
          { id: "life", label: "Life" },
          { id: "pets", label: "Pets" },
          { id: "skills", label: "Dao Tree" },
          { id: "arts", label: "Arts" },
        ].filter((t) => subTabOpen(game, "character", t.id)) as { id: CharacterSubView; label: string; badge?: number }[]}
      />
      <FadeSwitch switchKey={subView} index={SUB_ORDER.indexOf(subView)}>
      {subView === "hero" && (
        <HeroTab
          game={game}
          stats={props.stats}
          portraitUrl={props.portraitUrl}
          portraitFilter={props.portraitFilter}
          costumeName={props.costumeName}
          alignment={props.alignment}
          publicTitle={props.publicTitle}
          onEquip={props.onEquip}
          onSetStyle={props.onSetStyle}
          onAutoEquip={props.onAutoEquip}
          onWearSet={props.onWearSet}
          onGoHunt={() => props.onJump("expeditions", "groves")}
          onOpenWord={props.onOpenWord}
          onOpenSkill={(sk) => props.onJump("character", `life:${sk}`)}
          onOpenWardrobe={props.onOpenWardrobe}
          wardrobeClaimable={props.wardrobeClaimable}
          onGoForge={() => props.onJump("sect", "forge")}
        />
      )}
      {subView === "bag" && (
        <BagTab
          game={game}
          onEquip={props.onEquip}
          onEquipCompanion={props.onEquipCompanion}
          gearCare={props.gearCare}
          onConsumePill={props.onConsumePill}
          onUseScroll={props.onUseScroll}
          onJump={props.onJump}
          lifeActions={props.life.actions}
          onLoreSeen={props.onLoreSeen}
        />
      )}
      {subView === "life" && <LifeSkillsView {...props.life} record onJump={props.onJump} />}
      {subView === "pets" && <PetsTab game={game} onJump={props.onJump} />}
      {subView === "skills" && <SkillsTab {...props} />}
      {subView === "arts" && <ArtsTab {...props} />}
      </FadeSwitch>
    </div>
  );
};

/** Dao Tree: a normal scrolling page (Phase 8 redesign, no pannable canvas). */
const SkillsTab: React.FC<CharacterViewProps> = ({ game, onUpgradeSkill, onRefineInsight }) => (
  <DaoTreeView game={game} onUpgradeSkill={onUpgradeSkill} onRefineInsight={onRefineInsight} />
);

type ArtFilter = "open" | "learn" | "sealed";

/** The art you cultivate now: what it gives you, plainly, and the better art if one is open. */
const ActiveArtCard: React.FC<{
  game: GameState;
  tech: TechniqueDef;
  align: ReturnType<typeof getAlignment>["type"];
  best: { name: string; gain: string; onCultivate: () => void } | null;
}> = ({ game, tech, align, best }) => {
  const rates = calculateEconomyRates(game);
  const el = ELEMENT_STYLE[tech.element ?? "Earth"];
  const level = getTechniqueMasteryLevel(game.techniqueMastery[tech.id] ?? 0);
  const mastery = Math.round(getTechniqueMasteryQiBonus(level) * 100);
  const techEl = elementOf(tech.element);
  const rootRaw = techEl ? Math.round(8 * rootPower(game.cultivation.roots, (e) => e === techEl)) : 0;
  // Major Mastery: the art counts as a Common root of its element (data/cultivation/bonuses.ts).
  const root = level >= 7 ? Math.max(16, rootRaw) : rootRaw;
  const path = Math.round(pathResonance(tech.path, align) * 100);
  // What the court's Affection adds: for the Taiyi method the largest part by far, and shown nowhere until Dec 2026.
  const court = Math.round(game.companions.reduce((n, c) => n + c.affection, 0) * (tech.courtQi ?? COURT_QI) * 100);
  const signed = (n: number) => (n > 0 ? `+${n}%` : n < 0 ? `−${-n}%` : "—");
  return (
    <div className="mb-3 rounded-xl border border-[color:var(--hairline)] bg-paper-4/60 p-3">
      <div className="flex items-center gap-3">
        <ArtSeal category="techniques" id={tech.id} glyph={el.glyph} tone={el.tone} size={44} />
        <div className="min-w-0 flex-1">
          <div className="line-clamp-2 font-heading text-[15px] font-bold leading-snug text-ink">{tech.name}</div>
          <div className="text-[11.5px] text-ink-3">
            <span className="font-bold uppercase tracking-wider text-vermilion">Active</span> · {tech.element ?? "Earth"} · {masteryTier(level).name}
          </div>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <StatTile label="Qi/s" value={formatRate(rates.qiPerSec)} tone="jade" />
        <StatTile label="Art" value={`×${Number(tech.qiPerSecMult.toFixed(2))}`} tone="gold" />
        <StatTile label="Court" value={signed(court)} tone="jade" />
        <StatTile label="Mastery" value={signed(mastery)} />
        <StatTile label="Root" value={signed(root)} tone={root > 0 ? "jade" : undefined} />
        <StatTile label="Path" value={signed(path)} tone={path > 0 ? "jade" : path < 0 ? "vermilion" : undefined} />
      </div>
      {best ? (
        <div className="mt-3 flex items-center gap-2">
          <p className="min-w-0 flex-1 text-[12px] leading-snug text-ink-2">
            <b className="text-ink">{best.name}</b> · <span className="font-semibold text-jade">{best.gain} Qi/s</span>
          </p>
          <Button variant="jade" size="sm" className="shrink-0" onClick={best.onCultivate}>
            Cultivate
          </Button>
        </div>
      ) : (
        <p className="mt-2.5 text-[11.5px] text-ink-3">Your best open art · mastery stays with each art</p>
      )}
    </div>
  );
};

const ArtsTab: React.FC<CharacterViewProps> = ({ game, onSelectTechnique, onJump }) => {
  const towerLevel = game.buildings.scripture_tower ?? 0;
  const [artFilter, setArtFilter] = useState<ArtFilter>("open");
  const [openArt, setOpenArt] = useState<string | null>(null);
  const arts = TECHNIQUES.map((tech) => {
    const cityName = tech.cityExclusive ? CITIES.find((c) => c.id === tech.cityExclusive)?.name ?? "City Hall" : null;
    const cityLearned = !tech.cityExclusive || (game.unlockedTechniques ?? []).includes(tech.id);
    const unlocked = cityLearned && game.realmIndex >= tech.unlockRealm && towerLevel >= tech.unlockTowerLevel;
    const kind: ArtFilter = unlocked ? "open" : !cityLearned && cityName ? "learn" : "sealed";
    return { tech, cityName, cityLearned, unlocked, kind };
  });
  const count = (k: ArtFilter) => arts.filter((a) => a.kind === k).length;
  const artTabs = [
    { id: "open" as const, label: "Open", count: count("open") },
    { id: "learn" as const, label: "To learn", count: count("learn") },
    { id: "sealed" as const, label: "Sealed", count: count("sealed") },
  ].filter((t) => t.id === "open" || t.count > 0);
  const sleek = useSleek();
  const active = TECHNIQUES.find((t) => t.id === game.activeTechniqueId) ?? null;
  // Your Qi/s with each open art in hand (its own mastery, roots and path), against the one you cultivate now. Only the
  // ratio is shown, so it is worked out again only when something that moves it changes (not every Qi tick).
  const openIds = arts.filter((a) => a.unlocked).map((a) => a.tech.id);
  const align = getAlignment(game.righteous, game.demon).type;
  const levelsKey = openIds.map((id) => getTechniqueMasteryLevel(game.techniqueMastery[id] ?? 0)).join(",");
  const rootsKey = JSON.stringify(game.cultivation.roots);
  const gain = useMemo(() => {
    const base = calculateEconomyRates(game).qiPerSec || 1;
    const out: Record<string, number> = {};
    for (const id of openIds) out[id] = id === game.activeTechniqueId ? 0 : calculateEconomyRates({ ...game, activeTechniqueId: id }).qiPerSec / base - 1;
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.activeTechniqueId, openIds.join(","), levelsKey, rootsKey, align, game.realmIndex]);
  const bestId = openIds.reduce<string | null>((b, id) => (b === null || (gain[id] ?? 0) > (gain[b] ?? 0) ? id : b), null);
  const best = bestId && bestId !== game.activeTechniqueId && (gain[bestId] ?? 0) >= 0.03 ? TECHNIQUES.find((t) => t.id === bestId) ?? null : null;
  const pct = (g: number) => `${g >= 0 ? "+" : "−"}${Math.abs(Math.round(g * 100))}%`;
  // The art you cultivate now has its own card above the list.
  const shownArts = arts
    .filter((a) => a.kind === artFilter && a.tech.id !== game.activeTechniqueId)
    // Open arts strongest first; the others stay in the order they open.
    .sort((a, b) => (artFilter === "open" ? (gain[b.tech.id] ?? 0) - (gain[a.tech.id] ?? 0) : 0));
  return (
    <div className="space-y-4">
      {/* The meridian chart lives in Cultivate › Meridians: here only what it gives, and the way there. */}
      <Panel animate padding="sm">
        <div className="flex items-center gap-3">
          <Seal glyph="脈" tone="jade" size={30} />
          <div className="min-w-0 flex-1">
            <div className="font-heading text-[15px] leading-snug text-ink">Meridians</div>
            <div className="text-[12px] font-semibold tabular-nums text-ink-2">
              {game.cultivation.acupoints.length}/{ACUPOINT_COUNT} acupoints ·{" "}
              <span className="text-jade">+{Math.round(game.cultivation.acupoints.length * CULTIVATION_TUNING.acupointQi * 100)}% Qi</span> · +
              {game.cultivation.acupoints.length * CULTIVATION_TUNING.acupointPower} Power
            </div>
          </div>
        </div>
        <Button variant="quiet" size="sm" className="-mb-1 -mr-1 ml-auto flex" onClick={() => onJump("cultivate", "meridians")}>
          Meridians ›
        </Button>
      </Panel>

      <Panel>
        <ScrollHeader title="Cultivation Arts" meta={`Archive Lv.${towerLevel}`} />
        {active && (
          <ActiveArtCard
            game={game}
            tech={active}
            align={align}
            best={best ? { name: best.name, gain: pct(gain[best.id] ?? 0), onCultivate: () => onSelectTechnique(best.id) } : null}
          />
        )}
        <FilterChips label="Arts" value={artFilter} onChange={setArtFilter} options={artTabs} className="mb-3" />
        {shownArts.length === 0 && <p className="text-[12px] text-ink-3">No other open arts yet</p>}
        <ul className="divide-y divide-[color:var(--hairline)]">
          {/* The art you cultivate now first and in full; the rest are slim rows that unfold (owner, Dec 2026: a
              page of 28 arts each with its full text was a long scroll). */}
          {shownArts.map(({ tech, cityLearned, cityName, unlocked }) => {
            const isActive = tech.id === game.activeTechniqueId;
            const el = ELEMENT_STYLE[tech.element ?? "Earth"];
            const pathLabel =
              tech.path === "right" ? "Immortal" : tech.path === "demon" ? "Heavenly Demon" : tech.path === "villain" ? "Fated Villain" : "Balanced";
            const secs = game.techniqueMastery[tech.id] ?? 0;
            const level = getTechniqueMasteryLevel(secs);
            const isMax = level >= TECHNIQUE_MAX_MASTERY;
            const floor = getTechniqueMasteryThreshold(level);
            const next = getTechniqueMasteryThreshold(level + 1);
            const masteryPct = Math.round(getTechniqueMasteryQiBonus(level) * 100);
            const qiMult = tech.qiPerSecMult * (1 + masteryPct / 100);
            const frac = isMax ? 1 : (secs - floor) / Math.max(1, next - floor);
            const matches = game.cultivation.roots.some((r) => r.element === (tech.element ?? "Earth").toLowerCase());
            const lockText =
              !cityLearned && cityName
                ? `Learn in ${cityName}`
                : game.realmIndex < tech.unlockRealm
                ? `Needs ${REALMS[tech.unlockRealm]?.name ?? `Realm ${tech.unlockRealm + 1}`} · Archive Lv.${tech.unlockTowerLevel}`
                : `Needs Archive Lv.${tech.unlockTowerLevel}`;
            // Sleek: the active art folds like the rest (its facts are in the pills); Classic shows it open.
            const open = sleek ? openArt === tech.id : isActive || openArt === tech.id;
            if (sleek)
              return (
                <li key={tech.id} className="py-2.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenArt(open ? null : tech.id)}
                    className={cx("pressable flex w-full items-center gap-3 text-left", !unlocked && "opacity-75")}
                  >
                    <ArtSeal category="techniques" id={tech.id} glyph={el.glyph} tone={unlocked ? el.tone : "muted"} size={36} />
                    <span className="min-w-0 flex-1">
                      {/* One name line (Active as a mark beside it) and one chip line: element (jade when it
                          matches your root), Qi, mastery. */}
                      <span className="flex items-baseline gap-1.5">
                        <span className="truncate text-[14px] font-semibold leading-tight text-ink">{tech.name}</span>
                        {isActive && <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-vermilion">Active</span>}
                      </span>
                      <span className="mt-1 flex items-center gap-1 overflow-hidden">
                        {unlocked ? (
                          <>
                            {tech.id === best?.id && <Tag tone="gold">Best</Tag>}
                            <Tag tone={(gain[tech.id] ?? 0) > 0.005 ? "jade" : (gain[tech.id] ?? 0) < -0.005 ? "vermilion" : "ink"}>
                              {Math.abs(gain[tech.id] ?? 0) <= 0.005 ? "Same Qi/s" : `${pct(gain[tech.id] ?? 0)} Qi/s`}
                            </Tag>
                            <Tag tone={matches ? "jade" : "ink"}>{tech.element ?? "Earth"}</Tag>
                            <Tag>{isMax ? "Perfected" : `Mastery ${level}/${TECHNIQUE_MAX_MASTERY}`}</Tag>
                          </>
                        ) : (
                          <Tag className="min-w-0 max-w-full">
                            <span className="truncate">{lockText}</span>
                          </Tag>
                        )}
                      </span>
                    </span>
                    <FoldToggle open={open} />
                  </button>
                  <SmoothCollapse open={open}>
                    {open && (
                      <div className="pl-[48px] pt-2">
                        <div className="flex flex-wrap gap-1">
                          {matches && unlocked && <Tag tone="jade">Your root</Tag>}
                          <Tag>{pathLabel}</Tag>
                          <Tag>×{Number(qiMult.toFixed(2))} Qi</Tag>
                          <Tag>×{tech.tapMult} meditate</Tag>
                          {tech.powerBonus > 0 && <Tag>+{tech.powerBonus} Power</Tag>}
                          {tech.breakBonus > 0 && <Tag>+{tech.breakBonus}% break</Tag>}
                        </div>
                        <p className="mt-1.5 text-[12px] leading-snug text-ink-3">{tech.desc}</p>
                        {unlocked && !isMax && (
                          <div className="mt-2">
                            <div className="mb-1 flex justify-between text-[11px] text-ink-3">
                              <span>
                                {masteryTier(level).name} · +{masteryPct}% Qi
                              </span>
                              <span className="tabular-nums">{formatDuration(Math.max(0, next - secs))}</span>
                            </div>
                            <ProgressBar size="sm" tone="gold" value={frac} label={`${tech.name} mastery`} />
                          </div>
                        )}
                        {!isActive && unlocked && (
                          <Button variant="ghost" size="sm" className="mt-2.5 !text-jade" onClick={() => onSelectTechnique(tech.id)}>
                            Cultivate
                          </Button>
                        )}
                        {!isActive && !unlocked && !cityLearned && cityName && (
                          <Button variant="quiet" size="sm" className="mt-2" onClick={() => onJump("expeditions", "world")}>
                            {lockText} ›
                          </Button>
                        )}
                      </div>
                    )}
                  </SmoothCollapse>
                </li>
              );
            return (
              <li key={tech.id} className="py-2.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  disabled={isActive}
                  aria-expanded={isActive ? undefined : open}
                  onClick={() => setOpenArt(open ? null : tech.id)}
                  className={cx("flex w-full items-center gap-2.5 text-left", !isActive && "pressable", !unlocked && "opacity-75")}
                >
                  <ArtSeal category="techniques" id={tech.id} glyph={el.glyph} tone={unlocked ? el.tone : "muted"} size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-heading text-[14.5px] font-bold leading-snug text-ink">{tech.name}</span>
                    <span className={cx("block truncate text-[11.5px]", matches && unlocked ? "text-jade" : "text-ink-3")}>
                      {unlocked
                        ? `${tech.id === best?.id ? "Best · " : ""}${Math.abs(gain[tech.id] ?? 0) <= 0.005 ? "Same Qi/s" : `${pct(gain[tech.id] ?? 0)} Qi/s`} · ${tech.element ?? "Earth"} · Mastery ${level}/${TECHNIQUE_MAX_MASTERY}${matches ? " · your root" : ""}`
                        : lockText}
                    </span>
                  </span>
                  {isActive ? <span className="shrink-0 text-[11px] font-bold text-vermilion">Active</span> : <FoldToggle open={open} />}
                </button>
                <SmoothCollapse open={open}>
                  {open && (
                    <div className="pl-[44px] pt-1.5">
                      <div className="text-[11.5px] text-ink-3">
                        {pathLabel} · ×{tech.tapMult} meditate · +{tech.powerBonus} power
                        {tech.breakBonus > 0 ? ` · +${tech.breakBonus}% break` : ""}
                      </div>
                      <p className="mt-1 text-[12px] leading-snug text-ink-2">{tech.desc}</p>
                      {matches && <p className="mt-0.5 text-[11.5px] font-semibold text-jade">Matches your spirit root · faster</p>}
                      {unlocked && (
                        <div className="mt-2">
                          <div className="mb-1 flex justify-between text-[11px] text-ink-3">
                            <span>
                              {masteryTier(level).name} · +{masteryPct}% Qi
                            </span>
                            <span className="tabular-nums">{isMax ? "Perfected" : `${formatDuration(Math.max(0, next - secs))} to next`}</span>
                          </div>
                          <ProgressBar size="sm" tone="gold" value={frac} label={`${tech.name} mastery`} />
                        </div>
                      )}
                      {!isActive && (
                        <div className="mt-2.5">
                          {unlocked ? (
                            <Button variant="jade" size="sm" onClick={() => onSelectTechnique(tech.id)}>
                              Cultivate
                            </Button>
                          ) : !cityLearned && cityName ? (
                            <Button variant="quiet" size="sm" onClick={() => onJump("expeditions", "world")}>
                              {lockText} ›
                            </Button>
                          ) : null}
                        </div>
                      )}
                    </div>
                  )}
                </SmoothCollapse>
              </li>
            );
          })}
        </ul>
      </Panel>
    </div>
  );
};
