import React, { useLayoutEffect, useRef } from "react";
import {
  REALMS,
  TECHNIQUES,
  TECHNIQUE_MAX_MASTERY,
  getTechniqueMasteryLevel,
  getTechniqueMasteryQiBonus,
  getTechniqueMasteryThreshold,
} from "../data/gameData";
import type {
  AlignmentInfo,
  EquipSlot,
  GameState,
  JumpTarget,
  PillKey,
  ScrollKey,
  TechniqueDef,
} from "../types/game";
import { DAO_KEYSTONES, DAO_SKILLS, getInsightRefineCost } from "../data/skillsAndQuests";
import { CITIES } from "../data/worldData";
import { SkillTreeCanvas } from "./SkillTreeCanvas";
import { Button, FadeSwitch, Panel, ProgressBar, RibbonTabs, ScrollHeader, Seal, StatTile, Stagger, cx } from "./ui";

const SUB_ORDER = ["hero", "bag", "life", "skills", "arts"];
import { HeroStats, HeroTab } from "./character/HeroTab";
import { LifeSkillsView, LifeSkillsViewProps } from "./skills/LifeSkillsView";
import { BagTab } from "./character/BagTab";
import { ACUPOINT_COUNT } from "../data/cultivation/meridians";
import { CULTIVATION_TUNING } from "../data/cultivation/tuning";
import { MASTERY_TIERS, masteryTier } from "../data/cultivation/techniques";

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

export type CharacterSubView = "hero" | "bag" | "life" | "skills" | "arts";

/** Old sub-view ids (links, tutorial, saves of UI state) → new ones. */
export function normalizeCharacterSubView(sub?: string): CharacterSubView | null {
  if (!sub) return null;
  if (sub === "profile" || sub === "hero" || sub === "fame") return "hero";
  if (sub === "bag" || sub === "inventory" || sub === "gear") return "bag";
  if (sub === "skills" || sub === "dao") return "skills";
  if (sub === "life" || sub.startsWith("life:") || sub === "lifeskills") return "life";
  if (sub === "arts" || sub === "techniques") return "arts";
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
  onEquip: (slot: EquipSlot, uid: string | null) => void;
  onEquipCompanion: (companionId: string, slot: EquipSlot, uid: string | null) => void;
  onTemperGear: (uid: string) => void;
  onSalvageGear: (uid: string) => void;
  onConsumePill: (key: PillKey) => void;
  onUseScroll: (key: ScrollKey, companionId?: string) => void;
  onJump: (tab: JumpTarget, sub?: string) => void;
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
    if (game.tutorial?.status === "active") return;
    if (window.scrollY > 120) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [subView, game.tutorial?.status]);

  const spareGear = game.inventoryGear.some(
    (g) => !game.protagonistGear[g.slot] && !Object.values(game.companionGear).some((cg) => Object.values(cg ?? {}).includes(g.uid))
  );

  return (
    <div>
      <RibbonTabs<CharacterSubView>
        label="Character sections"
        value={subView}
        onChange={onChangeSubView}
        tabTutorialPrefix="character-tab"
        tabs={[
          { id: "hero", label: "Hero", badge: spareGear || undefined },
          { id: "bag", label: "Bag" },
          { id: "life", label: "Life" },
          { id: "skills", label: "Dao Tree", badge: game.insightPoints },
          { id: "arts", label: "Arts" },
        ]}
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
          onOpenWardrobe={props.onOpenWardrobe}
          onGoForge={() => props.onJump("sect", "forge")}
        />
      )}
      {subView === "bag" && (
        <BagTab
          game={game}
          onEquip={props.onEquip}
          onEquipCompanion={props.onEquipCompanion}
          onTemper={props.onTemperGear}
          onSalvage={props.onSalvageGear}
          onConsumePill={props.onConsumePill}
          onUseScroll={props.onUseScroll}
          onJump={props.onJump}
          lifeActions={props.life.actions}
        />
      )}
      {subView === "life" && <LifeSkillsView {...props.life} />}
      {subView === "skills" && <SkillsTab {...props} />}
      {subView === "arts" && <ArtsTab {...props} />}
      </FadeSwitch>
    </div>
  );
};

const SkillsTab: React.FC<CharacterViewProps> = ({ game, onUpgradeSkill, onRefineInsight }) => {
  const totalRanks = Object.values(game.skills).reduce((s, r) => s + r, 0);
  const maxRanks = DAO_SKILLS.reduce((s, d) => s + d.maxRank, 0);
  const refineCost = getInsightRefineCost(game.boughtInsight);
  const keystones = DAO_KEYSTONES.filter((ks) => totalRanks >= ks.reqRanks).length;
  return (
    <div className="space-y-4">
      <Panel padding="sm" animate>
        <SkillTreeCanvas
          skills={game.skills}
          allSkills={DAO_SKILLS}
          insightPoints={game.insightPoints}
          onUpgradeSkill={onUpgradeSkill}
        />
      </Panel>
      <Panel>
        <ScrollHeader title="Dao Insight" />
        <div className="grid grid-cols-3 gap-1.5">
          <StatTile label="Insight" value={game.insightPoints} tone="jade" />
          <StatTile label="Ranks" value={`${totalRanks}/${maxRanks}`} />
          <StatTile label="Keystones" value={`${keystones}/${DAO_KEYSTONES.length}`} tone="gold" />
        </div>
        <p className="mt-2 text-[12px] leading-relaxed text-ink-3">
          Each rank permanently boosts Qi, combat, pill potency or crafting. Breakthroughs and the story grant Insight.
        </p>
        <Button
          variant="gold"
          size="sm"
          block
          className="mt-2"
          disabled={game.stones < refineCost}
          onClick={onRefineInsight}
        >
          Refine +1 Insight · {refineCost.toLocaleString()} stones
        </Button>
      </Panel>
      <Panel>
        <ScrollHeader title="Keystones" meta={`${totalRanks} ranks invested`} />
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {DAO_KEYSTONES.map((ks) => {
            const unlocked = totalRanks >= ks.reqRanks;
            return (
              <li key={ks.id} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                <Seal glyph={unlocked ? "鑰" : "未"} tone={unlocked ? "jade" : "muted"} size={26} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={cx("text-[13px] font-semibold", unlocked ? "text-ink" : "text-ink-2")}>{ks.title}</span>
                    <span className={cx("shrink-0 text-[11px] font-semibold tabular-nums", unlocked ? "text-jade" : "text-gold")}>
                      {unlocked ? "Unlocked" : `${ks.reqRanks} ranks`}
                    </span>
                  </div>
                  <p className="text-[12px] font-medium text-jade">{ks.effectSummary}</p>
                  <p className="text-[11.5px] leading-snug text-ink-3">{ks.desc}</p>
                </div>
              </li>
            );
          })}
        </Stagger>
      </Panel>
    </div>
  );
};

