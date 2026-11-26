import React from "react";
import { useGameNav } from "../shell/navContext";
import { CROPS } from "../../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { getCompanionBondQuest } from "../../data/storyQuests";
import type {
  CropKey,
  GameState,
  ResourceKey,
  ScrollKey,
  StoryDispatchEvent,
} from "../../types/game";
import { DaoImg } from "../DaoImg";
import { CourtReactions, EpiloguePanel, FateLedgerPanel, PastLivesPanel } from "./FateLedger";
import { StoryTile } from "../story/StoryTile";
import { Button, Panel, ScrollHeader, Seal } from "../ui";

interface DaoPathTabProps {
  game: GameState;
  playerPower: number;
  onOpenStory: () => void;
  onOpenChronicle: () => void;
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
  onOpenStory,
  onOpenChronicle,
  onOpenDispatch,
  onTriggerManualDispatch,
  onAdvanceCompanionBondQuest,
  onOpenCompanionChat,
  onDismissReactions,
  onOpenCompanionPage,
  onOpenSamsara,
}) => {
  const nav = useGameNav();
  const bonds = bondQuestRows(game, playerPower);
  const dispatches = game.pendingDispatches ?? [];

  return (
    <div className="space-y-4">
      {onDismissReactions && <CourtReactions game={game} onDismiss={onDismissReactions} onOpenCompanion={onOpenCompanionPage ?? onOpenCompanionChat} />}
      <EpiloguePanel game={game} onOpenSamsara={onOpenSamsara} />
      <PastLivesPanel game={game} />
      {/* The main story now lives on its own scroll (also tapped from the Cultivate screen);
          the Journal keeps a tile for it and the way into the Chronicle. */}
      <div className="space-y-2">
        <StoryTile data-tutorial="story-panel" game={game} playerPower={playerPower} onOpen={onOpenStory} />
        {/* The whole story read like a book, straight from here (it used to wait behind the story scroll,
            and only after the first scene: playtest). */}
        <Button variant="ghost" block onClick={onOpenChronicle}>
          The story so far
        </Button>
      </div>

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
