import React, { useLayoutEffect, useRef } from "react";
import { Sparkles, Award, ArrowUpRight, Lock, Map as MapIcon, RefreshCw } from "lucide-react";
import {
  REALMS,
  TECHNIQUES,
  TECHNIQUE_MAX_MASTERY,
  getTechniqueMasteryLevel,
  getTechniqueMasteryQiBonus,
  getTechniqueMasteryThreshold,
} from "../data/gameData";
import { GameState, TechniqueDef } from "../types/game";
import {
  DAO_KEYSTONES,
  DAO_SKILLS,
  getInsightRefineCost,
} from "../data/skillsAndQuests";
import { REALM_UNLOCK_ROADMAP } from "../data/storyQuests";
import { CITIES } from "../data/worldData";
import { SkillTreeCanvas } from "./SkillTreeCanvas";
import { LoreArchiveView } from "./LoreArchiveView";

/** Placeholder element styling for technique cards (glyph + colours). */
const ELEMENT_STYLE: Record<NonNullable<TechniqueDef["element"]>, { glyph: string; color: string; soft: string }> = {
  Metal: { glyph: "金", color: "#5b6b7a", soft: "#e7ebef" },
  Wood: { glyph: "木", color: "#1b7a58", soft: "#e4f2eb" },
  Water: { glyph: "水", color: "#245a8a", soft: "#e3edf6" },
  Fire: { glyph: "火", color: "#9e2433", soft: "#fae9ec" },
  Earth: { glyph: "土", color: "#a46a10", soft: "#f9efdc" },
};

function formatDuration(totalSec: number): string {
  const s = Math.ceil(totalSec);
  if (s >= 3600) return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
  if (s >= 60) return `${Math.floor(s / 60)}m`;
  return `${s}s`;
}

export type CharacterSubView = "profile" | "skills" | "techniques" | "archive" | "unlocks";

interface CharacterViewProps {
  subView: CharacterSubView;
  onChangeSubView: (view: CharacterSubView) => void;
  /** The full protagonist status card (portrait, realm, power, gear, wardrobe). */
  profilePanel: React.ReactNode;
  game?: GameState;
  realmIndex: number;
  stones: number;
  meridianLevel: number;
  insightPoints: number;
  boughtInsight: number;
  skills: Record<string, number>;
  activeTechniqueId: string;
  unlockedTechniques?: string[];
  techniqueMastery: Record<string, number>;
  scriptureTowerLevel: number;
  samsaraCount?: number;
  daoMarks?: number;
  onOpenSamsara?: () => void;
  onOpenCompanionChat?: (companionId: string) => void;
  onOpenSectLibrary?: () => void;
  onSelectTechnique: (techId: string) => void;
  onTemperMeridian: () => void;
  onUpgradeSkill: (skillId: string) => void;
  onRefineInsight: () => void;
}

