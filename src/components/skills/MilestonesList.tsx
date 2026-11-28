// Milestones for one skill: unlocks (locations, recipes, spots, blessings, tools) and rewards by level,
// the level-99 Dao Seal of Mastery, and the skill's spirit pet.

import { ZONES } from "../../data/martial/zones";
import { formatNum } from "../../utils/formatNum";
import { LINE_FORGING_LEVEL } from "../../data/martial/gearLines";
import React from "react";
import { MASTERY, masteryLabel } from "../../data/skills/mastery";
import type { GameState, IdleSkillId } from "../../types/game";
import { FORGE_RECIPES, SCROLL_RECIPES } from "../../data/craftingData";
import { CROPS, PILLS, REALMS } from "../../data/gameData";
import { CROP_ORDER } from "../../data/skills/farming";
import { MILESTONE_REWARDS, DAO_SEALS, SEAL_SKILL_BONUS, petForSkill } from "../../data/skills/milestones";
import { nodesForSkill } from "../../data/skills/nodes";
import { BLESSINGS, MEDITATION_SPOTS } from "../../data/skills/inner";
import { DISHES, TEMPERING_SESSIONS } from "../../data/skills/recipes";
import { SKILL_DEFS, isGatheringSkill } from "../../data/skills/skillDefs";
import { SKILL_TUNING } from "../../data/skills/tuning";
import { TOOLS } from "../../data/skills/tools";
import { skillLevel } from "../../game/skillsEngine";
import { ItemIcon, Panel, ScrollHeader, ArtSeal, Seal, Stagger, cx } from "../ui";

function unlocksFor(skill: IdleSkillId): Map<number, string[]> {
  const m = new Map<number, string[]>();
  const add = (lvl: number, text: string) => m.set(lvl, [...(m.get(lvl) ?? []), text]);
  if (isGatheringSkill(skill)) {
    nodesForSkill(skill).forEach((n) =>
      add(n.reqLevel, `Location: ${n.name}${n.reqRealm ? ` (needs ${REALMS[n.reqRealm]?.name})` : ""}`)
    );
    TOOLS.filter((t) => t.skill === skill).forEach((t) => add(t.reqSkill, `Wield: ${t.name}`));
  }
  if (skill === "farming") CROP_ORDER.forEach((k) => add(CROPS[k].reqLevel, `Seed: ${CROPS[k].name}`));
  if (skill === "alchemy") PILLS.forEach((p) => add(p.reqSkillLevel, `Pill: ${p.name}`));
  if (skill === "forging") {
    FORGE_RECIPES.filter((r) => r.line === undefined && !r.dropOnly).forEach((r) => add(r.reqSkillLevel, `Gear: ${r.name}`));
    ZONES.forEach((z, zi) => add(LINE_FORGING_LEVEL[zi], `Gear line: ${z.gear?.setName ?? z.name} (13 pieces)`));
    TOOLS.forEach((t) => add(t.reqForging, `Tool: ${t.name}`));
  }
  if (skill === "scribing") SCROLL_RECIPES.forEach((s) => add(s.reqSkillLevel, `Talisman: ${s.name}`));
  if (skill === "cooking") DISHES.forEach((d) => add(d.reqLevel, `Dish: ${d.name}`));
  if (skill === "tempering") {
    TEMPERING_SESSIONS.forEach((d) => add(d.reqLevel, `Session: ${d.name}`));
    SKILL_TUNING.temperingMeridianLevels.forEach((l) => add(l, "+1 Meridian Rank"));
  }
  if (skill === "meditation") MEDITATION_SPOTS.forEach((s) => add(s.reqLevel, `Spot: ${s.name}${s.reqRealm ? ` (needs ${REALMS[s.reqRealm]?.name})` : ""}`));
  if (skill === "rites") {
    BLESSINGS.forEach((b) => add(b.reqLevel, `Blessing: ${b.name}`));
    SKILL_TUNING.blessingSlotLevels.forEach((l) => add(l, "+1 Blessing slot"));
  }
  return m;
}

