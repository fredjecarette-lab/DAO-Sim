import React from "react";
import { Button, InkIcon, Panel, ProgressBar } from "./ui";
import { GameState, TabId } from "../types/game";
import { DaoImg } from "./DaoImg";

interface GuidedTourCardProps {
  game: GameState;
  onJump: (tab: TabId, subTab?: string) => void;
  onDismiss: () => void;
}

interface TourStep {
  num: number;
  scrollLabel: string;
  mentor: string;
  title: string;
  storyHint: string;
  whyItMatters: string;
  actionLabel: string;
  sceneUrl: string;
  done: boolean;
  tab: TabId;
  subTab: string;
}

export const GuidedTourCard: React.FC<GuidedTourCardProps> = ({
  game,
  onJump,
  onDismiss,
}) => {
  if (game.tourDismissed) return null;

  const totalBuildings = Object.values(game.buildings).reduce((a, b) => a + b, 0);
  const hasRecruited = game.companions.some((c) => c.recruited);

  const steps: TourStep[] = [
    {
      num: 1,
      scrollLabel: "Scroll I",
      mentor: "Fate Sight",
      title: "Cultivate Qi & Reach Your First Breakthrough",
      storyHint: "“This body is mortal and weak. Gather the mist, break its shackle, and the Script will start to notice you.”",
      whyItMatters:
        "Meditating fills your Qi bar. Breaking through raises your Realm, Base Power, and awards +2 Dao Insight for your Skill Tree.",
      actionLabel: "Meditate in Abode",
      sceneUrl: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
      done: game.realmIndex >= 1,
      tab: "cultivate",
      subTab: "abode",
    },
    {
      num: 2,
      scrollLabel: "Scroll II",
      mentor: "Fate Sight",
      title: "Construct Your Sect & Start Gathering",
      storyHint: "“Cloudpeak burned once because you defied Heaven. Raise its halls again, and people will climb to a lit gate.”",
      whyItMatters:
        "Sect buildings generate passive Spirit Stones/sec and draw Gate Visitors. Gathering mines Ore & Wood, even while offline.",
      actionLabel: "Open Sect Map",
      sceneUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
      done:
        (game.buildings.grand_gate ?? 0) >= 1 ||
        totalBuildings >= 3 ||
        Boolean(game.activeTask),
      tab: "sect",
      subTab: "city",
    },
    {
      num: 3,
      scrollLabel: "Scroll III",
      mentor: "Fate Sight",
      title: "Brew a Pill or Forge Your First Weapon",
      storyHint: "“Your first life carried a sword the Heavens feared. Start with a cauldron and an anvil.”",
      whyItMatters:
        "Pills heal you in battle and raise Companion Affection. Forged Weapons & Armour permanently raise your Combat Power.",
      actionLabel: "Visit Artifact Forge",
      sceneUrl: "/src/assets/images/alchemy_cauldron_hall_1794843100617.webp",
      done:
        (game.counters?.brewed ?? 0) >= 1 ||
        (game.counters?.forged ?? 0) >= 1 ||
        game.inventoryGear.length >= 1,
      tab: "sect",
      subTab: "forge",
    },
    {
      num: 4,
      scrollLabel: "Scroll IV",
      mentor: "Lin Yue",
      title: "Recruit a Companion & Battle a Secret Grove",
      storyHint: "“I can set bones afterwards. Just… take someone with you into the groves, Sovereign.”",
      whyItMatters:
        "Recruited allies fight alongside you and unlock personal stories. The hunting grounds drop the materials your gear is forged from.",
      actionLabel: "Go hunting",
      sceneUrl: "/src/assets/images/sect_arena_hall_1794843100248.webp",
      done:
        hasRecruited &&
        ((game.counters?.groves ?? 0) >= 1 || (game.martial?.totals?.kills ?? 0) >= 1 || game.conqueredRealms.length >= 1),
      tab: "expeditions",
      subTab: "groves",
    },
  ];

  const completedCount = steps.filter((s) => s.done).length;
  if (completedCount >= steps.length) return null;

  const currentStep = steps.find((s) => !s.done) ?? steps[0];

  return (
    <Panel padding="none" animate aria-label="Beginner Guided Tour" className="mb-3">
      <div className="flex">
        <div className="relative w-[84px] shrink-0 overflow-hidden bg-lacquer-2">
          <DaoImg
            src={currentStep.sceneUrl}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            fallback={<div className="ink-mountains absolute inset-0 opacity-30" />}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16171c]/85 to-transparent" />
          <span className="absolute bottom-2 left-0 right-0 text-center text-[10.5px] font-bold tabular-nums text-gold-2">
            {completedCount}/{steps.length}
          </span>
        </div>
        <div className="min-w-0 flex-1 py-2.5 pl-3 pr-1.5">
          <div className="flex items-start gap-1">
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-jade">
                {currentStep.scrollLabel} · {currentStep.mentor}
              </p>
              <h3 className="font-heading text-[14.5px] font-bold leading-snug text-ink">{currentStep.title}</h3>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Hide starter tour"
              title="Hide starter tour"
              className="pressable -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-ink-3 hover:bg-ink/5 hover:text-ink"
            >
              <InkIcon name="close" size={16} />
            </button>
          </div>
          <p className="mt-0.5 pr-2 text-[12px] leading-relaxed text-ink-2">{currentStep.whyItMatters}</p>
          <div className="mt-2 pr-2">
            <ProgressBar value={completedCount / steps.length} size="sm" tone="gold" label="Starter tour progress" />
          </div>
          <Button
            variant="jade"
            size="sm"
            className="mt-2.5"
            onClick={() => onJump(currentStep.tab, currentStep.subTab)}
          >
            {currentStep.actionLabel} ›
          </Button>
        </div>
      </div>
    </Panel>
  );
};
