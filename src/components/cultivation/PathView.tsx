import React, { useEffect, useState } from "react";
import type { GameState, ResourceKey } from "../../types/game";
import { REALMS, TECHNIQUES, calculateEconomyRates } from "../../data/gameData";
import { RESOURCES } from "../../data/craftingData";
import { checkBreakthrough } from "../../data/breakthrough";
import { formatDuration } from "../../data/timedActions";
import { CULTIVATION_TUNING as T } from "../../data/cultivation/tuning";
import { foundationGrade } from "../../data/cultivation/bonuses";
import { layerProgress, layerLabel } from "../../data/cultivation/layers";
import { ACUPOINT_COUNT, CHANNELS, acupointId } from "../../data/cultivation/meridians";
import { ELEMENTS, PURITY_NAMES, purifyCost, describeRoots } from "../../data/cultivation/roots";
import { masteryTier } from "../../data/cultivation/techniques";
import { hasHeartDemon, tribulationFor } from "../../data/cultivation/tribulations";
import { MEDITATION_SPOTS, getMeditationSpot } from "../../data/skills/inner";
import { spotDensity, spotLock } from "../../data/cultivation/spots";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { canPurifyRoot, comprehendReady, dualCandidates, inSeclusion } from "../../game/cultivationEngine";
import { ArtSeal, Button, Panel, ProgressBar, ScrollHeader, Seal, StatTile, cx } from "../ui";
import { formatQi, formatRate } from "./format";
import { REALM_STAGES, realmStage, realmStageLabel } from "../../data/cultivation/names";
import { SAMSARA_TEASER } from "../../data/samsaraTeaser";

export interface PathViewProps {
  game: GameState;
  onOpenRootChoice: () => void;
  onPurifyRoot: (index: number) => void;
  onComprehend: () => void;
  onDualCultivate: (companionId: string) => void;
  onOpenSpots: () => void;
  onOpenSeclusion: () => void;
  onOpenMeridians: () => void;
  onOpenArts: () => void;
}