export const MilestonesList: React.FC<{ game: GameState; skill: IdleSkillId }> = ({ game, skill }) => {
  const lvl = skillLevel(game, skill);
  const unlocks = unlocksFor(skill);
  const levels = Array.from(new Set([...unlocks.keys(), ...MILESTONE_REWARDS.map((r) => r.level)]))
    .filter((l) => l > 1 || (unlocks.get(l)?.length ?? 0) > 0)
    .sort((a, b) => a - b);
  const seal = DAO_SEALS[skill];
  const pet = petForSkill(skill);
  const hasPet = pet ? game.lifeSkills.pets.includes(pet.id) : false;
  const def = SKILL_DEFS[skill];

  const mastery = MASTERY[skill] ?? [];

  return (
    <div className="space-y-4">
      {/* What each level opens comes first (playtest: the Life tab is where you look this up). */}
      <Panel>
        <ScrollHeader title="Level by level" meta={`Lv.${lvl}`} />
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {levels.map((l) => {
            const reward = MILESTONE_REWARDS.find((r) => r.level === l);
            const reached = lvl >= l;
            const lines = unlocks.get(l) ?? [];
            return (
              <li key={l} className={cx("flex items-start gap-3 py-2 first:pt-0 last:pb-0", !reached && "opacity-75")}>
                <span
                  className={cx(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-md text-[12px] font-bold tabular-nums",
                    reached ? "bg-jade text-[#eafaf2]" : "bg-paper-4 text-ink-3"
                  )}
                >
                  {l}
                </span>
                <div className="min-w-0 flex-1 text-[12.5px] leading-snug">
                  {lines.map((t) => (
                    <div key={t} className={reached ? "text-ink" : "text-ink-2"}>
                      {t}
                    </div>
                  ))}
                  {reward && (
                    <div className="font-semibold text-gold">
                      +{formatNum(reward.stones)} Stones{reward.insight ? ` · +${reward.insight} Insight` : ""}
                    </div>
                  )}
                  {l === SKILL_TUNING.maxLevel && <div className="font-semibold text-vermilion">Dao Seal of Mastery</div>}
                </div>
              </li>
            );
          })}
        </Stagger>
      </Panel>
      {mastery.length > 0 && (
        <Panel>
          <ScrollHeader title="Mastery" meta={`${mastery.filter((m) => lvl >= m.level).length}/${mastery.length}`} />
          <p className="-mt-1 mb-2 text-[11.5px] leading-snug text-ink-3">Permanent perks of this art, opened as your level grows.</p>
          <ul className="space-y-2.5">
            {mastery.map((m) => {
              const open = lvl >= m.level;
              return (
                <li key={m.level} className={cx("flex items-start gap-2.5", !open && "opacity-70")}>
                  <Seal glyph={open ? "通" : String(m.level)} tone={open ? "jade" : "muted"} size={28} stamp={open} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[13px] font-bold text-ink">{m.name}</span>
                      <span className={cx("shrink-0 text-[11.5px] font-bold tabular-nums", open ? "text-jade" : "text-ink-3")}>
                        {masteryLabel(skill, m)}
                      </span>
                    </div>
                    <p className="text-[11.5px] italic leading-snug text-ink-3">
                      {open ? m.flavour : `Opens at Lv.${m.level}`}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}
      <Panel animate>
        <ScrollHeader title="Dao Seal & spirit pet" />
        <div className="flex items-start gap-3">
          <ArtSeal category="skills" id={def.id} glyph={def.glyph} tone={lvl >= SKILL_TUNING.maxLevel ? "gold" : "muted"} size={44} stamp={lvl >= SKILL_TUNING.maxLevel} />
          <div className="min-w-0 flex-1">
            <div className="text-[13.5px] font-bold text-ink">Dao Seal of {def.name}</div>
            <p className="text-[12px] leading-snug text-ink-2">
              At Lv.99: {def.name} +{Math.round(SEAL_SKILL_BONUS * 100)}% faster and +{Math.round(SEAL_SKILL_BONUS * 100)}% XP, plus {seal.globalText} for everything.
            </p>
          </div>
        </div>
        {pet && (
          <div className="mt-3 flex items-start gap-3 border-t border-[color:var(--hairline)] pt-3">
            {hasPet ? (
              <ItemIcon kind="pet" itemKey={pet.id} size={44} edgeColor="#b0832b" />
            ) : (
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-dashed border-ink-2/40 font-seal text-[20px] text-ink-3">?</span>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-[13.5px] font-bold text-ink">{hasPet ? pet.name : "Unknown spirit pet"}</div>
              <p className="text-[12px] leading-snug text-ink-2">
                {hasPet ? `${pet.desc} ${pet.effectText}.` : `A rare companion may appear while ${def.verb.toLowerCase()}. Keep at it.`}
              </p>
            </div>
          </div>
        )}
      </Panel>
    </div>
  );
};
