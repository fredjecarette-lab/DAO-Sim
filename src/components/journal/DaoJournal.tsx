import React, { useEffect, useRef } from "react";
import { REALM_UNLOCK_ROADMAP } from "../../data/storyQuests";
import type { GameState, JumpTarget, StoryDispatchEvent } from "../../types/game";
import { ChroniclePanel } from "../ChroniclePanel";
import { FadeSwitch, FullScreenPage, Panel, RibbonTabs, ScrollHeader, Seal, Stagger } from "../ui";
import { getJournalCounts } from "../shell/nextStep";
import { DaoPathTab } from "./DaoPathTab";
import { MandatesTab } from "./MandatesTab";
import { MessagesTab } from "./MessagesTab";
import type { Discovery } from "../../data/discoveries";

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
  onOpenWord: () => void;
  onOpenDiscovery: (d: Discovery) => void;
}

/** The Dao Journal: story, mandates, unlocks and the chronicle (the Bestiary, Collection and Lore are in the Archive Pavilion). */
export const DaoJournal: React.FC<DaoJournalProps> = ({
  open,
  tab,
  onChangeTab,
  onClose,
  game,
  playerPower,
  onOpenStory,
  onOpenChronicle,
  onClaimQuest,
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
  onOpenWord,
  onOpenDiscovery,
}) => {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (game.tutorial?.status === "active") return;
    bodyRef.current?.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const counts = getJournalCounts(game);

  return (
    <FullScreenPage
      open={open}
      onClose={onClose}
      title="Dao Journal"
      subtitle="Story · Messages · Mandates · Unlocks · Annals"
      tutorialHost
      bodyRef={bodyRef}
      toolbar={
        <RibbonTabs<JournalTab>
          label="Journal sections"
          value={tab}
          onChange={onChangeTab}
          tabTutorialPrefix="journal-tab"
          tabs={[
            { id: "path", label: "Dao Path", badge: counts.story + counts.dispatches },
            { id: "messages", label: "Messages", badge: counts.messages },
            { id: "mandates", label: "Mandates", badge: counts.mandates },
            { id: "unlocks", label: "Unlocks" },
            { id: "chronicle", label: "Annals" },
          ]}
        />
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
          onOpenWord={onOpenWord}
          onOpenDiscovery={onOpenDiscovery}
        />
      )}
      {tab === "mandates" && (
        <MandatesTab game={game} onClaimQuest={onClaimQuest} onRefreshQuests={onRefreshQuests} />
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
