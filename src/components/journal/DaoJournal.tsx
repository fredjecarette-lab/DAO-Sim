import React, { useEffect, useRef } from "react";
import { CollectionTab } from "./CollectionTab";
import { TOTAL_COMPENDIUM_TARGETS, compendiumCount, getCompendiumMilestones } from "../../data/craftingData";
import { REALM_UNLOCK_ROADMAP } from "../../data/storyQuests";
import type { GameState, JumpTarget, StoryDispatchEvent } from "../../types/game";
import { ChroniclePanel } from "../ChroniclePanel";
import { LoreArchiveView } from "../LoreArchiveView";
import { Button, EmptyState, FadeSwitch, FullScreenPage, Panel, ProgressBar, RibbonTabs, ScrollHeader, Seal, Stagger } from "../ui";
import { getJournalCounts } from "../shell/nextStep";
import { DaoPathTab } from "./DaoPathTab";
import { MandatesTab } from "./MandatesTab";

export type JournalTab = "path" | "mandates" | "bestiary" | "collection" | "lore" | "unlocks" | "chronicle";
export const JOURNAL_TABS: JournalTab[] = ["path", "mandates", "bestiary", "collection", "lore", "unlocks", "chronicle"];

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
}

/** The Dao Journal: story, mandates, bestiary, lore, unlocks and the chronicle in one place. */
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
}) => {
  const bodyRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (game.tutorial?.status === "active") return;
    bodyRef.current?.scrollTo({ top: 0 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  const counts = getJournalCounts(game);
  const archiveBuilt = (game.buildings.scripture_tower ?? 0) >= 1;
  const milestone = getCompendiumMilestones(compendiumCount(game.discoveredIds));

  const archiveLocked = (
    <Panel>
      <EmptyState
        glyph="閣"
        title="The Archive Pavilion is in ruins"
        body="Restore the Archive Pavilion in your Sect to unseal the Bestiary, lore records and art gallery."
        action={
          <Button variant="gold" size="sm" onClick={() => onJump("sect", "compendium")}>
            Go to the Sect ›
          </Button>
        }
      />
    </Panel>
  );

  const compendiumHeader = (
    <Panel className="mb-4">
      <ScrollHeader
        title="Compendium"
        meta={`${compendiumCount(game.discoveredIds)}/${TOTAL_COMPENDIUM_TARGETS}`}
        right={<span className="text-[11.5px] font-semibold text-jade">+{Math.round((milestone.powerMult - 1) * 100)}% Power &amp; Qi</span>}
      />
      <ProgressBar tone="gold" value={milestone.pct / 100} label="Compendium mastery" />
    </Panel>
  );

  return (
    <FullScreenPage
      open={open}
      onClose={onClose}
      title="Dao Journal"
      subtitle="Story · Mandates · Bestiary · Lore"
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
            { id: "mandates", label: "Mandates", badge: counts.mandates },
            { id: "bestiary", label: "Bestiary" },
            { id: "collection", label: "Collection" },
            { id: "lore", label: "Lore" },
            { id: "unlocks", label: "Unlocks" },
            { id: "chronicle", label: "Chronicle" },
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
      {tab === "collection" && <CollectionTab game={game} />}
      {tab === "mandates" && (
        <MandatesTab game={game} onClaimQuest={onClaimQuest} onRefreshQuests={onRefreshQuests} />
      )}
      {tab === "bestiary" &&
        (archiveBuilt ? (
          <>
            {compendiumHeader}
            <LoreArchiveView
              game={game}
              categories={["bestiary"]}
              initialCategory="bestiary"
              hideHeader
              onOpenCompanionChat={onOpenCompanionChat}
            />
          </>
        ) : (
          archiveLocked
        ))}
      {tab === "lore" &&
        (archiveBuilt ? (
          <>
            {compendiumHeader}
            <LoreArchiveView
              game={game}
              categories={["companions", "world", "alchemy_relics", "chronicles", "art_gallery"]}
              hideHeader
              onOpenSamsara={onOpenSamsara}
              onOpenCompanionChat={onOpenCompanionChat}
            />
          </>
        ) : (
          archiveLocked
        ))}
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
