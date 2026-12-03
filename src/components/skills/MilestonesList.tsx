// Milestones for one skill: unlocks (locations, recipes, spots, blessings, tools) and rewards by level,
// the level-99 Dao Seal of Mastery, and the skill's spirit pet.

import { formatNum } from "../../utils/formatNum";
import React from "react";
import { unlocksFor } from "../../data/skills/unlocks";
import { isNewSince, useSeenLevel } from "../../utils/skillSeen";
import { NewTag } from "./skillUi";
import { OutfitPanel } from "./Outfits";
import { MASTERY, masteryLabel } from "../../data/skills/mastery";
import type { GameState, IdleSkillId } from "../../types/game";
import { MILESTONE_REWARDS, DAO_SEALS, SEAL_SKILL_BONUS, petForSkill } from "../../data/skills/milestones";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { SKILL_TUNING } from "../../data/skills/tuning";
import { skillLevel } from "../../game/skillsEngine";
import { ItemIcon, Panel, ScrollHeader, ArtSeal, Seal, Stagger, cx } from "../ui";

const MilestonesListInner: React.FC<{ game: GameState; skill: IdleSkillId }> = ({ game, skill }) => {
  const lvl = skillLevel(game, skill);
  const seen = useSeenLevel(skill, lvl);
  const unlocks = unlocksFor(skill);
  const levels = Array.from(new Set([...unlocks.keys(), ...MILESTONE_REWARDS.map((r) => r.level)]))
    .filter((l) => l > 1 || (unlocks.get(l)?.length ?? 0) > 0)
    .sort((a, b) => a - b);
  const seal = DAO_SEALS[skill];
  const pet = petForSkill(skill);
  const hasPet = pet ? game.lifeSkills.pets.includes(pet.id) : false;
  const def = SKILL_DEFS[skill];

  // The next level that opens something or pays a milestone: marked in the list.
  const nextLevel = levels.find((l) => l > lvl);

  return (
    <div className="space-y-4">
      {/* What you work towards comes first (owner, Dec 2026: mastery, the garb and the seal were at the bottom). */}
      <MasteryPanel game={game} skill={skill} />
      <OutfitPanel game={game} skill={skill} />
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
      {/* Every level and what it opens, the next one marked (below the goals, owner Dec 2026). */}
      <Panel>
        <ScrollHeader title="Level by level" meta={`Lv.${lvl}`} />
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {levels.map((l) => {
            const reward = MILESTONE_REWARDS.find((r) => r.level === l);
            const reached = lvl >= l;
            const lines = unlocks.get(l) ?? [];
            return (
              <li key={l} className={cx("flex items-start gap-3 py-2 first:pt-0 last:pb-0", !reached && "opacity-75", isNewSince(l, seen, lvl) && "level-row-new", l === nextLevel && "level-row-next -mx-2 my-1 !py-2 px-2")}>
                <span
                  className={cx(
                    "grid h-9 w-9 shrink-0 place-items-center rounded-md text-[12px] font-bold tabular-nums",
                    reached ? "bg-jade text-[#eafaf2]" : l === nextLevel ? "level-badge-next" : "bg-paper-4 text-ink-3"
                  )}
                >
                  {l}
                </span>
                <div className="min-w-0 flex-1 text-[12.5px] leading-snug">
                  {lines.map((u) => (
                    <div key={u.text} className={reached ? "text-ink" : "text-ink-2"}>
                      {u.text}
                    </div>
                  ))}
                  {reward && (
                    <div className="font-semibold text-gold">
                      +{formatNum(reward.stones)} Stones{reward.insight ? ` · +${reward.insight} Insight` : ""}
                    </div>
                  )}
                  {l === SKILL_TUNING.maxLevel && <div className="font-semibold text-vermilion">Dao Seal of Mastery</div>}
                  {isNewSince(l, seen, lvl) && <NewTag className="mt-0.5 inline-block" />}
                  {l === nextLevel && <span className="level-next-tag mt-0.5 inline-block rounded-full px-1.5 py-px text-[10px] font-bold uppercase tracking-[0.08em]">Next</span>}
                </div>
              </li>
            );
          })}
        </Stagger>
      </Panel>
    </div>
  );
};

/** A craft's four mastery perks and which are open (on its record, and in its hall's garb sheet). */
const MasteryPanelInner: React.FC<{ game: GameState; skill: IdleSkillId }> = ({ game, skill }) => {
  const lvl = skillLevel(game, skill);
  const mastery = MASTERY[skill] ?? [];
  if (mastery.length === 0) return null;
  return (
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
  );
};

// The record re-rendered every second with the game's tick, long lists included, though nothing in it had changed
// (a phone profile, Dec 2026: scrolling stuttered). It now renders again only when what it shows changes.
const sameRecord = (a: { game: GameState; skill: IdleSkillId }, b: { game: GameState; skill: IdleSkillId }) =>
  a.skill === b.skill &&
  skillLevel(a.game, a.skill) === skillLevel(b.game, b.skill) &&
  a.game.lifeSkills.pets === b.game.lifeSkills.pets &&
  a.game.lifeSkills.outfits?.[a.skill] === b.game.lifeSkills.outfits?.[b.skill];
export const MilestonesList = React.memo(MilestonesListInner, sameRecord);
export const MasteryPanel = React.memo(MasteryPanelInner, sameRecord);