export const CharacterView: React.FC<CharacterViewProps> = ({
  subView,
  onChangeSubView,
  profilePanel,
  game,
  realmIndex,
  stones,
  meridianLevel,
  insightPoints,
  boughtInsight,
  skills,
  activeTechniqueId,
  unlockedTechniques = [],
  techniqueMastery,
  scriptureTowerLevel,
  samsaraCount = 0,
  daoMarks = 0,
  onOpenSamsara,
  onOpenCompanionChat,
  onOpenSectLibrary,
  onSelectTechnique,
  onTemperMeridian,
  onUpgradeSkill,
  onRefineInsight,
}) => {
  const prevSubViewRef = useRef(subView);
  useLayoutEffect(() => {
    if (prevSubViewRef.current === subView) return;
    prevSubViewRef.current = subView;
    if (game?.tutorial?.status === "active") return;
    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [subView, game?.tutorial?.status]);

  const meridianCost = Math.round(35 * Math.pow(1.55, meridianLevel));
  const insightRefineCost = getInsightRefineCost(boughtInsight);
  const totalSkillRanks = Object.values(skills).reduce((s, r) => s + r, 0);
  const maxSkillRanks = DAO_SKILLS.reduce((s, d) => s + d.maxRank, 0);
  const nextUnlock = REALM_UNLOCK_ROADMAP.find((e) => e.realmIndex > realmIndex);

  const tabs: { id: CharacterSubView; label: string }[] = [
    { id: "profile", label: "Profile" },
    { id: "skills", label: `Skill Tree${insightPoints > 0 ? ` (${insightPoints})` : ""}` },
    { id: "techniques", label: "Techniques" },
    { id: "archive", label: "Lore & Bestiary" },
    { id: "unlocks", label: "Unlocks" },
  ];

  const unlockedKeystones = DAO_KEYSTONES.filter((ks) => totalSkillRanks >= ks.reqRanks).length;

  return (
    <div className="space-y-5">
      <div className="dao-tablist grid grid-cols-5 gap-1.5 rounded-xl p-1.5">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubView(tab.id)}
            className={`min-h-[40px] whitespace-nowrap rounded-lg px-2 py-1.5 text-xs font-semibold transition-colors ${
              subView === tab.id
                ? "dao-tab-active text-[#9c610b]"
                : "text-[#3d3326] hover:text-[#1c1610]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subView === "profile" && (
        <div className="anim-panel-enter space-y-5">
          {profilePanel}
          {nextUnlock && (
            <button
              type="button"
              onClick={() => onChangeSubView("unlocks")}
              className="btn-amber-sheen dao-scroll-panel flex w-full items-center justify-between gap-2 rounded-xl px-4 py-3 text-left text-xs hover:border-[#a46a10]"
            >
              <span className="flex items-center gap-2 text-[#5c5243]">
                <MapIcon className="h-3.5 w-3.5 text-[#a46a10]" />
                Next unlock: <strong className="text-[#221d18]">{nextUnlock.title}</strong>
              </span>
              <span className="font-semibold text-[#a46a10]">View →</span>
            </button>
          )}
          {onOpenSamsara && (
            <button
              type="button"
              onClick={onOpenSamsara}
              className="btn-cosmic-samsara flex w-full items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-left text-xs"
            >
              <span className="flex items-center gap-2.5 text-[#e6dcf8]">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e8b954]/55 bg-[#120d1d]">
                  <RefreshCw className="anim-wheel h-3.5 w-3.5 text-[#e8b954]" />
                </span>
                <span>
                  <span className="mr-1.5 rounded border border-[#c23b4a]/80 bg-[#9e2433]/85 px-1.5 py-px text-[10px] font-bold text-[#fff5f7]">
                    輪迴
                  </span>
                  Samsara Wheel · <strong className="text-[#faf5ea]">Cycle {samsaraCount + 1}</strong>
                  {daoMarks > 0 && (
                    <span className="ml-1.5 font-mono text-[11px] font-semibold text-[#e8b954]">
                      ({daoMarks} Dao Marks)
                    </span>
                  )}
                </span>
              </span>
              <span className="font-semibold text-[#e8b954]">
                {realmIndex >= 7 ? "Reincarnate →" : "Preview →"}
              </span>
            </button>
          )}
        </div>
      )}

      {subView === "skills" && (
        <div className="anim-panel-enter space-y-5">
          <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3.5">
              <div>
                <h3
                  className="text-base font-semibold text-[#a46a10]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Dao Insight &amp; Ascension Tree
                </h3>
                <p className="mt-0.5 text-xs text-[#5c5243]">
                  Available Insight:{" "}
                  <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
                    {insightPoints}
                  </span>{" "}
                  · Mastery:{" "}
                  <span className="font-mono font-semibold tabular-nums text-[#221d18]">
                    {totalSkillRanks} / {maxSkillRanks}
                  </span>{" "}
                  Ranks · Keystones:{" "}
                  <span className="font-mono font-semibold tabular-nums text-[#a46a10]">
                    {unlockedKeystones}/{DAO_KEYSTONES.length}
                  </span>
                </p>
                <p className="mt-1 text-[11px] text-[#5c5243]">
                  <strong className="text-[#1b7a58]">Why upgrade:</strong> Each rank permanently boosts Qi speed, combat damage, pill potency, or crafting yields.
                </p>
              </div>

              <button
                type="button"
                disabled={stones < insightRefineCost}
                onClick={onRefineInsight}
                className="btn-amber-sheen flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#a46a10] bg-[#a46a10] px-4 py-2 font-mono text-xs font-semibold tabular-nums text-[#fffaf0] transition-colors hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Refine +1 Insight ({insightRefineCost.toLocaleString()} Stones)</span>
              </button>
            </div>
          </section>

          <section className="dao-scroll-panel rounded-xl p-4 sm:p-5">
            <SkillTreeCanvas
              skills={skills}
              allSkills={DAO_SKILLS}
              insightPoints={insightPoints}
              onUpgradeSkill={onUpgradeSkill}
            />
          </section>

          {/* Keystone Unlocks */}
          <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-[#a46a10]" />
                <h4
                  className="text-sm font-semibold text-[#221d18]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Keystone Mastery Unlocks
                </h4>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#5c5243]">
                {totalSkillRanks} Ranks Invested
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {DAO_KEYSTONES.map((ks) => {
                const unlocked = totalSkillRanks >= ks.reqRanks;
                return (
                  <div
                    key={ks.id}
                    className={`rounded-lg border p-3.5 text-xs ${
                      unlocked
                        ? "border-[#9ecdb9] bg-[#e4f2eb]"
                        : "border-[#dcd0b6] bg-[#faf5ea] opacity-85"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-[#221d18]">
                        {ks.title}
                      </span>
                      <span
                        className={`font-mono text-[11px] font-semibold tabular-nums ${
                          unlocked ? "text-[#145c42]" : "text-[#a46a10]"
                        }`}
                      >
                        {unlocked ? "Unlocked" : `${ks.reqRanks} Ranks`}
                      </span>
                    </div>
                    <p className="mt-0.5 font-medium text-[#1b7a58]">
                      {ks.effectSummary}
                    </p>
                    <p className="mt-1 text-[11px] text-[#5c5243]">{ks.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>

        </div>
      )}

      {subView === "techniques" && (
        <div className="anim-panel-enter space-y-5">
          <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3.5">
              <div>
                <h3
                  className="text-base font-semibold text-[#a46a10]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Meridian Tempering
                </h3>
                <p className="mt-1 text-xs text-[#5c5243]">
                  Rank{" "}
                  <span className="font-mono font-semibold text-[#221d18]">
                    {meridianLevel}
                  </span>{" "}
                  · +{meridianLevel * 12}% Qi Rate · +{meridianLevel * 45} Combat Power
                </p>
                <p className="mt-0.5 text-[11px] text-[#5c5243]">
                  <strong className="text-[#1b7a58]">Why temper:</strong> Direct Spirit Stone investment for steady Qi &amp; Martial Power at any realm.
                </p>
              </div>

              <button
                type="button"
                disabled={stones < meridianCost}
                onClick={onTemperMeridian}
                className="btn-jade-sheen flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 font-mono text-xs font-semibold tabular-nums text-white transition-colors hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
                <span>Temper ({meridianCost} Stones)</span>
              </button>
            </div>
          </section>

          <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-2">
              <h3
                className="text-base font-semibold text-[#a46a10]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Cultivation Techniques
              </h3>
              <span className="text-xs text-[#5c5243]">
                Archive Pavilion Lv.{scriptureTowerLevel}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {TECHNIQUES.map((tech) => {
                const isActive = tech.id === activeTechniqueId;
                const cityName = tech.cityExclusive
                  ? CITIES.find((c) => c.id === tech.cityExclusive)?.name ?? "City Hall"
                  : null;
                const cityLearned = !tech.cityExclusive || unlockedTechniques.includes(tech.id);
                const unlocked =
                  cityLearned &&
                  realmIndex >= tech.unlockRealm &&
                  scriptureTowerLevel >= tech.unlockTowerLevel;
                const el = ELEMENT_STYLE[tech.element ?? "Earth"];
                const pathLabel =
                  tech.path === "right"
                    ? "Immortal"
                    : tech.path === "demon"
                    ? "Heavenly Demon"
                    : tech.path === "villain"
                    ? "Fated Villain"
                    : "Balanced";
                const secs = techniqueMastery[tech.id] ?? 0;
                const level = getTechniqueMasteryLevel(secs);
                const isMax = level >= TECHNIQUE_MAX_MASTERY;
                const lvlFloor = getTechniqueMasteryThreshold(level);
                const lvlNext = getTechniqueMasteryThreshold(level + 1);
                const masteryPct = Math.round(getTechniqueMasteryQiBonus(level) * 100);
                const nextMasteryPct = Math.round(getTechniqueMasteryQiBonus(level + 1) * 100);
                const effectiveQiMult = tech.qiPerSecMult * (1 + masteryPct / 100);
                const lvlPct = isMax
                  ? 100
                  : Math.min(100, ((secs - lvlFloor) / Math.max(1, lvlNext - lvlFloor)) * 100);

                return (
                  <article
                    key={tech.id}
                    className={`flex flex-col overflow-hidden rounded-xl border ${
                      isActive
                        ? "border-[#a46a10] bg-gradient-to-b from-[#fffdf7] to-[#f9efda] shadow-md"
                        : unlocked
                        ? "dao-scroll-panel"
                        : "dao-scroll-inset opacity-85"
                    }`}
                  >
                    {/* Element band — placeholder art slot (swap for an illustration later) */}
                    <div
                      className="flex items-center gap-3 px-4 py-2.5"
                      style={{ background: unlocked ? el.soft : "#e6ddc9" }}
                    >
                      <span
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg font-bold"
                        style={{
                          background: unlocked ? el.color : "#b9ab90",
                          color: "#fffaf0",
                          fontFamily: "var(--font-display)",
                        }}
                        aria-hidden="true"
                      >
                        {unlocked ? el.glyph : <Lock className="h-4 w-4" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4
                          className={`text-sm font-semibold leading-tight ${unlocked ? "text-[#221d18]" : "text-[#736654]"}`}
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {tech.name}
                        </h4>
                        <div className="mt-0.5 flex flex-wrap gap-1 text-[10.5px] font-semibold">
                          <span
                            className="rounded px-1.5 py-px"
                            style={{ background: "#fffaf0", color: el.color }}
                          >
                            {tech.element ?? "Earth"}
                          </span>
                          <span className="rounded bg-[#fffaf0] px-1.5 py-px text-[#5c5243]">
                            {pathLabel}
                          </span>
                          {isActive && (
                            <span className="rounded bg-[#a46a10] px-1.5 py-px text-[#fffaf0]">
                              Active
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col gap-2.5 p-4">
                      <p className="text-[11.5px] leading-snug text-[#5c5243]">{tech.desc}</p>
                      <div className="grid grid-cols-2 gap-1.5 font-mono text-[10.5px] tabular-nums text-[#221d18]">
                        <span className="dao-scroll-inset rounded-md px-2 py-1.5">
                          {Number(effectiveQiMult.toFixed(2))}x Idle Qi
                        </span>
                        <span className="dao-scroll-inset rounded-md px-2 py-1.5">{tech.tapMult}x Meditate</span>
                        <span className="dao-scroll-inset rounded-md px-2 py-1.5">+{tech.powerBonus} Power</span>
                        <span className="dao-scroll-inset rounded-md px-2 py-1.5">
                          {tech.breakBonus > 0 ? `+${tech.breakBonus}% Breakthru` : "— Breakthru"}
                        </span>
                      </div>

                      <div>
                        <div className="flex items-baseline justify-between text-[11px]">
                          <span className="font-semibold text-[#221d18]">
                            Mastery Lv.{level}
                            <span className="font-normal text-[#5c5243]"> / {TECHNIQUE_MAX_MASTERY}</span>
                          </span>
                          <span className="text-[10px] text-[#5c5243]">
                            {isMax
                              ? "Perfected"
                              : unlocked
                              ? `${formatDuration(Math.max(0, lvlNext - secs))} to Lv.${level + 1}`
                              : "Not learned"}
                          </span>
                        </div>
                        <div className="dao-progress-track mt-1 h-1.5 w-full overflow-hidden rounded-full">
                          <div
                            className="h-full rounded-full transition-[width] duration-150 ease-out"
                            style={{ width: `${lvlPct}%`, background: el.color }}
                          />
                        </div>
                        <p className="mt-1 text-[10.5px] font-semibold text-[#1b7a58]">
                          Mastery bonus: +{masteryPct}% idle Qi
                          {!isMax && (
                            <span className="font-normal text-[#5c5243]">
                              {" "}· Lv.{level + 1}: +{nextMasteryPct}%
                            </span>
                          )}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={!unlocked || isActive}
                        onClick={() => onSelectTechnique(tech.id)}
                        className={`mt-auto min-h-[40px] w-full rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors ${
                          isActive
                            ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0]"
                            : unlocked
                            ? "btn-jade-sheen dao-paper-btn text-[#221d18]"
                            : "border-[#d5c7ad] bg-[#ede4d1] text-[#736654] opacity-80"
                        }`}
                      >
                        {isActive
                          ? "Cultivating now"
                          : unlocked
                          ? "Cultivate this"
                          : !cityLearned && cityName
                          ? `Learn in ${cityName}`
                          : realmIndex < tech.unlockRealm
                          ? `Requires ${REALMS[tech.unlockRealm]?.name ?? `Realm ${tech.unlockRealm + 1}`} · Tower Lv.${tech.unlockTowerLevel}`
                          : `Requires Tower Lv.${tech.unlockTowerLevel}`}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {subView === "archive" && game && (
        <div className="anim-panel-enter">
          {scriptureTowerLevel < 1 ? (
            <section className="dao-scroll-panel rounded-xl border-[#cfa85f]/55 p-5 sm:p-6">
              <div className="flex items-start gap-3.5">
                <span className="dao-scroll-inset flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#a46a10]">
                  <Lock className="h-5 w-5" />
                </span>
                <div>
                  <h3
                    className="text-base font-semibold text-[#221d18]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Archive Pavilion Must Be Built First
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c5243]">
                    The Grand Compendium (Characters, Items, Enemies, Worlds) and the Complete Illustration Gallery live inside the <strong>Archive Pavilion</strong> in your Sect. Restore it to Lv.1 to unseal all records and artwork.
                  </p>
                  {onOpenSectLibrary && (
                    <button
                      type="button"
                      onClick={onOpenSectLibrary}
                      className="btn-amber-sheen mt-3 min-h-[40px] rounded-xl border border-[#a46a10] bg-[#a46a10] px-4 py-1.5 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b]"
                    >
                      Restore Archive Pavilion in Sect ▸
                    </button>
                  )}
                </div>
              </div>
            </section>
          ) : (
            <LoreArchiveView
              game={game}
              onOpenSamsara={onOpenSamsara}
              onOpenCompanionChat={onOpenCompanionChat}
            />
          )}
        </div>
      )}

      {subView === "unlocks" && (
        <section className="anim-panel-enter dao-scroll-panel rounded-xl p-5 sm:p-6">
          <h3
            className="text-sm font-semibold text-[#221d18]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Realm Progression &amp; Feature Unlocks
          </h3>
          <div className="mt-3.5 space-y-2.5">
            {REALM_UNLOCK_ROADMAP.map((entry) => {
              const reached = realmIndex >= entry.realmIndex;
              return (
                <div
                  key={entry.realmIndex}
                  className={`flex flex-wrap items-baseline justify-between gap-2 rounded-xl border px-4 py-2.5 text-xs ${
                    reached
                      ? "border-[#9ecdb9] bg-[#e4f2eb]/85"
                      : "dao-scroll-inset"
                  }`}
                >
                  <span className="font-semibold text-[#221d18]">
                    {reached ? "✓ " : ""}
                    {entry.title}
                  </span>
                  <span className="text-[11px] text-[#4a4033]">{entry.unlocks}</span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
