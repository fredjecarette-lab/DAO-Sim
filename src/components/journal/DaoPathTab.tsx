import React from "react";
import { useGameNav } from "../shell/navContext";
import { BUILDINGS, CROPS } from "../../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import {
  MAIN_STORY_CHAPTERS,
  evaluateStoryObjective,
  getCompanionBondQuest,
  storyObjectiveProgress,
} from "../../data/storyQuests";
import type {
  CropKey,
  GameState,
  MainStoryBeatDef,
  ResourceKey,
  ScrollKey,
  StoryDispatchEvent,
  StoryObjectiveType,
} from "../../types/game";
import { DaoImg } from "../DaoImg";
import { CourtReactions, EpiloguePanel, FateLedgerPanel } from "./FateLedger";
import { CHAPTER_ECHOES } from "../../data/companions";
import { chapterRecall } from "../../data/mainStory";
import { Button, EmptyState, Panel, ProgressBar, ScrollCard, ScrollHeader, Seal } from "../ui";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/** Short names for a beat's extra conditions (`also`), shown under the objective bar. */
const OBJECTIVE_NAMES: Record<StoryObjectiveType, string> = {
  realm: "Realm",
  power: "Power",
  building: "Hall level",
  recruited: "Companions",
  forged: "Artifacts",
  scribed: "Scrolls",
  brewed: "Pills brewed",
  harvested: "Herbs harvested",
  meditates: "Meditations",
  chats: "Conversations",
  conquered: "Domains",
  groves: "Groves cleared",
  gather_level: "Gathering level",
  affection: "Best affection",
  layer: "Layers climbed",
  acupoints: "Acupoints",
  life_total: "Life skill total",
  heart_demons: "Heart Demons",
  bond: "Affection",
  flag: "Story mark",
};

function extraConditions(beat: MainStoryBeatDef, game: GameState, playerPower: number) {
  return (beat.also ?? []).map((c) => {
    const current = storyObjectiveProgress(c.objectiveType, c.targetId, game, playerPower);
    const name =
      c.objectiveType === "building"
        ? BUILDINGS.find((b) => b.id === c.targetId)?.name ?? OBJECTIVE_NAMES.building
        : c.objectiveType === "bond"
          ? `${game.companions.find((x) => x.id === c.targetId)?.name ?? ""} affection`.trim()
          : OBJECTIVE_NAMES[c.objectiveType];
    return { name, current: Math.min(current, c.target), target: c.target, met: current >= c.target };
  });
}

interface DaoPathTabProps {
  game: GameState;
  playerPower: number;
  onClaimStoryBeat: (choiceIndex?: number) => void;
  onOpenDispatch: (d: StoryDispatchEvent) => void;
  onTriggerManualDispatch: () => void;
  onAdvanceCompanionBondQuest: (companionId: string) => void;
  onOpenCompanionChat: (companionId: string) => void;
  onDismissReactions?: () => void;
  onOpenCompanionPage?: (companionId: string) => void;
  onOpenSamsara?: () => void;
}

function bondQuestRows(game: GameState, playerPower: number) {
  return game.companions
    .filter((comp) => comp.recruited && !comp.staysInDomain)
    .map((comp) => {
      const quest = getCompanionBondQuest(comp, game);
      const stage = game.companionQuests?.[comp.id] ?? 0;
      const step = stage < quest.steps.length ? quest.steps[stage] : null;
      if (!step) return { quest, comp, stage, step: null, canComplete: false, reqs: "" };
      let met = comp.affection >= step.reqAffection;
      if (step.reqTrust && comp.trust < step.reqTrust) met = false;
      if (step.reqStones && game.stones < step.reqStones) met = false;
      if (step.reqPower && playerPower < step.reqPower) met = false;
      if (step.reqPills && (game.pills.qiPill ?? 0) < step.reqPills) met = false;
      if (step.reqIncense && (game.pills.lotusIncense ?? 0) < step.reqIncense) met = false;
      if (
        step.reqForgedCount &&
        Math.max(game.counters?.forged ?? 0, game.inventoryGear.length) < step.reqForgedCount
      )
        met = false;
      (Object.entries(step.reqHerbs ?? {}) as [CropKey, number][]).forEach(([k, n]) => {
        if ((game.herbs[k] ?? 0) < n) met = false;
      });
      (Object.entries(step.reqResources ?? {}) as [ResourceKey, number][]).forEach(([k, n]) => {
        if ((game.resources?.[k] ?? 0) < n) met = false;
      });
      (Object.entries(step.reqScrolls ?? {}) as [ScrollKey, number][]).forEach(([k, n]) => {
        if ((game.scrolls?.[k] ?? 0) < n) met = false;
      });
      const reqs = [
        `${comp.gender === "male" ? "Brotherhood" : "Affection"} ${comp.affection}/${step.reqAffection}`,
        step.reqTrust ? `Trust ${comp.trust}/${step.reqTrust}` : "",
        step.reqStones ? `${step.reqStones.toLocaleString()} Stones` : "",
        step.reqPower ? `${step.reqPower.toLocaleString()} Power` : "",
        step.reqPills ? `${step.reqPills} Qi Pill` : "",
        step.reqIncense ? `${step.reqIncense} Incense` : "",
        step.reqForgedCount ? `${step.reqForgedCount}+ artifacts forged` : "",
        ...(Object.entries(step.reqHerbs ?? {}) as [CropKey, number][]).map(([k, n]) => `${n} ${CROPS[k].name}`),
        ...(Object.entries(step.reqResources ?? {}) as [ResourceKey, number][]).map(
          ([k, n]) => `${n} ${RESOURCES[k].name}`
        ),
        ...(Object.entries(step.reqScrolls ?? {}) as [ScrollKey, number][]).map(
          ([k, n]) => `${n} ${SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k}`
        ),
      ]
        .filter(Boolean)
        .join(" · ");
      return { quest, comp, stage, step, canComplete: met, reqs };
    });
}

