import React, { useMemo, useState } from "react";
import { formatNum } from "../../utils/formatNum";
import type { DaoSkillDef, GameState } from "../../types/game";
import { REALMS } from "../../data/gameData";
import {
  DAO_KEYSTONES,
  DAO_SKILLS,
  daoRankCost,
  daoSkillReqRealm,
  daoSkillTier,
  daoTreeTotalCost,
  getInsightRefineCost,
} from "../../data/skillsAndQuests";
import { CULTIVATION_TUNING } from "../../data/cultivation/tuning";
import { Button, FilterChips, Panel, ProgressBar, ScrollHeader, Seal, Stagger, StatTile, cx } from "../ui";
import type { SealTone } from "../ui";
import { Lock } from "lucide-react";
import { useSleek } from "../../utils/uiStyle";
import { Tag } from "../world/parts";
import { EffectPills, FoldTitle } from "./sleekBits";

type BranchKey = DaoSkillDef["branch"];

export const BRANCHES: { key: BranchKey; label: string; short: string; glyph: string; desc: string }[] = [
  { key: "qi", label: "Qi & Meridian Arts", short: "Qi", glyph: "氣", desc: "Idle and meditation Qi, breakthroughs and Spirit Stones." },
  { key: "inner", label: "Inner Arts", short: "Inner", glyph: "心", desc: "Seclusion, Dao Heart, pill toxicity, the dantian and the hundred life skills." },
  { key: "martial", label: "Martial & Pill Mastery", short: "Martial", glyph: "武", desc: "Combat power, your party, herbs, pills and expeditions." },
  { key: "craft", label: "Stewardship & Craft", short: "Craft", glyph: "匠", desc: "Gathering, crafting XP, stewards, groves and companion gear." },
  { key: "guile", label: "Sovereign Guile", short: "Guile", glyph: "謀", desc: "Fame and dread, the Inner Court, domains and raids." },
];

type NodeState = "maxed" | "learned" | "available" | "locked";

interface NodeInfo {
  def: DaoSkillDef;
  rank: number;
  state: NodeState;
  cost: number;
  canBuy: boolean;
  reason: string;
  /** The same in a few words, for a pill (Sleek). */
  short: string;
}

function nodeInfo(game: GameState, def: DaoSkillDef): NodeInfo {
  const rank = game.skills[def.id] ?? 0;
  const cost = daoRankCost(def, rank + 1);
  if (rank >= def.maxRank) return { def, rank, state: "maxed", cost, canBuy: false, reason: "Mastered", short: "Mastered" };
  const reqRealm = daoSkillReqRealm(def);
  if (game.realmIndex < reqRealm) return { def, rank, state: rank > 0 ? "learned" : "locked", cost, canBuy: false, reason: `Opens at ${REALMS[reqRealm]?.name}`, short: REALMS[reqRealm]?.name ?? "Later" };
  if (def.requires && (game.skills[def.requires.skillId] ?? 0) < def.requires.rank) {
    const parent = DAO_SKILLS.find((s) => s.id === def.requires?.skillId);
    return { def, rank, state: rank > 0 ? "learned" : "locked", cost, canBuy: false, reason: `Needs ${parent?.name ?? "parent"} rank ${def.requires.rank}`, short: `Needs rank ${def.requires.rank} above` };
  }
  const canBuy = game.insightPoints >= cost;
  return { def, rank, state: rank > 0 ? "learned" : "available", cost, canBuy, reason: canBuy ? "" : `Needs ${cost} Insight`, short: canBuy ? "" : `${cost} ✦` };
}

const TONE: Record<NodeState, SealTone> = { maxed: "jade", learned: "gold", available: "vermilion", locked: "muted" };

interface DaoTreeViewProps {
  game: GameState;
  onUpgradeSkill: (skillId: string) => void;
  onRefineInsight: () => void;
}

/**
 * The Dao Tree as a normal page: branch chips, then each branch's nodes as cards in tiers
 * (root → two → two), linked by ink strokes. No inner window to pan or zoom.
 */
