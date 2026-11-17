import React from "react";
import { Sparkles, Award, ArrowUpRight, Map as MapIcon } from "lucide-react";
import { TECHNIQUES } from "../data/gameData";
import {
  DAO_KEYSTONES,
  DAO_SKILLS,
  getInsightRefineCost,
} from "../data/skillsAndQuests";
import { REALM_UNLOCK_ROADMAP } from "../data/storyQuests";

export type CharacterSubView = "profile" | "skills" | "techniques" | "unlocks";

interface CharacterViewProps {
  subView: CharacterSubView;
  onChangeSubView: (view: CharacterSubView) => void;
  /** The full protagonist status card (portrait, realm, power, gear, wardrobe). */
  profilePanel: React.ReactNode;
  realmIndex: number;
  stones: number;
  meridianLevel: number;
  insightPoints: number;
  boughtInsight: number;
  skills: Record<string, number>;
  activeTechniqueId: string;
  scriptureTowerLevel: number;
  onSelectTechnique: (techId: string) => void;
  onTemperMeridian: () => void;
  onUpgradeSkill: (skillId: string) => void;
  onRefineInsight: () => void;
}

export const CharacterView: React.FC<CharacterViewProps> = ({
  subView,
  onChangeSubView,
  profilePanel,
  realmIndex,
  stones,
  meridianLevel,
  insightPoints,
  boughtInsight,
  skills,
  activeTechniqueId,
  scriptureTowerLevel,
  onSelectTechnique,
  onTemperMeridian,
  onUpgradeSkill,
  onRefineInsight,
}) => {
  const meridianCost = Math.round(35 * Math.pow(1.55, meridianLevel));
  const insightRefineCost = getInsightRefineCost(boughtInsight);
  const totalSkillRanks = Object.values(skills).reduce((s, r) => s + r, 0);
  const maxSkillRanks = DAO_SKILLS.reduce((s, d) => s + d.maxRank, 0);
  const nextUnlock = REALM_UNLOCK_ROADMAP.find((e) => e.realmIndex > realmIndex);

  const tabs: { id: CharacterSubView; label: string }[] = [
    { id: "profile", label: "Profile" },
    { id: "skills", label: `Skill Tree${insightPoints > 0 ? ` (${insightPoints})` : ""}` },
    { id: "techniques", label: "Techniques" },
    { id: "unlocks", label: "Unlocks" },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-1 rounded-xl border border-[#d5c7ad] bg-[#f1e9d7] p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSubView(tab.id)}
            className={`min-h-[40px] whitespace-nowrap rounded-lg px-1.5 py-1.5 text-xs font-semibold transition-colors ${
              subView === tab.id
                ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
                : "text-[#5c5243] hover:text-[#221d18]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {subView === "profile" && (
        <div className="space-y-4">
          {profilePanel}
          {nextUnlock && (
            <button
              type="button"
              onClick={() => onChangeSubView("unlocks")}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#d5c7ad] bg-[#faf5ea] px-3.5 py-2.5 text-left text-xs"
            >
              <span className="flex items-center gap-2 text-[#5c5243]">
                <MapIcon className="h-3.5 w-3.5 text-[#a46a10]" />
                Next unlock: <strong className="text-[#221d18]">{nextUnlock.title}</strong>
              </span>
              <span className="font-semibold text-[#a46a10]">View →</span>
            </button>
          )}
        </div>
      )}

      {subView === "skills" && (
        <div className="space-y-4">
          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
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
                  Ranks
                </p>
                <p className="mt-1 text-[11px] text-[#5c5243]">
                  <strong className="text-[#1b7a58]">Why upgrade:</strong> Each rank permanently boosts Qi speed, combat damage, pill potency, or crafting yields.
                </p>
              </div>

              <button
                type="button"
                disabled={stones < insightRefineCost}
                onClick={onRefineInsight}
                className="flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3.5 py-2 font-mono text-xs font-semibold tabular-nums text-[#fffaf0] transition-colors hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Refine +1 Insight ({insightRefineCost.toLocaleString()} Stones)</span>
              </button>
            </div>
          </section>

          {/* Keystone Unlocks */}
          <section className="rounded-xl border border-[#c9b99c] bg-[#f6efe0] p-4 shadow-sm">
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

            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {DAO_KEYSTONES.map((ks) => {
                const unlocked = totalSkillRanks >= ks.reqRanks;
                return (
                  <div
                    key={ks.id}
                    className={`rounded-lg border p-2.5 text-xs ${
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

          {(
            [
              {
                key: "qi",
                title: "Branch I · Primordial Qi & Meridian Arts",
                accent: "text-[#1b7a58]",
                barColor: "bg-[#1b7a58]",
              },
              {
                key: "guile",
                title: "Branch II · Fated Villain & Sovereign Guile",
                accent: "text-[#593b8b]",
                barColor: "bg-[#593b8b]",
              },
              {
                key: "martial",
                title: "Branch III · Martial Supremacy & Pill Mastery",
                accent: "text-[#a46a10]",
                barColor: "bg-[#a46a10]",
              },
              {
                key: "craft",
                title: "Branch IV · Sect Stewardship & Craftsmanship",
                accent: "text-[#851c29]",
                barColor: "bg-[#9e2433]",
              },
            ] as const
          ).map((branch) => {
            const branchSkills = DAO_SKILLS.filter((s) => s.branch === branch.key);
            return (
              <section
                key={branch.key}
                className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm"
              >
                <h4
                  className={`text-sm font-semibold ${branch.accent}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {branch.title}
                </h4>

                <div className="mt-3 space-y-2.5">
                  {branchSkills.map((sk) => {
                    const currentRank = skills[sk.id] ?? 0;
                    const maxed = currentRank >= sk.maxRank;
                    const reqDef = sk.requires
                      ? DAO_SKILLS.find((d) => d.id === sk.requires?.skillId)
                      : undefined;
                    const reqMet =
                      !sk.requires ||
                      (skills[sk.requires.skillId] ?? 0) >= sk.requires.rank;
                    const canUpgrade = !maxed && reqMet && insightPoints >= 1;
                    const pct = (currentRank / sk.maxRank) * 100;

                    return (
                      <div
                        key={sk.id}
                        className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center ${
                          currentRank > 0
                            ? "border-[#c9b99c] bg-[#f6efe0]"
                            : "border-[#dcd0b6] bg-[#f1e9d7]"
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="text-sm font-semibold text-[#221d18]">
                              {sk.name}
                            </span>
                            <span className="font-mono text-xs tabular-nums text-[#5c5243]">
                              Rank {currentRank} / {sk.maxRank}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#5c5243]">{sk.desc}</p>
                          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#dfd5be]">
                            <div
                              className={`h-full rounded-full transition-all duration-200 ${branch.barColor}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                            <span className="font-mono font-medium text-[#1b7a58]">
                              {sk.effectPerRank}
                            </span>
                            {!reqMet && sk.requires && reqDef && (
                              <span className="font-medium text-[#9e2433]">
                                Requires {reqDef.name} Rank {sk.requires.rank}
                              </span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={!canUpgrade}
                          onClick={() => onUpgradeSkill(sk.id)}
                          className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                            maxed
                              ? "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]"
                              : canUpgrade
                              ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0] hover:bg-[#8a570b]"
                              : "border-[#d5c7ad] bg-[#ede4d1] text-[#736654] opacity-65"
                          }`}
                        >
                          {maxed
                            ? "Mastered"
                            : !reqMet
                            ? "Locked"
                            : "Upgrade (1 Insight)"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      {subView === "techniques" && (
        <div className="space-y-4">
          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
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
                className="flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 font-mono text-xs font-semibold tabular-nums text-white transition-colors hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
                <span>Temper ({meridianCost} Stones)</span>
              </button>
            </div>
          </section>

          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <div className="flex items-baseline justify-between gap-2">
              <h3
                className="text-base font-semibold text-[#a46a10]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Cultivation Techniques
              </h3>
              <span className="text-xs text-[#5c5243]">
                Scripture Tower Lv.{scriptureTowerLevel}
              </span>
            </div>

            <div className="mt-3 space-y-2.5">
              {TECHNIQUES.map((tech) => {
                const isActive = tech.id === activeTechniqueId;
                const unlocked =
                  realmIndex >= tech.unlockRealm &&
                  scriptureTowerLevel >= tech.unlockTowerLevel;
                const pathTone =
                  tech.path === "right"
                    ? "text-[#1b7a58]"
                    : tech.path === "demon"
                    ? "text-[#9e2433]"
                    : tech.path === "villain"
                    ? "text-[#593b8b]"
                    : "text-[#a46a10]";

                return (
                  <div
                    key={tech.id}
                    className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 sm:flex-row sm:items-center ${
                      isActive
                        ? "border-[#a46a10] bg-[#f9efdc]"
                        : "border-[#dcd0b6] bg-[#f1e9d7]"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="text-sm font-semibold text-[#221d18]">
                          {tech.name}
                        </span>
                        <span className={`text-xs font-semibold capitalize ${pathTone}`}>
                          ·{" "}
                          {tech.path === "right"
                            ? "Immortal"
                            : tech.path === "demon"
                            ? "Heavenly Demon"
                            : tech.path === "villain"
                            ? "Fated Villain"
                            : "Balanced"}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#5c5243]">{tech.desc}</p>
                      <p className="mt-1 font-mono text-[11px] tabular-nums text-[#4a4033]">
                        {tech.qiPerSecMult}x Idle Qi · {tech.tapMult}x Meditate · +
                        {tech.powerBonus} Power
                        {tech.breakBonus > 0 ? ` · +${tech.breakBonus}% Breakthrough` : ""}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={!unlocked || isActive}
                      onClick={() => onSelectTechnique(tech.id)}
                      className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-colors ${
                        isActive
                          ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0]"
                          : unlocked
                          ? "border-[#c9b99c] bg-[#faf5ea] text-[#221d18] hover:border-[#a46a10]"
                          : "border-[#d5c7ad] bg-[#ede4d1] text-[#736654] opacity-70"
                      }`}
                    >
                      {isActive
                        ? "Active"
                        : unlocked
                        ? "Cultivate"
                        : `Requires Tower Lv.${tech.unlockTowerLevel}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {subView === "unlocks" && (
        <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
          <h3
            className="text-sm font-semibold text-[#221d18]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Realm Progression &amp; Feature Unlocks
          </h3>
          <div className="mt-2.5 space-y-1.5">
            {REALM_UNLOCK_ROADMAP.map((entry) => {
              const reached = realmIndex >= entry.realmIndex;
              return (
                <div
                  key={entry.realmIndex}
                  className={`flex flex-wrap items-baseline justify-between gap-2 rounded-lg border px-3 py-2 text-xs ${
                    reached
                      ? "border-[#9ecdb9] bg-[#e4f2eb]"
                      : "border-[#dcd0b6] bg-[#f4ede0]"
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
