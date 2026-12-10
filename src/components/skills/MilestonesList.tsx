// Milestones for one skill: unlocks (locations, recipes, spots, blessings, tools) and rewards by level,
// the level-99 Dao Seal of Mastery, and the skill's spirit pet.

import { formatNum } from "../../utils/formatNum";
import React from "react";
import { unlocksFor, type SkillUnlock } from "../../data/skills/unlocks";
import { xpForLevel } from "../../data/skills/xp";
import { isNewSince, useSeenLevel } from "../../utils/skillSeen";
import { NewTag } from "./skillUi";
import { OutfitPanel } from "./Outfits";
import { MASTERY, masteryLabel } from "../../data/skills/mastery";
import type { GameState, IdleSkillId } from "../../types/game";
import { MILESTONE_REWARDS, DAO_SEALS, SEAL_SKILL_BONUS, petForSkill } from "../../data/skills/milestones";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { SKILL_TUNING } from "../../data/skills/tuning";
import { skillLevel } from "../../game/skillsEngine";
import { ItemIcon, Panel, ProgressBar, ScrollHeader, ArtSeal, Seal, Stagger, cx } from "../ui";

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

  // The next level that opens something or pays a milestone: its own card on top.
  const nextLevel = levels.find((l) => l > lvl);
  const ahead = levels.filter((l) => l > lvl && l !== nextLevel);
  // Opened levels, newest first; one reached since you last looked stays among them, marked New.
  const opened = levels.filter((l) => l <= lvl).reverse();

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
              Lv.99: +{Math.round(SEAL_SKILL_BONUS * 100)}% speed · +{Math.round(SEAL_SKILL_BONUS * 100)}% XP · {seal.globalText} for everything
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
                {hasPet ? `${pet.desc} ${pet.effectText}.` : `Turns up rarely while ${def.verb.toLowerCase()}`}
              </p>
            </div>
          </div>
        )}
      </Panel>
      {/* Every level and what it opens, as pictures (owner, Dec 2026: “icons of the materials, not just a number”):
          the next one up top with how far it is, the rest to come below, what you have opened folded away. */}
      <Panel>
        <ScrollHeader title="Level by level" meta={`Lv.${lvl}`} />
        {nextLevel !== undefined && (
          <NextUnlock game={game} skill={skill} lvl={lvl} from={levels.filter((l) => l <= lvl).at(-1) ?? 1} to={nextLevel} lines={unlocks.get(nextLevel) ?? []} reward={MILESTONE_REWARDS.find((r) => r.level === nextLevel)} />
        )}
        {ahead.length > 0 && (
          <ul className="divide-y divide-[color:var(--hairline)]">
            {ahead.map((l) => (
              <LevelRow key={l} l={l} lvl={lvl} seen={seen} lines={unlocks.get(l) ?? []} reward={MILESTONE_REWARDS.find((r) => r.level === l)} />
            ))}
          </ul>
        )}
        {opened.length > 0 && (
          <details className="group mt-3 border-t border-[color:var(--hairline)] pt-3" open={nextLevel === undefined}>
            <summary className="flex cursor-pointer list-none items-center justify-between text-[12.5px] font-bold text-ink-2">
              <span>Opened · {opened.length}</span>
              <span className="text-ink-3 transition-transform group-open:rotate-180">⌄</span>
            </summary>
            <ul className="mt-2 divide-y divide-[color:var(--hairline)]">
              {opened.map((l) => (
                <LevelRow key={l} l={l} lvl={lvl} seen={seen} lines={unlocks.get(l) ?? []} reward={MILESTONE_REWARDS.find((r) => r.level === l)} />
              ))}
            </ul>
          </details>
        )}
      </Panel>
    </div>
  );
};

/** One thing a level opens: its picture (an item, a spot, a blessing) or its seal. */
const UnlockIcon: React.FC<{ u: SkillUnlock; size: number }> = ({ u, size }) => (
  <span className="grid shrink-0 place-items-center" style={{ width: size, height: size }}>
    {u.icon ? (
      <ItemIcon kind={u.icon.kind} itemKey={u.icon.key} artKey={u.icon.artKey} size={size} />
    ) : u.seal?.category && u.seal.id ? (
      <ArtSeal category={u.seal.category} id={u.seal.id} glyph={u.seal.glyph} tone="jade" size={size - 4} />
    ) : (
      <Seal glyph={u.seal?.glyph ?? "通"} tone="jade" size={Math.round(size * 0.8)} />
    )}
  </span>
);

/** “Jade Pool (needs Core Formation)” → the name, and what is in brackets as a small line under it. */
const splitName = (name: string): [string, string | null] => {
  const m = /^(.*?) \((.+)\)$/.exec(name);
  return m ? [m[1], m[2]] : [name, null];
};

const UnlockTile: React.FC<{ u: SkillUnlock; size: number; dim?: boolean }> = ({ u, size, dim }) => {
  const [name, note] = splitName(u.name);
  return (
    <div className={cx("min-w-0 text-center", dim && "opacity-60")} title={u.text}>
      <div className="flex justify-center">
        <UnlockIcon u={u} size={size} />
      </div>
      <div className="mt-1 line-clamp-2 text-[10.5px] font-medium leading-tight text-ink-2">{name}</div>
      {note && <div className="mt-0.5 line-clamp-2 text-[9.5px] leading-tight text-ink-3">{note}</div>}
    </div>
  );
};