const ArtsTab: React.FC<CharacterViewProps> = ({ game, onSelectTechnique, onJump }) => {
  const towerLevel = game.buildings.scripture_tower ?? 0;
  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader title="Meridians" meta={`${game.cultivation.acupoints.length}/${ACUPOINT_COUNT} acupoints`} />
        <div className="grid grid-cols-2 gap-1.5">
          <StatTile label="Qi rate" value={`+${Math.round(game.cultivation.acupoints.length * CULTIVATION_TUNING.acupointQi * 100)}%`} tone="jade" />
          <StatTile label="Combat power" value={`+${game.cultivation.acupoints.length * CULTIVATION_TUNING.acupointPower}`} />
        </div>
        <Button variant="jade" size="sm" block className="mt-2.5" onClick={() => onJump("cultivate", "meridians")}>
          Open acupoints on the meridian chart ›
        </Button>
      </Panel>

      <Panel>
        <ScrollHeader title="Cultivation Arts" meta={`Archive Lv.${towerLevel}`} />
        <p className="mb-1 text-[11.5px] leading-snug text-ink-3">
          Mastery grows as you cultivate with an art: {MASTERY_TIERS.slice(1).map((t) => `Lv.${t.level} ${t.name} (${t.text})`).join(" · ")}.
        </p>
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {TECHNIQUES.map((tech) => {
            const isActive = tech.id === game.activeTechniqueId;
            const cityName = tech.cityExclusive
              ? CITIES.find((c) => c.id === tech.cityExclusive)?.name ?? "City Hall"
              : null;
            const cityLearned = !tech.cityExclusive || (game.unlockedTechniques ?? []).includes(tech.id);
            const unlocked = cityLearned && game.realmIndex >= tech.unlockRealm && towerLevel >= tech.unlockTowerLevel;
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
            const lockText =
              !cityLearned && cityName
                ? `Learn in ${cityName}`
                : game.realmIndex < tech.unlockRealm
                ? `Needs ${REALMS[tech.unlockRealm]?.name ?? `Realm ${tech.unlockRealm + 1}`} · Archive Lv.${tech.unlockTowerLevel}`
                : `Needs Archive Lv.${tech.unlockTowerLevel}`;
            return (
              <li key={tech.id} className={cx("py-3 first:pt-0 last:pb-0", !unlocked && "opacity-75")}>
                <div className="flex items-start gap-2.5">
                  <Seal glyph={el.glyph} tone={unlocked ? el.tone : "muted"} size={34} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-heading text-[14.5px] font-bold leading-snug text-ink">{tech.name}</span>
                      {isActive && <span className="shrink-0 text-[11px] font-bold text-vermilion">Active</span>}
                    </div>
                    <div className="text-[11.5px] text-ink-3">
                      {tech.element ?? "Earth"} · {pathLabel} · ×{Number(qiMult.toFixed(2))} idle Qi · ×{tech.tapMult} meditate · +{tech.powerBonus} power
                      {tech.breakBonus > 0 ? ` · +${tech.breakBonus}% break` : ""}
                    </div>
                    <p className="mt-1 text-[12px] leading-snug text-ink-2">{tech.desc}</p>
                    {game.cultivation.roots.some((r) => r.element === (tech.element ?? "Earth").toLowerCase()) && (
                      <p className="mt-0.5 text-[11.5px] font-semibold text-jade">Matches your spirit root: runs faster for you</p>
                    )}
                    {unlocked && (
                      <div className="mt-1.5">
                        <div className="mb-1 flex justify-between text-[11px] text-ink-3">
                          <span>
                            Mastery {level}/{TECHNIQUE_MAX_MASTERY} · {masteryTier(level).name} · +{masteryPct}% Qi
                          </span>
                          <span className="tabular-nums">
                            {isMax ? "Perfected" : `${formatDuration(Math.max(0, next - secs))} to next`}
                          </span>
                        </div>
                        <ProgressBar size="sm" tone="gold" value={frac} label={`${tech.name} mastery`} />
                      </div>
                    )}
                    <div className="mt-2">
                      {isActive ? null : unlocked ? (
                        <Button variant="ghost" size="sm" onClick={() => onSelectTechnique(tech.id)}>
                          Cultivate this art
                        </Button>
                      ) : !cityLearned && cityName ? (
                        <Button variant="quiet" size="sm" onClick={() => onJump("expeditions", "world")}>
                          {lockText} ›
                        </Button>
                      ) : (
                        <span className="text-[11.5px] font-semibold text-ink-3">{lockText}</span>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </Stagger>
      </Panel>
    </div>
  );
};
