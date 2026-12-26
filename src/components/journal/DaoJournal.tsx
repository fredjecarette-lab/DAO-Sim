import React, { useEffect, useRef } from "react";
import { REALM_UNLOCK_ROADMAP } from "../../data/storyQuests";
import type { GameState, JumpTarget, StoryDispatchEvent } from "../../types/game";
import { ChroniclePanel } from "../ChroniclePanel";
import { FadeSwitch, FullScreenPage, Panel, RibbonTabs, ScrollHeader, Seal, Stagger } from "../ui";
import { getJournalCounts } from "../shell/nextStep";
import { DaoPathTab } from "./DaoPathTab";
import { MandatesTab } from "./MandatesTab";
import { MessagesTab } from "./MessagesTab";
import { skipWhileClosed } from "../../utils/closedSheet";

// The Bestiary, the Collection and the Lore live in the Archive Pavilion in the Sect (one home each).
export type JournalTab = "path" | "messages" | "mandates" | "unlocks" | "chronicle";
export const JOURNAL_TABS: JournalTab[] = ["path", "messages", "mandates", "unlocks", "chronicle"];

interface DaoJournalProps {
  open: boolean;
  tab: JournalTab;
  onChangeTab: (tab: JournalTab) => void;
  onClose: () => void;
  game: GameState;
  playerPower: number;
  onOpenStory: () => void;
  onOpenChronicle: () => void;
  onClaimQuest: (id: string) => void;
  onGrantPetition?: (id: string) => void;
  onRefreshQuests: () => void;
  onOpenDispatch: (d: StoryDispatchEvent) => void;
  onTriggerManualDispatch: () => void;
  onAdvanceCompanionBondQuest: (companionId: string) => void;
  onOpenCompanionChat: (companionId: string) => void;
  onDismissReactions?: () => void;
  onOpenCompanionPage?: (companionId: string) => void;
  onOpenSamsara: () => void;
  onJump: (tab: JumpTarget, sub?: string) => void;
  /** Journal › Messages. */
  onMarkMessagesRead: () => void;
  onClearReadMessages: () => void;
  onCollectParcel?: (id: string) => void;
  onCollectAllParcels?: () => void;
}

/** The Dao Journal: story, mandates, unlocks and the chronicle (the Bestiary, Collection and Lore are in the Archive Pavilion). */
const DaoJournalView: React.FC<DaoJournalProps> = ({
  open,
  tab,
  onChangeTab,
  onClose,
  game,
  playerPower,
  onOpenStory,
  onOpenChronicle,
  onClaimQuest,
  onGrantPetition,
  onRefreshQuests,
  onOpenDispatch,
  onTriggerManualDispatch,
  onAdvanceCompanionBondQuest,
  onOpenCompanionChat,
  onDismissReactions,
  onOpenCompanionPage,
  onOpenSamsara,
  onJump,
  onMarkMessagesRead,
  onClearReadMessages,
  onCollectParcel,
  onCollectAllParcels,
}) => {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    // A jump, not a smooth scroll (RibbonTabs keeping its row in view cut a smooth one short: tabs opened half way down).
    bodyRef.current?.scrollTo({ top: 0, behavior: "instant" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const counts = getJournalCounts(game);

  return (
    <FullScreenPage
      open={open}
      onClose={onClose}
      title="Dao Journal"
      bodyRef={bodyRef}
      toolbar={
        // A solid strip under the mountain art (the labels were faint on the painting); the five tabs
        // share the width so none is cut off or scrolls out of sight.
        <div className="sticky top-0 z-10 -mx-1 mb-3 rounded-xl border border-[color:var(--hairline)] bg-paper-2 px-1 shadow-sm">
        <RibbonTabs<JournalTab>
          label="Journal sections"
          value={tab}
          onChange={onChangeTab}
          className="mx-0! mb-0! px-0! [&>button]:min-w-0 [&>button]:shrink [&>button]:basis-auto [&>button]:gap-1 [&>button]:px-1 [&>button]:text-[12.5px]"
          tabs={[
            { id: "path", label: "Dao Path", badge: counts.story + counts.dispatches },
            { id: "messages", label: "Messages", badge: counts.messages },
            { id: "mandates", label: "Mandates", badge: counts.mandates },
            { id: "unlocks", label: "Unlocks" },
            { id: "chronicle", label: "Log" },
          ]}
        />
        </div>
      }
    >
      <FadeSwitch switchKey={tab} index={JOURNAL_TABS.indexOf(tab)}>
      {tab === "path" && (
        <DaoPathTab
          game={game}
          playerPower={playerPower}
          onOpenStory={onOpenStory}
          onOpenChronicle={onOpenChronicle}
          onOpenDispatch={onOpenDispatch}
          onTriggerManualDispatch={onTriggerManualDispatch}
          onAdvanceCompanionBondQuest={onAdvanceCompanionBondQuest}
          onOpenCompanionChat={onOpenCompanionChat}
          onDismissReactions={onDismissReactions}
          onOpenCompanionPage={onOpenCompanionPage}
          onOpenSamsara={onOpenSamsara}
        />
      )}
      {tab === "messages" && (
        <MessagesTab
          game={game}
          onMarkRead={onMarkMessagesRead}
          onOpenCompanionPage={onOpenCompanionPage}
          onClearRead={onClearReadMessages}
          onCollectParcel={onCollectParcel}
          onCollectAllParcels={onCollectAllParcels}
        />
      )}
      {tab === "mandates" && (
        <MandatesTab game={game} onClaimQuest={onClaimQuest} onRefreshQuests={onRefreshQuests} onGrantPetition={onGrantPetition} />
      )}
      {tab === "unlocks" && (
        <Panel>
          <ScrollHeader title="Realm Unlocks" />
          <Stagger as="ol" className="divide-y divide-[color:var(--hairline)]">
            {REALM_UNLOCK_ROADMAP.map((entry) => {
              const reached = game.realmIndex >= entry.realmIndex;
              return (
                <li key={entry.realmIndex} className="flex items-start gap-2.5 py-2.5 first:pt-0 last:pb-0">
                  <Seal glyph={reached ? "得" : "未"} tone={reached ? "jade" : "muted"} size={24} />
                  <div className="min-w-0 flex-1">
                    <div className={`text-[13px] font-semibold ${reached ? "text-ink" : "text-ink-2"}`}>
                      {entry.title}
                    </div>
                    <div className="text-[11.5px] leading-snug text-ink-3">{entry.unlocks}</div>
                  </div>
                </li>
              );
            })}
          </Stagger>
        </Panel>
      )}
      {tab === "chronicle" && <ChroniclePanel logs={game.log} />}
      </FadeSwitch>
    </FullScreenPage>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const DaoJournal = React.memo(DaoJournalView, skipWhileClosed);
