import { RoadAheadPanel } from "./RoadAhead";
import React, { useEffect, useState } from "react";
import { NeedChip } from "../sect/SectParts";
import type { GameState, ResourceKey } from "../../types/game";
import { REALMS, TECHNIQUES, calculateEconomyRates } from "../../data/gameData";
import { RESOURCES } from "../../data/craftingData";
import { breakthroughReadiness, checkBreakthrough } from "../../data/breakthrough";
import { formatDuration } from "../../data/timedActions";
import { CULTIVATION_TUNING as T } from "../../data/cultivation/tuning";
import { foundationGrade } from "../../data/cultivation/bonuses";
import { layerProgress, layerLabel } from "../../data/cultivation/layers";
import { ACUPOINT_COUNT, CHANNELS, acupointId } from "../../data/cultivation/meridians";
import { ELEMENTS, PURITY_NAMES, purifyCost, describeRoots } from "../../data/cultivation/roots";
import { LawsCard } from "./LawsCard";
import { masteryTier } from "../../data/cultivation/techniques";
import { hasHeartDemon, tribulationFor } from "../../data/cultivation/tribulations";
import { MEDITATION_SPOTS, getMeditationSpot } from "../../data/skills/inner";
import { spotDensity, spotLock } from "../../data/cultivation/spots";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { canPurifyRoot, comprehendReady, dualCandidates, inSeclusion } from "../../game/cultivationEngine";
import { ArtSeal, Button, FoldToggle, Panel, ProgressBar, QiBar, ScrollHeader, Seal, StatTile, cx } from "../ui";
import { formatQi, formatRate } from "./format";
import { REALM_STAGES, realmStage, realmStageLabel } from "../../data/cultivation/names";
import { SAMSARA_TEASER } from "../../data/samsaraTeaser";
import { useSleek } from "../../utils/uiStyle";
import { Tag } from "../world/parts";
import { AscentPage } from "./AscentPage";
import { featureOpen } from "../../game/storyUnlocks";

export interface PathViewProps {
  game: GameState;
  onOpenRootChoice: () => void;
  onPurifyRoot: (index: number) => void;
  onComprehend: () => void;
  onDualCultivate: (companionId: string) => void;
  /** Dual cultivation with every one who is ready at once. */
  onDualCultivateAll?: (companionIds: string[]) => void;
  onOpenSpots: () => void;
  onOpenSeclusion: () => void;
  onOpenMeridians: () => void;
  onOpenArts: () => void;
  /** Write a law of your own (data/cultivation/laws.ts). */
  onWriteLaw: (realm: number, id: string) => void;
}

