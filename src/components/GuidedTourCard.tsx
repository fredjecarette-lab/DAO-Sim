import React from "react";
import { Compass, ArrowRight, X } from "lucide-react";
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
      mentor: "Elder Shen Lian",
      title: "Cultivate Qi & Reach Your First Breakthrough",
      storyHint: "“Sit beneath the stone vault, gather the morning mist, and shatter your mortal shell.”",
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
      mentor: "Elder Gu Qingcheng",
      title: "Construct Your Sect & Start Gathering",
      storyHint: "“An empty mountain cannot shelter immortals—raise the halls and draw seekers to the gate.”",
      whyItMatters:
        "Sect buildings generate passive Spirit Stones/sec and draw Gate Visitors. Gathering mines Ore & Wood—even while offline.",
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
      mentor: "Master Yan Ming",
      title: "Brew a Pill or Forge Your First Weapon",
      storyHint: "“Every legend relies on furnace and cauldron—temper steel for the ridge and pills for your meridian.”",
      whyItMatters:
        "Pills heal you in battle and raise Companion Affection. Forged Weapons & Armor permanently raise your Combat Power.",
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
      storyHint: "“The wilds test more than posture—bring a sworn ally and prove Cloudpeak's blade.”",
      whyItMatters:
        "Recruited allies fight alongside you in real-time Auto-Battle and unlock personal stories. Groves drop rare forging materials.",
      actionLabel: "Enter Battle Arena",
      sceneUrl: "/src/assets/images/sect_arena_hall_1794843100248.webp",
      done:
        hasRecruited &&
        ((game.counters?.groves ?? 0) >= 1 || game.conqueredRealms.length >= 1),
      tab: "expeditions",
      subTab: "groves",
    },
  ];

  const completedCount = steps.filter((s) => s.done).length;
  if (completedCount >= steps.length) return null;

  const currentStep = steps.find((s) => !s.done) ?? steps[0];

  return (
    <section
      aria-label="Beginner Guided Tour"
      className="overflow-hidden rounded-xl border border-[#c9b99c] bg-[#faf5ea] shadow-sm"
    >
      <div className="flex flex-col sm:flex-row">
        <div className="relative h-24 w-full shrink-0 overflow-hidden border-b border-[#d5c7ad] sm:h-auto sm:w-40 sm:border-b-0 sm:border-r">
          <DaoImg
            src={currentStep.sceneUrl}
            alt={currentStep.title}
            className="h-full w-full object-cover object-center"
            fallback={
              <div className="h-full w-full bg-gradient-to-br from-[#382d22] to-[#1e1812]" />
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#19130d]/90 via-[#19130d]/35 to-transparent" />
          <div className="absolute bottom-2 left-2.5 right-2.5">
            <p className="text-[10px] font-semibold tracking-wide text-[#f2ca6b]">
              {currentStep.scrollLabel} · {currentStep.num}/{steps.length}
            </p>
            <p className="truncate text-[11px] font-medium text-[#faf5ea]">
              {currentStep.mentor}
            </p>
          </div>
        </div>

        <div className="min-w-0 flex-1 px-3.5 py-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#145c42]">
                <Compass className="h-3.5 w-3.5 shrink-0" />
                <span>Cloudpeak Initiation Path</span>
              </div>
              <h3
                className="mt-0.5 text-sm font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {currentStep.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Hide starter tour"
              title="Hide starter tour"
              className="flex min-h-[36px] min-w-[36px] shrink-0 items-center justify-center rounded-lg text-[#5c5243] hover:bg-[#efe6d2] hover:text-[#221d18]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-1 text-xs italic leading-relaxed text-[#5c5243]">
            {currentStep.storyHint}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#3a3126]">
            {currentStep.whyItMatters}
          </p>

          <button
            type="button"
            onClick={() => onJump(currentStep.tab, currentStep.subTab)}
            className="btn-jade-sheen mt-2.5 flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#156146] sm:w-auto"
          >
            <span>{currentStep.actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
