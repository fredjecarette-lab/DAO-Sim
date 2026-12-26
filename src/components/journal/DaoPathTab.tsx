import { FoldToggle } from "../ui/FoldToggle";
import React from "react";
import { formatNum } from "../../utils/formatNum";
import { useGameNav } from "../shell/navContext";
import { CROPS } from "../../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { getCompanionBondQuest } from "../../data/storyQuests";
import { taleRestLabel } from "../../game/taleRest";
import type {
  CropKey,
  GameState,
  ResourceKey,
  ScrollKey,
  StoryDispatchEvent,
} from "../../types/game";
import { roman } from "../story/storyShared";
import { DaoImg } from "../DaoImg";
import { Portrait } from "../companions/shared";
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
      // The rest after her last chapter (game/taleRest.ts).
      const rest = taleRestLabel(game, comp.id);
      if (rest) met = false;
      // Only what is still missing (playtest: "Affection 95/30 · Trust 90/22" listed what was long done).
      const reqs = [
        rest ?? "",
        comp.affection < step.reqAffection ? `${comp.gender === "male" ? "Brotherhood" : "Affection"} ${comp.affection}/${step.reqAffection}` : "",
        step.reqTrust && comp.trust < step.reqTrust ? `Trust ${comp.trust}/${step.reqTrust}` : "",
        step.reqStones && game.stones < step.reqStones ? `${formatNum(step.reqStones)} Stones` : "",
        step.reqPower && playerPower < step.reqPower ? `${formatNum(step.reqPower)} Power` : "",
        step.reqPills && (game.pills.qiPill ?? 0) < step.reqPills ? `${step.reqPills} Qi Pill` : "",
        step.reqIncense && (game.pills.lotusIncense ?? 0) < step.reqIncense ? `${step.reqIncense} Velvet Lotus Incense` : "",
        step.reqForgedCount && Math.max(game.counters?.forged ?? 0, game.inventoryGear.length) < step.reqForgedCount ? `${step.reqForgedCount}+ artifacts forged` : "",
        ...(Object.entries(step.reqHerbs ?? {}) as [CropKey, number][]).filter(([k, n]) => (game.herbs[k] ?? 0) < n).map(([k, n]) => `${n} ${CROPS[k].name}`),
        ...(Object.entries(step.reqResources ?? {}) as [ResourceKey, number][])
          .filter(([k, n]) => (game.resources?.[k] ?? 0) < n)
          .map(([k, n]) => `${n} ${RESOURCES[k].name}`),
        ...(Object.entries(step.reqScrolls ?? {}) as [ScrollKey, number][])
          .filter(([k, n]) => (game.scrolls?.[k] ?? 0) < n)
          .map(([k, n]) => `${n} ${SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k}`),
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
        <StoryTile game={game} playerPower={playerPower} onOpen={onOpenStory} />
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
            None waiting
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
                  <span className="shrink-0 text-[13px] font-bold cta-link text-vermilion">Open ›</span>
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
        <ScrollHeader title="Companions' tales" meta={bonds.length > 0 ? `${bonds.filter((b) => b.step).length} under way` : undefined} />
        {bonds.length === 0 ? (
          <p className="text-[12.5px] leading-relaxed text-ink-3">
            No companions yet
          </p>
        ) : (
          (() => {
            // Compact (playtest: the list grows long): the ones you can finish now first, then the rest; each row
            // shows only what it still needs (the chapter's story plays in its scene). Finished tales fold away.
            const open = bonds.filter((b) => b.step).sort((a, b) => Number(b.canComplete) - Number(a.canComplete));
            const done = bonds.filter((b) => !b.step);
            const row = ({ quest, comp, stage, step, canComplete, reqs }: (typeof bonds)[number]) => (
              <li key={comp.id} className="py-2 first:pt-0 last:pb-0">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => (nav ? nav.jump("companions", `quest:${comp.id}`) : onOpenCompanionChat(comp.id))}
                    aria-label={`Open ${comp.name}'s page`}
                    className="pressable shrink-0"
                  >
                    <Portrait c={comp} src={comp.portraitUrl} alt="" className="h-10 w-10 rounded-md shadow-[0_0_0_1px_var(--thread)]" />
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-semibold leading-snug text-ink">
                      {comp.name} <span className="font-normal text-ink-3">· Tale {roman(stage + 1)}</span>
                    </div>
                    <div className="truncate text-[12px] font-medium leading-snug text-gold">{step ? step.title.replace(/^[IVXL]+\.\s*/, "") : quest.title}</div>
                    {!canComplete && <div className="mt-0.5 text-[11px] leading-snug tabular-nums text-ink-3">Needs: {reqs}</div>}
                  </div>
                  {canComplete && (
                    <Button fx="shimmer" variant="primary" size="sm" className="shrink-0" onClick={() => onAdvanceCompanionBondQuest(comp.id)}>
                      Complete
                    </Button>
                  )}
                </div>
              </li>
            );
            // A late game has a tale ready for many companions at once (audit: 21 rows of Complete): the first few
            // show, the rest fold, and the tales still waiting on something fold under their own line.
            const ready = open.filter((b) => b.canComplete);
            const waiting = open.filter((b) => !b.canComplete);
            const SHOWN = 4;
            const fold = (label: string, n: number, body: React.ReactNode) => (
              <details className="group mt-1 border-t border-[color:var(--hairline)]">
                <summary className="pressable flex min-h-[40px] cursor-pointer list-none items-center gap-2 text-[12.5px] font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
                  <span className="min-w-0 flex-1">
                    {label} <span className="tabular-nums text-ink-3">({n})</span>
                  </span>
                  <FoldToggle size="sm" />
                </summary>
                {body}
              </details>
            );
            const shown = ready.length ? ready.slice(0, SHOWN) : waiting.slice(0, SHOWN);
            const moreReady = ready.length ? ready.slice(SHOWN) : [];
            const rest = ready.length ? waiting : waiting.slice(SHOWN);
            return (
              <>
                <ul className="divide-y divide-[color:var(--hairline)]">{shown.map(row)}</ul>
                {moreReady.length > 0 && fold("More ready", moreReady.length, <ul className="divide-y divide-[color:var(--hairline)]">{moreReady.map(row)}</ul>)}
                {rest.length > 0 && fold(ready.length ? "Still to come" : "More tales", rest.length, <ul className="divide-y divide-[color:var(--hairline)]">{rest.map(row)}</ul>)}
                {done.length > 0 &&
                  fold("Told in full", done.length, <p className="pb-1 text-[12px] leading-relaxed text-ink-2">{done.map((b) => `${b.comp.name}: ${b.quest.title}`).join(" · ")}</p>)}
              </>
            );
          })()
        )}
      </Panel>
      <FateLedgerPanel game={game} />
    </div>
  );
};