/** Journal › Dao Path: main story stage, side rumors and companion bond arcs. */
export const DaoPathTab: React.FC<DaoPathTabProps> = ({
  game,
  playerPower,
  onClaimStoryBeat,
  onOpenDispatch,
  onTriggerManualDispatch,
  onAdvanceCompanionBondQuest,
  onOpenCompanionChat,
  onDismissReactions,
  onOpenCompanionPage,
  onOpenSamsara,
}) => {
  const nav = useGameNav();
  const chapter = MAIN_STORY_CHAPTERS[game.storyChapterIndex] ?? null;
  const beat = chapter ? chapter.beats[game.storyBeatIndex] ?? null : null;
  const progress = beat ? evaluateStoryObjective(beat, game, playerPower) : null;
  const extras = beat ? extraConditions(beat, game, playerPower) : [];
  const bonds = bondQuestRows(game, playerPower);
  const dispatches = game.pendingDispatches ?? [];

  const rewardLine = beat
    ? [
        `+${beat.rewardInsight} Insight`,
        `+${beat.rewardStones.toLocaleString()} Stones`,
        ...Object.entries(beat.rewardResources ?? {}).map(
          ([k, n]) => `+${n} ${RESOURCES[k as ResourceKey].name}`
        ),
        ...Object.entries(beat.rewardScrolls ?? {}).map(
          ([k, n]) => `+${n} ${SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k}`
        ),
      ].join(" · ")
    : "";

  return (
    <div className="space-y-4">
      {onDismissReactions && <CourtReactions game={game} onDismiss={onDismissReactions} onOpenCompanion={onOpenCompanionPage ?? onOpenCompanionChat} />}
      <EpiloguePanel game={game} onOpenSamsara={onOpenSamsara} />
      {chapter && beat && progress ? (
        <ScrollCard
          data-tutorial="story-panel"
          kicker={`Chapter ${ROMAN[chapter.chapterNum - 1] ?? chapter.chapterNum} · Stage ${
            game.storyBeatIndex + 1
          } of ${chapter.beats.length}`}
          title={beat.title}
        >
          <p className="-mt-1 mb-2 text-[11.5px] font-semibold text-gold">
            {chapter.title} · {chapter.realmTheme}
          </p>
          {/* Only a chapter the last life reached can be remembered. */}
          {(game.samsaraCount ?? 0) > 0 && game.storyBeatIndex === 0 && CHAPTER_ECHOES[chapter.chapterNum] && (game.pastLives?.[game.pastLives.length - 1]?.chapter ?? 0) >= chapter.chapterNum && (
            <p className="mb-2 border-l-2 border-vermilion/50 pl-2.5 text-[12.5px] italic leading-relaxed text-ink-2">
              <span className="font-semibold not-italic text-vermilion">Samsara echo · </span>
              {CHAPTER_ECHOES[chapter.chapterNum]}
            </p>
          )}
          {/* The main story remembers the last chapter's decisive choice (Session 6). */}
          {game.storyBeatIndex === 0 && chapterRecall(chapter.chapterNum, game.storyFlags) && (
            <p className="mb-2 border-l-2 border-gold/60 pl-2.5 text-[12.5px] italic leading-relaxed text-ink-2">
              <span className="font-semibold not-italic text-[#8a6418]">Remembered · </span>
              {chapterRecall(chapter.chapterNum, game.storyFlags)}
            </p>
          )}
          <p>{beat.narrator}</p>
          <div className="mt-3">
            <div className="mb-1.5 flex items-baseline justify-between gap-2 text-[12.5px] font-semibold text-ink">
              <span className="min-w-0">{beat.objectiveLabel}</span>
              <span className="shrink-0 tabular-nums">
                {Math.min(progress.current, progress.target)}/{progress.target}
              </span>
            </div>
            <ProgressBar tone="gold" value={progress.current / Math.max(1, progress.target)} label="Story objective" />
            {extras.length > 0 && (
              <ul className="mt-1.5 space-y-0.5 text-[11.5px] text-ink-2">
                {extras.map((x, i) => (
                  <li key={i} className="flex justify-between gap-2">
                    <span className={x.met ? "text-jade" : undefined}>
                      {x.met ? "\u2713 " : "\u00b7 "}
                      {x.name}
                    </span>
                    <span className="shrink-0 tabular-nums">
                      {x.current}/{x.target}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-2 text-[11.5px] font-semibold text-jade">Reward: {rewardLine}</p>
          </div>
          {progress.met &&
            (beat.choices && beat.choices.length > 0 ? (
              <div className="mt-3 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">
                  Choose your stance
                </p>
                {beat.choices.map((ch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onClaimStoryBeat(idx)}
                    className="pressable flex min-h-[48px] w-full items-center gap-2.5 rounded-lg border border-gold/50 bg-paper-4 px-3 py-2 text-left text-[13px] font-semibold text-ink hover:border-vermilion"
                  >
                    <Seal
                      glyph={ch.type === "right" ? "仙" : ch.type === "demon" ? "魔" : "衡"}
                      tone={ch.type === "right" ? "jade" : ch.type === "demon" ? "vermilion" : "gold"}
                      size={24}
                    />
                    <span className="min-w-0 flex-1">{ch.label}</span>
                    <span className="text-vermilion">›</span>
                  </button>
                ))}
              </div>
            ) : (
              <Button fx="shimmer" variant="primary" block className="mt-3" onClick={() => onClaimStoryBeat()}>
                Complete stage &amp; claim
              </Button>
            ))}
        </ScrollCard>
      ) : (
        <Panel data-tutorial="story-panel">
          <EmptyState
            glyph="道"
            title="Chronicles complete"
            body="You have written your own ending across all twelve chapters. Deepen your bonds, master every artifact, or turn the Samsara Wheel."
          />
        </Panel>
      )}

      <Panel>
        <ScrollHeader
          title="Rumours & Dispatches"
          meta={dispatches.length > 0 ? `${dispatches.length} waiting` : undefined}
        />
        {dispatches.length === 0 ? (
          <p className="text-[12.5px] leading-relaxed text-ink-3">
            Side stories wait here quietly. Seek a mountain rumour whenever you want a scene.
          </p>
        ) : (
          <ul className="divide-y divide-[color:var(--hairline)]">
            {dispatches.map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => onOpenDispatch(d)}
                  className="pressable flex min-h-[52px] w-full items-center gap-2.5 py-2 text-left"
                >
                  <Seal glyph="訊" tone="vermilion" size={26} />
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{d.title}</span>
                    <span className="block text-[11.5px] leading-snug text-ink-3">{d.subtitle}</span>
                  </span>
                  <span className="shrink-0 text-[13px] font-bold text-vermilion">Open ›</span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <Button variant="ghost" size="sm" block className="mt-2" onClick={onTriggerManualDispatch}>
          Seek a mountain rumour
        </Button>
      </Panel>

      <Panel>
        <ScrollHeader title="Bond Questlines" meta={bonds.length > 0 ? `${bonds.length} arcs` : undefined} />
        {bonds.length === 0 ? (
          <p className="text-[12.5px] leading-relaxed text-ink-3">
            Recruit companions at the Mountain Gate to unlock their personal five-chapter arcs.
          </p>
        ) : (
          <ul className="divide-y divide-[color:var(--hairline)]">
            {bonds.map(({ quest, comp, stage, step, canComplete, reqs }) => (
              <li key={comp.id} className="py-2.5 first:pt-0 last:pb-0">
                <div className="flex items-center gap-2.5">
                  <DaoImg
                    src={comp.portraitUrl}
                    alt=""
                    className="h-10 w-10 shrink-0 rounded-md object-cover object-top shadow-[0_0_0_1px_var(--thread)]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13px] font-semibold leading-snug text-ink">{comp.name}</div>
                    <div className="text-[12px] font-medium leading-snug text-gold">{quest.title}</div>
                    <div className="mt-0.5 text-[11.5px] leading-snug text-ink-3">
                      {step
                        ? `Chapter ${stage + 1} of ${quest.steps.length} · ${step.title.replace(/^[IVXL]+\.\s*/, "")}`
                        : `All ${quest.steps.length} chapters complete`}
                    </div>
                  </div>
                  <Button
                    variant="quiet"
                    size="sm"
                    onClick={() => (nav ? nav.jump("companions", `quest:${comp.id}`) : onOpenCompanionChat(comp.id))}
                  >
                    Open ›
                  </Button>
                </div>
                {step && (
                  <div className="mt-1.5 pl-[50px]">
                    <p className="text-[12px] leading-relaxed text-ink-2">{step.storyPrompt}</p>
                    <p className="mt-1 text-[11px] tabular-nums text-ink-3">Needs: {reqs}</p>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <span className="min-w-0 truncate text-[11px] font-semibold text-jade">
                        +{step.rewardInsight} Insight · +{step.rewardStones} Stones
                      </span>
                      <Button fx={canComplete ? "shimmer" : undefined}
                        variant={canComplete ? "primary" : "ghost"}
                        size="sm"
                        disabled={!canComplete}
                        onClick={() => onAdvanceCompanionBondQuest(comp.id)}
                      >
                        {canComplete ? "Complete" : "Pending"}
                      </Button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </Panel>
      <FateLedgerPanel game={game} />
    </div>
  );
};