const RewardLine: React.FC<{ l: number; reward?: (typeof MILESTONE_REWARDS)[number] }> = ({ l, reward }) => (
  <>
    {reward && (
      <div className="text-[11.5px] font-semibold text-gold">
        +{formatNum(reward.stones)} Stones{reward.insight ? ` · +${reward.insight} Insight` : ""}
      </div>
    )}
    {l === SKILL_TUNING.maxLevel && <div className="text-[11.5px] font-semibold text-vermilion">Dao Seal of Mastery</div>}
  </>
);

/** The next level that opens something: big pictures, and how far it still is. */
const NextUnlock: React.FC<{
  game: GameState;
  skill: IdleSkillId;
  lvl: number;
  from: number;
  to: number;
  lines: SkillUnlock[];
  reward?: (typeof MILESTONE_REWARDS)[number];
}> = ({ game, skill, lvl, from, to, lines, reward }) => {
  const xp = game.skillXp?.[skill] ?? 0;
  const span = Math.max(1, xpForLevel(to) - xpForLevel(from));
  const pct = Math.max(0, Math.min(1, (xp - xpForLevel(from)) / span));
  const left = Math.max(0, xpForLevel(to) - xp);
  return (
    <div className="level-row-next mb-3 p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="level-next-tag rounded-full px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.08em]">Next · Lv.{to}</span>
        <span className="text-[11.5px] tabular-nums text-ink-3">
          {to - lvl === 1 ? "1 level" : `${to - lvl} levels`} · {formatNum(left)} XP
        </span>
      </div>
      <ProgressBar value={pct} size="sm" className="mt-2" label={`Towards Lv.${to}`} />
      {lines.length > 0 && (
        <Stagger className="mt-3 grid grid-cols-3 gap-2">
          {lines.map((u) => (
            <UnlockTile key={u.text} u={u} size={56} />
          ))}
        </Stagger>
      )}
      <div className={cx(lines.length > 0 && "mt-2", "text-center")}>
        <RewardLine l={to} reward={reward} />
      </div>
    </div>
  );
};

const LevelRow: React.FC<{ l: number; lvl: number; seen: number; lines: SkillUnlock[]; reward?: (typeof MILESTONE_REWARDS)[number] }> = ({
  l,
  lvl,
  seen,
  lines,
  reward,
}) => {
  const reached = lvl >= l;
  const fresh = isNewSince(l, seen, lvl);
  return (
    <li className={cx("flex items-start gap-3 py-2.5 first:pt-0 last:pb-0", fresh && "level-row-new")}>
      <span
        className={cx(
          "grid h-9 w-9 shrink-0 place-items-center rounded-md text-[12px] font-bold tabular-nums",
          reached ? "bg-jade text-[#eafaf2]" : "bg-paper-4 text-ink-3"
        )}
      >
        {l}
      </span>
      <div className="min-w-0 flex-1">
        {/* Three across: at four a note like “needs Foundation Establishment” was cut to “needs Foundation…”. */}
        {lines.length > 0 && (
          <div className="grid grid-cols-3 gap-x-2 gap-y-2.5">
            {lines.map((u) => (
              <UnlockTile key={u.text} u={u} size={40} dim={!reached} />
            ))}
          </div>
        )}
        <div className={cx(lines.length > 0 && "mt-1.5")}>
          <RewardLine l={l} reward={reward} />
        </div>
        {fresh && <NewTag className="mt-0.5 inline-block" />}
      </div>
    </li>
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
                    <p className={cx("text-[11.5px] italic leading-snug text-ink-3", open && "sleek-hide")}>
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
// A fiftieth of the current level's XP: how far the next-unlock bar moves before the record draws again.
const XP_STEP = (g: GameState, skill: IdleSkillId) => {
  const l = skillLevel(g, skill);
  return Math.max(1, (xpForLevel(l + 1) - xpForLevel(l)) / 50);
};
const sameRecord = (a: { game: GameState; skill: IdleSkillId }, b: { game: GameState; skill: IdleSkillId }) =>
  a.skill === b.skill &&
  skillLevel(a.game, a.skill) === skillLevel(b.game, b.skill) &&
  // The next unlock's bar moves in small steps, not with every tick.
  Math.floor((a.game.skillXp?.[a.skill] ?? 0) / XP_STEP(a.game, a.skill)) === Math.floor((b.game.skillXp?.[b.skill] ?? 0) / XP_STEP(b.game, b.skill)) &&
  a.game.lifeSkills.pets === b.game.lifeSkills.pets &&
  a.game.lifeSkills.outfits?.[a.skill] === b.game.lifeSkills.outfits?.[b.skill];
export const MilestonesList = React.memo(MilestonesListInner, sameRecord);
export const MasteryPanel = React.memo(MasteryPanelInner, sameRecord);