/** Cultivation overview: where you stand on the path and what comes next. */
export const PathView: React.FC<PathViewProps> = ({
  game,
  onOpenRootChoice,
  onPurifyRoot,
  onComprehend,
  onDualCultivate,
  onOpenSpots,
  onOpenSeclusion,
  onOpenMeridians,
  onOpenArts,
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

  const milestones: { glyph: string; title: string; sub: string }[] = [];
  if (!lp.peakFull)
    milestones.push({ glyph: "層", title: `Layer ${lp.layer + (lp.layer < 9 ? 1 : 0)}${lp.layer < 9 ? "" : " (peak full)"}`, sub: `in about ${formatDuration(toNextLayer)}` });
  if (check)
    milestones.push({
      glyph: "破",
      title: `Break through to ${REALMS[target].name}`,
      sub: `${tribulationFor(target, c.roots).name}${hasHeartDemon(target) && !c.heartDemonsPassed.includes(target) ? " + Heart Demon" : ""} · ${
        check.items.filter((i) => i.ok).length
      }/${check.items.length} offerings ready`,
    });
  if (nextHeart && nextHeart !== target) milestones.push({ glyph: "魔", title: `Heart Demon trial`, sub: `on the way to ${REALMS[nextHeart].name}` });
  if (c.coreGrade === 0 && game.realmIndex < 5)
    milestones.push({ glyph: "丹", title: "Condense a Golden Core", sub: `Foundation ${Math.round(cb.foundation)} → about Grade ${Math.max(1, Math.min(9, Math.round(cb.foundation / T.coreGradeDiv)))}/9` });
  if (nextChannel) milestones.push({ glyph: "脈", title: `Open the ${nextChannel.name}`, sub: nextChannel.bonusText });
  if (nextSpot) {
    const lock = spotLock(game, nextSpot);
    milestones.push({ glyph: nextSpot.glyph, title: nextSpot.name, sub: lock.ok ? "" : lock.needsAttune ? "Attune it with an offering" : `Needs ${lock.reason}` });
  }
  if (nextTech) milestones.push({ glyph: "功", title: nextTech.name, sub: `at ${REALMS[nextTech.unlockRealm]?.name}` });

  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader title="Your Path" meta={realmStageLabel(game.realmIndex)} />
        <h2 className="font-heading text-[20px] font-bold leading-tight text-ink">{realm.name}</h2>
        <StageTrack realmIndex={game.realmIndex} />
        <p className="text-[12.5px] text-ink-3">
          {lp.peakFull ? "Peak · Qi full" : layerLabel(lp.layer)} · {formatQi(game.qi)} / {formatQi(realm.maxQi)} Qi
        </p>
        <ProgressBar className="mt-1.5" value={game.qi / realm.maxQi} tone={lp.peakFull ? "gold" : "jade"} label="Realm progress" />
        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          <StatTile label="Foundation" value={grade.name} sub={`${Math.round(cb.foundation)}/100`} tone="gold" />
          <StatTile label="Golden Core" value={c.coreGrade > 0 ? `${c.coreGrade}/9` : "—"} tone="gold" />
          <StatTile label="Acupoints" value={`${c.acupoints.length}/${ACUPOINT_COUNT}`} tone="jade" />
          <StatTile label="Dao Heart" value={Math.round(cb.daoHeart)} />
          <StatTile label="Comprehension" value={Math.round(cb.comprehension)} />
          <StatTile label="Toxicity" value={Math.round(tox)} tone={tox >= 40 ? "vermilion" : "ink"} />
        </div>
        <PathGlossary />
        <div className="mt-2.5 divide-y divide-[color:var(--hairline)] text-[13px]">
          <Row label="Idle Qi" value={`+${formatRate(rates.qiPerSec)}/s`} tone="text-jade" />
          <Row label="Method" value={`${tech.name} · ${tier.name}`} onClick={onOpenArts} />
          <Row label="Spot" value={`${spot.name} · ×${density.total.toFixed(2)}`} onClick={onOpenSpots} />
          <Row
            label="Seclusion"
            value={secluded && c.seclusion ? `${formatDuration(c.seclusion.endsAt - now)} left` : game.realmIndex < T.seclusionMinRealm ? "From Qi Condensation" : "Ready"}
            onClick={onOpenSeclusion}
          />
          <Row label="Meridians" value={`${c.acupoints.length} acupoints · ${CHANNELS.filter((ch) => [0, 1, 2].every((i) => c.acupoints.includes(acupointId(ch.id, i)))).length} channels`} onClick={onOpenMeridians} />
        </div>
      </Panel>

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
              <p className="text-[11.5px] leading-snug text-ink-3">{SAMSARA_TEASER.plain}</p>
            </div>
          </div>
        </Panel>
      )}

      <Panel animate>
        <ScrollHeader title="Spirit Roots" meta={c.roots.length ? `${c.roots.length} root${c.roots.length > 1 ? "s" : ""}` : "Not awakened"} />
        {c.rootChoicePending || c.roots.length === 0 ? (
          <div className="flex items-center gap-2.5">
            <Seal glyph="根" tone="vermilion" size={30} stamp />
            <p className="min-w-0 flex-1 text-[12.5px] text-ink-2">Your spirit root has not yet awakened. Choose it, or let fate decide.</p>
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
                    <p className="text-[12px] text-ink-2">
                      {el.signature} · {el.skills.map((s) => SKILL_DEFS[s].name).join(", ")}
                    </p>
                    {cost && (
                      <p className="text-[11.5px] text-ink-3">
                        Purify: {Object.entries(cost.items).map(([k, q]) => `${q} ${RESOURCES[k as ResourceKey]?.name ?? k}`).join(" + ")} + {formatQi(cost.stones)} stones
                      </p>
                    )}
                  </div>
                  {cost && (
                    <Button variant="gold" size="sm" className="shrink-0 self-center" disabled={!canPurifyRoot(game, i)} onClick={() => onPurifyRoot(i)}>
                      Purify
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {c.roots.length > 0 && <p className="mt-1 text-[11.5px] text-ink-3">{describeRoots(c.roots)}: shapes your arts, spots and tribulations.</p>}
      </Panel>

      <Panel animate>
        <ScrollHeader title="Heart & Mind" />
        <div className="space-y-2.5">
          <div>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-[12px]">
              <span className="font-semibold text-ink-2">Pill toxicity</span>
              <span className="truncate tabular-nums text-ink-3">
                {Math.round(tox)}/100{tox > 0 ? ` · clears in ~${formatDuration(toxHours * 3600_000)}` : ""}
              </span>
            </div>
            <ProgressBar value={tox / 100} tone={tox >= 40 ? "vermilion" : "gold"} size="sm" label="Pill toxicity" />
            <p className="mt-1 text-[11.5px] leading-snug text-ink-3">
              Pills now work at {Math.round(Math.max(T.toxicityEffectFloor, 1 - tox * T.toxicityEffectPerPoint) * 100)}%. Clear it with time,
              a Purification Pill, Cleansing Lotus Broth or the Purifying Rite.
            </p>
          </div>
          <div className="flex items-center gap-2.5 border-t border-[color:var(--hairline)] pt-2.5">
            <Seal glyph="悟" tone="jade" size={30} />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold text-ink">Ponder the Dao</p>
              <p className="text-[11.5px] leading-snug text-ink-3">
                Connect the constellation for Comprehension (faster technique mastery) and a chance of Dao Insight.
              </p>
            </div>
            <Button variant="jade" size="sm" className="shrink-0" disabled={!comprehendReady(game, now) || secluded} onClick={onComprehend}>
              {comprehendReady(game, now) ? "Ponder" : formatDuration(c.comprehendReadyAt - now)}
            </Button>
          </div>
        </div>
      </Panel>

      {duals.length > 0 && (
        <Panel animate>
          <ScrollHeader title="Dual Cultivation" meta={c.dualUntil > now ? `${formatDuration(c.dualUntil - now)} left` : undefined} />
          <p className="mb-1 text-[12px] leading-snug text-ink-3">
            Circulate Qi together with your closest bond: +{Math.round(T.dualQiMult * 100)}% idle Qi for {T.dualMinutes} minutes.
          </p>
          <ul className="divide-y divide-[color:var(--hairline)]">
            {duals.map((comp) => {
              const cd = (c.dualCooldowns[comp.id] ?? 0) - now;
              return (
                <li key={comp.id} className="flex min-h-[48px] items-center gap-2 py-1">
                  <span className="min-w-0 flex-1 line-clamp-2 text-[13px] font-semibold leading-snug text-ink">
                    {comp.name} <span className="font-normal text-ink-3">· {comp.romanceStage}</span>
                  </span>
                  <Button variant="ghost" size="sm" className="shrink-0" disabled={cd > 0 || secluded} onClick={() => onDualCultivate(comp.id)}>
                    {cd > 0 ? formatDuration(cd) : "Cultivate"}
                  </Button>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}

      <Panel animate>
        <ScrollHeader title="Next milestones" />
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

/** Mortal → Spirit → Saint → Immortal, with where you stand and the next realm. */
const StageTrack: React.FC<{ realmIndex: number }> = ({ realmIndex }) => {
  const st = realmStage(realmIndex);
  const next = REALMS[realmIndex + 1];
  return (
    <div className="mt-1.5">
      <ol className="flex items-center gap-1" aria-label="The four great stages">
        {REALM_STAGES.map((s, i) => (
          <li key={s.name} className="flex min-w-0 flex-1 flex-col items-center gap-0.5">
            <span
              aria-hidden="true"
              className={cx(
                "h-1.5 w-full rounded-full",
                i < st.index ? "bg-jade" : i === st.index ? "bg-gold" : "bg-ink/15"
              )}
            />
            <span
              className={cx(
                "truncate text-[10.5px] font-semibold",
                i === st.index ? "text-gold" : i < st.index ? "text-jade" : "text-ink-3"
              )}
              aria-current={i === st.index ? "step" : undefined}
            >
              {s.name}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-0.5 text-[11.5px] leading-snug text-ink-3">
        {st.blurb}
        {next ? ` Next: ${next.name}.` : " The summit."}
      </p>
    </div>
  );
};

/** What each number on Your Path actually does, in plain words. */
const PATH_GLOSSARY: [string, string][] = [
  ["Foundation", "How solid your cultivation is. A better grade raises every breakthrough chance and the Golden Core you'll form. Grows with acupoints, perfect meditations and clean tribulations."],
  ["Golden Core", "Graded 1–9, set once when you form it. Each grade: +3% Qi, +3% Power and +1 breakthrough chance for this life."],
  ["Acupoints", "Each one opened: +4% Qi and +15 Power. Open them in Meridians."],
  ["Dao Heart", "Your steadiness. Raises breakthrough chance and makes seclusion safer."],
  ["Comprehension", "Each point makes technique mastery 1% faster. Raise it by pondering the Dao."],
  ["Toxicity", "Builds up from pills and fades by itself (8 per hour). While high, pills work less and breakthroughs get harder."],
  ["Idle Qi", "Qi you gain every second, even while away."],
  ["Method", "Your cultivation technique: sets your base speed and element bonus."],
  ["Spot", "Where you meditate. The ×number is its Qi density."],
  ["Seclusion", "Seal yourself away for hours for ×2–×3 Qi, with a small risk."],
  ["Meridians", "Acupoints and channels: permanent Qi, Power and breakthrough bonuses."],
];

const PathGlossary: React.FC = () => (
  <details className="group mt-2">
    <summary className="pressable inline-flex min-h-[36px] cursor-pointer list-none items-center gap-1 text-[12px] font-semibold text-ink-3 [&::-webkit-details-marker]:hidden">
      What do these mean?
      <span aria-hidden="true" className="transition-transform group-open:rotate-90">›</span>
    </summary>
    <dl className="anim-unroll mt-1 space-y-1.5 rounded-md bg-paper-4 px-3 py-2.5 text-[12px] leading-snug">
      {PATH_GLOSSARY.map(([term, meaning]) => (
        <div key={term}>
          <dt className="inline font-bold text-ink">{term}: </dt>
          <dd className="inline text-ink-2">{meaning}</dd>
        </div>
      ))}
    </dl>
  </details>
);

const Row: React.FC<{ label: string; value: string; tone?: string; onClick?: () => void }> = ({ label, value, tone, onClick }) => {
  const inner = (
    <>
      <span className="shrink-0 text-ink-3">{label}</span>
      <span className={cx("flex min-w-0 items-center gap-1 py-1.5 font-semibold", tone ?? "text-ink")}>
        <span className="text-right leading-snug">{value}</span>
        {onClick && <span aria-hidden="true" className="shrink-0 text-vermilion">›</span>}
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