export const DaoTreeView: React.FC<DaoTreeViewProps> = ({ game, onUpgradeSkill, onRefineInsight }) => {
  const infos = useMemo(() => DAO_SKILLS.map((d) => nodeInfo(game, d)), [game]);
  const firstBuyable = infos.find((i) => i.canBuy);
  const [branch, setBranch] = useState<BranchKey>(firstBuyable?.def.branch ?? "qi");
  const totalRanks = Object.values(game.skills).reduce((s, r) => s + Math.max(0, r), 0);
  const maxRanks = DAO_SKILLS.reduce((s, d) => s + d.maxRank, 0);
  const spent = DAO_SKILLS.reduce((s, d) => {
    let c = 0;
    for (let r = 1; r <= Math.min(d.maxRank, game.skills[d.id] ?? 0); r += 1) c += daoRankCost(d, r);
    return s + c;
  }, 0);
  const keystonesDone = DAO_KEYSTONES.filter((k) => totalRanks >= k.reqRanks).length;
  const nextKeystone = DAO_KEYSTONES.find((k) => totalRanks < k.reqRanks);
  const prevReq = [...DAO_KEYSTONES].reverse().find((k) => totalRanks >= k.reqRanks)?.reqRanks ?? 0;
  const refineCost = getInsightRefineCost(game.boughtInsight);
  const meta = BRANCHES.find((b) => b.key === branch) ?? BRANCHES[0];
  const branchInfos = infos.filter((i) => i.def.branch === branch);
  const tiers = [0, 1, 2, 3].map((t) => branchInfos.filter((i) => daoSkillTier(i.def) === t));
  const tutorialTarget = branchInfos.find((i) => i.canBuy)?.def.id;
  const sleek = useSleek();

  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader title="Dao Tree" meta={`${spent}/${daoTreeTotalCost()} Insight invested`} />
        <div className="grid grid-cols-3 gap-2">
          <StatTile label="Insight" value={game.insightPoints} tone="jade" rootProps={{ "data-reward-target": "insight" }} />
          <StatTile label="Ranks" value={`${totalRanks}/${maxRanks}`} />
          <StatTile label="Keystones" value={`${keystonesDone}/${DAO_KEYSTONES.length}`} tone="gold" />
        </div>
        {nextKeystone && (
          <div className="mt-2.5">
            <div className="mb-1 flex items-baseline justify-between gap-2 text-[12px]">
              <span className="truncate font-semibold text-ink">Next: {nextKeystone.title.split("·")[1]?.trim() ?? nextKeystone.title}</span>
              <span className="shrink-0 tabular-nums text-ink-3">
                {totalRanks}/{nextKeystone.reqRanks} ranks
              </span>
            </div>
            <ProgressBar
              value={(totalRanks - prevReq) / Math.max(1, nextKeystone.reqRanks - prevReq)}
              tone="gold"
              size="sm"
              label="Progress to the next keystone"
            />
            {sleek ? (
              <div className="mt-1.5 flex flex-wrap gap-1">
                <EffectPills text={nextKeystone.effectSummary} />
              </div>
            ) : (
              <p className="mt-1 text-[11.5px] text-jade">{nextKeystone.effectSummary}</p>
            )}
          </div>
        )}
      </Panel>

      <FilterChips
        label="Dao Tree branches"
        value={branch}
        onChange={(b) => setBranch(b as BranchKey)}
        options={BRANCHES.map((b) => ({
          id: b.key,
          label: b.short,
          count: DAO_SKILLS.filter((d) => d.branch === b.key).reduce((s, d) => s + (game.skills[d.id] ?? 0), 0),
        }))}
      />

      <Panel animate data-tutorial="skill-tree">
        <ScrollHeader
          title={meta.label}
          right={<Seal glyph={meta.glyph} tone="ink" size={26} />}
        />
        {!sleek && <p className="mb-2 text-[12px] leading-snug text-ink-3">{meta.desc} Deeper ranks cost more Insight.</p>}
        {tiers.map((row, t) =>
          row.length === 0 ? null : (
            <React.Fragment key={t}>
              {t > 0 && <Connector from={tiers[t - 1].length} to={row.length} />}
              <div className={cx("grid gap-2", row.length > 1 ? "grid-cols-2" : "grid-cols-1")}>
                {row.map((info) => (
                  <NodeCard
                    key={info.def.id}
                    info={info}
                    wide={row.length === 1}
                    glyph={info.def.glyph ?? meta.glyph}
                    tutorial={info.def.id === tutorialTarget}
                    sleek={sleek}
                    onLearn={() => onUpgradeSkill(info.def.id)}
                  />
                ))}
              </div>
            </React.Fragment>
          )
        )}
      </Panel>

      <Panel>
        <ScrollHeader title="Dao Insight" meta={`${game.insightPoints} to spend`} />
        <details className="group rounded-lg bg-paper-4 px-3 py-1.5">
          <summary className="flex min-h-[40px] cursor-pointer list-none items-center justify-between text-[12.5px] font-semibold text-ink">
            Earning Insight
            <span aria-hidden="true" className="text-vermilion transition-transform group-open:rotate-90">›</span>
          </summary>
          <ul className="space-y-0.5 pb-1.5 text-[12px] leading-snug text-ink-2">
            <li>· Reach layers {CULTIVATION_TUNING.layerInsightLayers.join(", ")} of every realm: +1 each</li>
            <li>· Every major breakthrough: +2</li>
            <li>· Ponder the Dao (Cultivate › Path): a chance each time</li>
            <li>· Starlit Void Terrace and Starfall Observatory spots, over time</li>
            <li>· Story chapters, side quests, maiden quests and life-skill milestones</li>
          </ul>
        </details>
        <Button variant="gold" size="sm" block className="mt-2" disabled={game.stones < refineCost} onClick={onRefineInsight}>
          Refine +1 Insight · {formatNum(refineCost)} stones
        </Button>
      </Panel>

      <Panel>
        <ScrollHeader title="Keystones" meta={`${totalRanks} ranks invested`} />
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {DAO_KEYSTONES.map((ks) => {
            const unlocked = totalRanks >= ks.reqRanks;
            if (sleek)
              return (
                <li key={ks.id} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
                  <Seal glyph={unlocked ? "鑰" : "未"} tone={unlocked ? "jade" : "muted"} size={26} />
                  <FoldTitle
                    className="min-w-0 flex-1"
                    title={ks.title.split("·")[1]?.trim() ?? ks.title}
                    titleClassName={unlocked ? undefined : "text-ink-2"}
                    prose={ks.desc}
                  >
                    <span className="mt-1 flex flex-wrap gap-1">
                      <Tag tone={unlocked ? "jade" : "gold"}>{unlocked ? "Active" : `${ks.reqRanks} ranks`}</Tag>
                      <EffectPills text={ks.effectSummary} tone={unlocked ? "jade" : "ink"} />
                    </span>
                  </FoldTitle>
                </li>
              );
            return (
              <li key={ks.id} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                <Seal glyph={unlocked ? "鑰" : "未"} tone={unlocked ? "jade" : "muted"} size={26} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className={cx("text-[13px] font-semibold", unlocked ? "text-ink" : "text-ink-2")}>{ks.title}</span>
                    <span className={cx("shrink-0 text-[11.5px] font-semibold tabular-nums", unlocked ? "text-jade" : "text-gold")}>
                      {unlocked ? "Active" : `${ks.reqRanks} ranks`}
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

const NodeCard: React.FC<{ info: NodeInfo; wide: boolean; glyph: string; tutorial: boolean; sleek?: boolean; onLearn: () => void }> = ({
  info,
  wide,
  glyph,
  tutorial,
  sleek,
  onLearn,
}) => {
  const { def, rank, state, cost, canBuy, reason, short } = info;
  // Sleek: name, rank dots, the effect as one pill and the button; the prose stays in the classic card.
  if (sleek)
    return (
      <div
        data-tutorial={tutorial ? "skill-node-available" : undefined}
        className={cx(
          "relative flex min-w-0 flex-col rounded-xl p-2.5",
          wide && "mx-auto w-full max-w-[300px]",
          state === "maxed" ? "bg-jade/[0.07]" : state === "locked" ? "bg-[var(--sleek-well)] opacity-75" : "bg-[var(--sleek-well)]",
          state === "available" && "shadow-[inset_0_0_0_1.5px_rgba(168,50,42,0.35)]"
        )}
      >
        <div className="flex items-start gap-2">
          <Seal glyph={glyph} tone={TONE[state]} size={26} />
          <div className="min-w-0 flex-1">
            <p className={cx("text-[12.5px] font-semibold leading-tight", state === "locked" ? "text-ink-3" : "text-ink")}>{def.name}</p>
            <RankPips rank={rank} max={def.maxRank} />
          </div>
        </div>
        <div className="mt-1.5">
          <Tag tone={state === "locked" ? "ink" : "jade"} className="max-w-full !whitespace-normal text-left">
            {def.effectPerRank}
          </Tag>
        </div>
        <div className="mt-auto pt-2">
          {state === "maxed" ? (
            <p className="flex min-h-[36px] items-center justify-center text-[12px] font-semibold text-jade">Mastered</p>
          ) : canBuy ? (
            <Button
              variant="ghost"
              size="sm"
              block
              className="!text-vermilion"
              data-tutorial={tutorial ? "skill-learn" : undefined}
              onClick={onLearn}
              aria-label={`Learn ${def.name} rank ${rank + 1} for ${cost} Insight`}
            >
              {rank > 0 ? "Deepen" : "Learn"} · {cost} ✦
            </Button>
          ) : (
            <p className="flex min-h-[36px] items-center justify-center gap-1 text-[11.5px] font-medium text-ink-3" title={reason}>
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{short}</span>
            </p>
          )}
        </div>
      </div>
    );
  return (
    <div
      data-tutorial={tutorial ? "skill-node-available" : undefined}
      className={cx(
        "flex min-w-0 flex-col rounded-lg border p-2.5",
        wide && "mx-auto w-full max-w-[300px]",
        state === "available" ? "border-vermilion/50 bg-paper-4 shadow-[0_0_0_3px_rgba(168,50,42,0.08)]" : state === "maxed" ? "border-jade/40 bg-jade/5" : state === "learned" ? "border-gold/45 bg-paper-4" : "border-ink/15 bg-paper-2"
      )}
    >
      <div className="flex items-start gap-2">
        <Seal glyph={glyph} tone={TONE[state]} size={28} />
        <div className="min-w-0 flex-1">
          <p className={cx("text-[12.5px] font-bold leading-tight", state === "locked" ? "text-ink-3" : "text-ink")}>{def.name}</p>
          <RankPips rank={rank} max={def.maxRank} />
        </div>
      </div>
      <p className="mt-1 text-[11.5px] font-medium leading-snug text-jade">{def.effectPerRank}</p>
      {wide && <p className="mt-0.5 text-[11.5px] leading-snug text-ink-3">{def.desc}</p>}
      <div className="mt-auto pt-1.5">
        {state === "maxed" ? (
          <p className="flex min-h-[40px] items-center justify-center text-[12px] font-bold text-jade">Mastered</p>
        ) : canBuy ? (
          <Button
            variant="primary"
            size="sm"
            block
            data-tutorial={tutorial ? "skill-learn" : undefined}
            onClick={onLearn}
            aria-label={`Learn ${def.name} rank ${rank + 1} for ${cost} Insight`}
          >
            {rank > 0 ? "Deepen" : "Learn"} · {cost} ✦
          </Button>
        ) : (
          <p className="flex min-h-[40px] items-center justify-center text-center text-[11px] font-semibold leading-tight text-ink-3">{reason}</p>
        )}
      </div>
    </div>
  );
};

const RankPips: React.FC<{ rank: number; max: number }> = ({ rank, max }) => (
  <span className="mt-0.5 flex items-center gap-1" aria-label={`Rank ${rank} of ${max}`} role="img">
    {Array.from({ length: max }, (_, i) => (
      <span key={i} aria-hidden="true" className={cx("h-1.5 w-1.5 rotate-45", i < rank ? "bg-gold" : "border border-ink/30")} />
    ))}
    <span className="ml-0.5 text-[10.5px] tabular-nums text-ink-3">
      {rank}/{max}
    </span>
  </span>
);

/** Ink stroke linking one tier to the next (a fork when one node leads to two). */
const Connector: React.FC<{ from: number; to: number }> = ({ from, to }) => (
  <svg viewBox="0 0 100 18" preserveAspectRatio="none" aria-hidden="true" className="my-1 block h-[18px] w-full text-ink-3">
    {from === 2 && to === 1 ? (
      <path d="M25 0 V5 Q25 9 29 9 H71 Q75 9 75 5 V0 M50 9 V18" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    ) : from === 1 && to === 2 ? (
      <path d="M50 0 V7 M25 18 V9 Q25 7 28 7 H72 Q75 7 75 9 V18" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    ) : (
      <path d={to === 2 ? "M25 0 V18 M75 0 V18" : "M50 0 V18"} fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
    )}
  </svg>
);