/** Cultivation overview: where you stand on the path and what comes next. */
export const PathView: React.FC<PathViewProps> = ({
  game,
  onOpenRootChoice,
  onPurifyRoot,
  onComprehend,
  onDualCultivate,
  onDualCultivateAll,
  onOpenSpots,
  onOpenSeclusion,
  onOpenMeridians,
  onOpenArts,
  onWriteLaw,
}) => {
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 5000);
    return () => window.clearInterval(id);
  }, []);
  const c = game.cultivation;
  const rates = calculateEconomyRates(game);
  const cb = rates.cultivation;
  const realm = REALMS[game.realmIndex];
  const lp = layerProgress(game.realmIndex, game.qi);
  const grade = foundationGrade(cb.foundation);
  const tech = TECHNIQUES.find((t) => t.id === game.activeTechniqueId) ?? TECHNIQUES[0];
  const tier = masteryTier(rates.masteryLevel);
  const spot = getMeditationSpot(game.lifeSkills.meditationSpot);
  const density = spotDensity(game, spot);
  const secluded = inSeclusion(game);
  const now = Date.now();
  const toNextLayer = rates.qiPerSec > 0 ? ((lp.size - lp.into) / rates.qiPerSec) * 1000 : 0;
  const isMax = game.realmIndex >= REALMS.length - 1;
  const check = isMax ? null : checkBreakthrough(game);
  const readiness = breakthroughReadiness(game);
  const target = game.realmIndex + 1;
  const nextHeart = Array.from({ length: REALMS.length - target }, (_, i) => target + i).find(
    (r) => hasHeartDemon(r) && !c.heartDemonsPassed.includes(r)
  );
  const nextSpot = MEDITATION_SPOTS.find((s) => !spotLock(game, s).ok);
  const nextTech = TECHNIQUES.filter((t) => !t.cityExclusive && t.unlockRealm > game.realmIndex).sort((a, b) => a.unlockRealm - b.unlockRealm)[0];
  const nextChannel = CHANNELS.find((ch) => [0, 1, 2].some((i) => !c.acupoints.includes(acupointId(ch.id, i))));
  const duals = dualCandidates(game);
  const tox = c.toxicity;
  const toxHours = tox > 0 ? tox / (T.toxicityDecayPerHour * cb.toxicityDecayMult * (1 + rates.lifeBonuses.detox)) : 0;

  // A story-led game shows only the rows of what the tale has opened (audit, Dec 2026: acupoints, toxicity, seclusion
  // and purifying on the Path at minute 3), as the tabs do.
  const meridiansOpen = featureOpen(game, "meridians");
  const pillsOpen = featureOpen(game, "alchemy") || tox > 0;
  const purifyOpen = featureOpen(game, "gather");
  const coreShown = c.coreGrade > 0 || game.realmIndex >= 4;
  const seclusionShown = secluded || game.realmIndex >= T.seclusionMinRealm;
  const milestones: { glyph: string; title: string; sub: string }[] = [];
  if (!lp.peakFull)
    milestones.push({ glyph: "層", title: `Layer ${lp.layer + (lp.layer < 9 ? 1 : 0)}${lp.layer < 9 ? "" : " (peak full)"}`, sub: `in about ${formatDuration(toNextLayer)}` });
  if (check)
    milestones.push({
      glyph: "破",
      title: `Break through to ${REALMS[target].name}`,
      // Counted as the Abode's Breakthrough card counts (the peak layer and each offering: data/breakthrough.ts).
      sub: `${tribulationFor(target, c.roots).name}${hasHeartDemon(target) && !c.heartDemonsPassed.includes(target) ? " + Heart Demon" : ""} · ${
        readiness.readyCount
      }/${readiness.parts.length} ready`,
    });
  if (nextHeart && nextHeart !== target) milestones.push({ glyph: "魔", title: `Heart Demon trial`, sub: `on the way to ${REALMS[nextHeart].name}` });
  if (c.coreGrade === 0 && game.realmIndex < 5)
    milestones.push({ glyph: "丹", title: "Condense a Golden Core", sub: `Foundation ${Math.round(cb.foundation)} → about Grade ${Math.max(1, Math.min(9, Math.round(cb.foundation / T.coreGradeDiv)))}/9` });
  if (nextChannel && meridiansOpen) milestones.push({ glyph: "脈", title: `Open the ${nextChannel.name}`, sub: nextChannel.bonusText });
  if (nextSpot) {
    const lock = spotLock(game, nextSpot);
    milestones.push({ glyph: nextSpot.glyph, title: nextSpot.name, sub: lock.ok ? "" : lock.needsAttune ? "Needs an offering" : /^[A-Z][a-z]+ /.test(lock.reason ?? "") && /^(Claim|Reach|Conquer|Win|Open|Raise|Build|Take) /.test(lock.reason ?? "") ? (lock.reason ?? "") : `Needs ${lock.reason}` });
  }
  if (nextTech && featureOpen(game, "sect")) milestones.push({ glyph: "功", title: nextTech.name, sub: `at ${REALMS[nextTech.unlockRealm]?.name}` });

  const sleek = useSleek();
  const [ascent, setAscent] = useState(false);
  const dualList = (
    <ul className="divide-y divide-[color:var(--hairline)]">
      {duals.map((comp) => {
        const cd = (c.dualCooldowns[comp.id] ?? 0) - now;
        return (
          <li key={comp.id} className="flex min-h-[48px] items-center gap-2 py-1">
            <span className="min-w-0 flex-1 line-clamp-2 text-[13px] font-semibold leading-snug text-ink">
              {comp.name} <span className="font-normal text-ink-3">· {comp.romanceStage === "Corrupted Thrall" ? "Shadow-Sworn" : comp.romanceStage}</span>
            </span>
            <Button variant="ghost" size="sm" className="shrink-0" disabled={cd > 0 || secluded} onClick={() => onDualCultivate(comp.id)}>
              {cd > 0 ? formatDuration(cd) : "Cultivate"}
            </Button>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader title="Your Path" meta={realmStageLabel(game.realmIndex)} />
        <h2 className="font-heading text-[20px] font-bold leading-tight text-ink">{realm.name}</h2>
        <StageTrack realmIndex={game.realmIndex} sleek={sleek} onOpen={() => setAscent(true)} />
        <AscentPage open={ascent} onClose={() => setAscent(false)} game={game} />
        <p className="mt-2 text-[12.5px] text-ink-3">
          {lp.peakFull ? "Peak · Qi full" : layerLabel(lp.layer)} · {formatQi(game.qi)} / {formatQi(realm.maxQi)} Qi
        </p>
        <QiBar className="mt-2" level={game.qi / realm.maxQi} tone={lp.peakFull ? "gold" : "jade"} label="Realm progress" />
        {/* Six even tiles: a label and one value each (the foundation's score sits small beside its grade, not on a
            third line that made its row taller), narrow padding so "Comprehension" fits whole. */}
        <div className="mt-3 grid grid-cols-3 gap-2">
          <StatTile
            className="!px-1"
            label="Foundation"
            value={
              <>
                {grade.name} <span className="text-[11px] font-semibold text-ink-3">{Math.round(cb.foundation)}</span>
              </>
            }
            tone="gold"
          />
          {coreShown && <StatTile className="!px-1" label="Golden Core" value={c.coreGrade > 0 ? `${c.coreGrade}/9` : "—"} tone="gold" />}
          {meridiansOpen && <StatTile className="!px-1" label="Acupoints" value={`${c.acupoints.length}/${ACUPOINT_COUNT}`} tone="jade" />}
          <StatTile className="!px-1" label="Dao Heart" value={Math.round(cb.daoHeart)} />
          <StatTile className="!px-1" label="Comprehension" value={Math.round(cb.comprehension)} />
          {pillsOpen && <StatTile className="!px-1" label="Toxicity" value={Math.round(tox)} tone={tox >= 40 ? "vermilion" : "ink"} />}
        </div>
        <div className="mt-2.5 divide-y divide-[color:var(--hairline)] text-[13px]">
          <Row label="Idle Qi" value={`+${formatRate(rates.qiPerSec)}/s`} tone="text-jade" />
          <Row label="Method" value={`${tech.name} · ${tier.name}`} onClick={onOpenArts} />
          <Row label="Spot" value={`${spot.name} · ×${density.total.toFixed(2)}`} onClick={onOpenSpots} />
          {seclusionShown && (
            <Row label="Seclusion" value={secluded && c.seclusion ? `${formatDuration(c.seclusion.endsAt - now)} left` : "Ready"} onClick={onOpenSeclusion} />
          )}
          {meridiansOpen && (() => {
            const full = CHANNELS.filter((ch) => [0, 1, 2].every((i) => c.acupoints.includes(acupointId(ch.id, i)))).length;
            return <Row label="Meridians" value={`${c.acupoints.length} acupoints · ${full} ${full === 1 ? "channel" : "channels"}`} onClick={onOpenMeridians} />;
          })()}
        </div>
      </Panel>

      <LawsCard game={game} onWrite={onWriteLaw} />

      {game.realmIndex >= 4 && game.realmIndex < 7 && (
        // A glimpse of the sealed Wheel before rebirth opens at Soul Transformation.
        <Panel animate>
          <ScrollHeader title={SAMSARA_TEASER.title} meta="Sealed" />
          <div className="flex items-start gap-3">
            <Seal glyph="輪" tone="muted" size={34} />
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="border-l-2 border-gold/60 pl-2.5 text-[12.5px] italic leading-relaxed text-ink-2">
                {SAMSARA_TEASER.glimpses[Math.min(2, game.realmIndex - 4)]}
              </p>
              {!sleek && <p className="text-[11.5px] leading-snug text-ink-3">{SAMSARA_TEASER.plain}</p>}
            </div>
          </div>
        </Panel>
      )}

      <Panel animate>
        <ScrollHeader title="Spirit Roots" meta={c.roots.length ? `${c.roots.length} root${c.roots.length > 1 ? "s" : ""}` : "Not awakened"} />
        {c.rootChoicePending || c.roots.length === 0 ? (
          <div className="flex items-center gap-2.5">
            <Seal glyph="根" tone="vermilion" size={30} stamp />
            <p className="min-w-0 flex-1 text-[12.5px] text-ink-2">Not yet awakened · choose or roll fate</p>
            <Button variant="primary" size="sm" className="shrink-0" onClick={onOpenRootChoice}>
              Awaken
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-[color:var(--hairline)]">
            {c.roots.map((r, i) => {
              const el = ELEMENTS[r.element];
              const cost = purifyCost(r);
              return (
                <li key={r.element} className="flex items-start gap-2.5 py-2">
                  <ArtSeal category="roots" id={r.element} glyph={el.glyph} tone={el.rare ? "vermilion" : "ink"} size={36} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-bold text-ink">
                      {PURITY_NAMES[r.purity]} {el.name} root
                    </p>
                    {sleek ? (
                      <span className="mt-1 flex flex-wrap gap-1">
                        <Tag tone="jade">{el.signature}</Tag>
                        {el.skills.map((sk) => (
                          <Tag key={sk}>{SKILL_DEFS[sk].name}</Tag>
                        ))}
                      </span>
                    ) : (
                      <p className="text-[12px] text-ink-2">
                        {el.signature} · {el.skills.map((s) => SKILL_DEFS[s].name).join(", ")}
                      </p>
                    )}
                    {cost && purifyOpen && (
                      // The purifying cost as icon + amount chips: a tap opens the item and where to find it.
                      <span className={cx("flex flex-wrap items-center gap-1.5", sleek ? "mt-1.5" : "mt-1")}>
                        {Object.entries(cost.items).map(([k, q]) => (
                          <NeedChip
                            key={k}
                            kind="resource"
                            itemKey={k}
                            label={RESOURCES[k as ResourceKey]?.name ?? k}
                            have={game.resources[k as ResourceKey] ?? 0}
                            need={q}
                          />
                        ))}
                        <NeedChip stones label="Spirit stones" have={game.stones} need={cost.stones} />
                      </span>
                    )}
                  </div>
                  {cost && purifyOpen && (
                    <Button
                      variant={sleek ? "ghost" : "gold"}
                      size="sm"
                      className={cx("shrink-0 self-center", sleek && canPurifyRoot(game, i) && "!text-[#8a6418]")}
                      disabled={!canPurifyRoot(game, i)}
                      onClick={() => onPurifyRoot(i)}
                    >
                      Purify
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {c.roots.length > 0 && !sleek && <p className="mt-1 text-[11.5px] text-ink-3">{describeRoots(c.roots)} · shapes arts, spots, tribulations</p>}
      </Panel>

      <Panel animate>
        <ScrollHeader title="Heart & Mind" />
        <div className="space-y-2.5">
          {pillsOpen && (
          <div>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-[12px]">
              <span className="font-semibold text-ink-2">Pill toxicity</span>
              <span className="truncate tabular-nums text-ink-3">
                {Math.round(tox)}/100{tox > 0 ? ` · clears in ~${formatDuration(toxHours * 3600_000)}` : ""}
              </span>
            </div>
            <ProgressBar value={tox / 100} tone={tox >= 40 ? "vermilion" : "gold"} size="sm" label="Pill toxicity" />
            {/* What clears it is in the guide; here only what it costs you now. */}
            {tox > 0 && <p className="mt-1 text-[11.5px] text-ink-3">Pills at {Math.round(Math.max(T.toxicityEffectFloor, 1 - tox * T.toxicityEffectPerPoint) * 100)}%</p>}
          </div>
          )}
          <div className={cx("flex items-center gap-2.5", pillsOpen && "border-t border-[color:var(--hairline)] pt-2.5")}>
            <Seal glyph="悟" tone="jade" size={30} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-ink">Ponder the Dao</p>
              {sleek ? (
                <span className="mt-1 flex flex-wrap gap-1">
                  <Tag tone="jade">+Comprehension</Tag>
                  <Tag tone="gold">Insight chance</Tag>
                </span>
              ) : (
                <p className="text-[11.5px] leading-snug text-ink-3">
                  Comprehension (faster mastery) · chance of Dao Insight
                </p>
              )}
            </div>
            <Button variant={sleek ? "ghost" : "jade"} size="sm" className={cx("shrink-0", sleek && "!text-jade")} disabled={!comprehendReady(game, now) || secluded} onClick={onComprehend}>
              {comprehendReady(game, now) ? "Ponder" : formatDuration(c.comprehendReadyAt - now)}
            </Button>
          </div>
        </div>
      </Panel>

      {duals.length > 0 && (
        <Panel animate>
          <ScrollHeader
            title="Dual Cultivation"
            meta={c.dualUntil > now ? `${formatDuration(c.dualUntil - now)} left` : sleek ? `+${Math.round(T.dualQiMult * 100)}% Qi · ${T.dualMinutes} min` : undefined}
          />
          <p className={cx("mb-1 text-[12px] leading-snug text-ink-3", sleek && "hidden")}>
            +{Math.round(T.dualQiMult * 100)}% idle Qi for {T.dualMinutes} min
          </p>
          {(() => {
            const ready = duals.filter((comp) => (c.dualCooldowns[comp.id] ?? 0) <= now).map((comp) => comp.id);
            return onDualCultivateAll && ready.length > 1 ? (
              <Button variant="jade" size="sm" className="mt-2 w-full" disabled={secluded} onClick={() => onDualCultivateAll(ready)}>
                Cultivate with all {ready.length}
              </Button>
            ) : null;
          })()}
          {/* Each gives the same, so past a few the one button does it and the names fold away. */}
          {duals.length > 3 ? (
            <details className="group mt-1">
              <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center gap-2 text-[13px] font-semibold text-ink-3 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1">One by one ({duals.length})</span>
                <FoldToggle size="sm" />
              </summary>
              {dualList}
            </details>
          ) : (
            dualList
          )}
        </Panel>
      )}

      <RoadAheadPanel game={game} />

      <Panel animate>
        <ScrollHeader title="Milestones" />
        <ul className="divide-y divide-[color:var(--hairline)]">
          {milestones.slice(0, 6).map((m) => (
            <li key={m.title} className="flex min-h-[44px] items-center gap-2.5 py-1.5">
              <Seal glyph={m.glyph} tone="ink" size={24} />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{m.title}</p>
                {m.sub && <p className="text-[11.5px] leading-snug text-ink-3">{m.sub}</p>}
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
};

/** Mortal → Spirit → Saint → Immortal → Beyond, with where you stand and the next realm. */
const StageTrack: React.FC<{ realmIndex: number; sleek?: boolean; onOpen: () => void }> = ({ realmIndex, sleek, onOpen }) => {
  const st = realmStage(realmIndex);
  const next = REALMS[realmIndex + 1];
  return (
    // The whole track opens the Ascent (every realm, stage and layer at a glance).
    <button type="button" onClick={onOpen} className="pressable mt-1.5 block w-full text-left" aria-label="The Ascent: every realm">
      <ol className="flex items-center gap-1" aria-label="The five great stages">
        {REALM_STAGES.map((s, i) => (
          <li key={s.name} className="flex min-w-0 flex-1 flex-col items-center gap-0.5">
            <span
              aria-hidden="true"
              className={cx(
                "h-1.5 w-full rounded-full",
                i < st.index ? "bar-jade" : i === st.index ? "bar-gold" : "bg-ink/15"
              )}
            />
            <span
              className={cx(
                "truncate text-[11px] font-semibold",
                i === st.index ? "text-gold" : i < st.index ? "text-jade" : "text-ink-3"
              )}
              aria-current={i === st.index ? "step" : undefined}
            >
              {s.name}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-1.5 flex items-baseline justify-between gap-2 text-[11.5px] leading-snug text-ink-3">
        <span>
          {sleek ? (next ? `Next: ${next.name}` : "The summit") : st.blurb}
          {sleek ? null : next ? ` Next: ${next.name}.` : " The summit."}
        </span>
        <span className="shrink-0 font-semibold text-gold">Ascent ›</span>
      </p>
    </button>
  );
};

const Row: React.FC<{ label: string; value: string; tone?: string; onClick?: () => void }> = ({ label, value, tone, onClick }) => {
  const inner = (
    <>
      <span className="shrink-0 text-ink-3">{label}</span>
      <span className={cx("flex min-w-0 items-center gap-1 py-1.5 font-semibold", tone ?? "text-ink")}>
        <span className="text-right leading-snug">{value}</span>
        {onClick && <span aria-hidden="true" className="shrink-0 cta-link text-vermilion">›</span>}
      </span>
    </>
  );
  return onClick ? (
    <button type="button" onClick={onClick} className="pressable flex min-h-[44px] w-full items-center justify-between gap-3 text-left">
      {inner}
    </button>
  ) : (
    <div className="flex min-h-[40px] items-center justify-between gap-3">{inner}</div>
  );
};
