import React from "react";
import { Compass, ArrowRight, CheckCircle2, X } from "lucide-react";
import { GameState } from "../types/game";

interface GuidedTourCardProps {
  game: GameState;
  onJump: (
    tab: "cultivate" | "sect" | "expeditions" | "companions",
    subTab?: string
  ) => void;
  onDismiss: () => void;
}

interface TourStep {
  num: number;
  title: string;
  whyItMatters: string;
  actionLabel: string;
  done: boolean;
  tab: "cultivate" | "sect" | "expeditions" | "companions";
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
      title: "Cultivate Qi & Reach Your First Breakthrough",
      whyItMatters:
        "Meditating fills your Qi bar. Breaking through raises your Realm, Base Power, and awards +2 Dao Insight for your Skill Tree.",
      actionLabel: "Meditate in Abode",
      done: game.realmIndex >= 1,
      tab: "cultivate",
      subTab: "abode",
    },
    {
      num: 2,
      title: "Construct Your Sect & Start Gathering",
      whyItMatters:
        "Sect buildings generate passive Spirit Stones/sec and draw Gate Visitors. Gathering mines Ore & Wood—even while offline.",
      actionLabel: "Open Sect Map",
      done:
        (game.buildings.grand_gate ?? 0) >= 1 ||
        totalBuildings >= 3 ||
        Boolean(game.activeTask),
      tab: "sect",
      subTab: "city",
    },
    {
      num: 3,
      title: "Brew a Pill or Forge Your First Weapon",
      whyItMatters:
        "Pills heal you in battle and raise Companion Affection. Forged Weapons & Armor permanently raise your Combat Power.",
      actionLabel: "Visit Artifact Forge",
      done:
        (game.counters?.brewed ?? 0) >= 1 ||
        (game.counters?.forged ?? 0) >= 1 ||
        game.inventoryGear.length >= 1,
      tab: "sect",
      subTab: "forge",
    },
    {
      num: 4,
      title: "Recruit a Companion & Battle a Secret Grove",
      whyItMatters:
        "Recruited allies fight alongside you in real-time Auto-Battle and unlock personal stories. Groves drop rare forging materials.",
      actionLabel: "Enter Battle Arena",
      done:
        hasRecruited &&
        ((game.counters?.groves ?? 0) >= 1 || game.conqueredRealms.length >= 1),
      tab: "expeditions",
      subTab: "raids",
    },
  ];

  const completedCount = steps.filter((s) => s.done).length;
  if (completedCount >= steps.length) return null;

  const currentStep = steps.find((s) => !s.done) ?? steps[0];

  return (
    <section
      aria-label="Beginner Guided Tour"
      className="rounded-xl border border-[#9ecdb9] bg-[#e4f2eb] px-4 py-3 shadow-sm"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#145c42]">
            <Compass className="h-3.5 w-3.5 shrink-0" />
            <span>
              Starter Path ({completedCount}/{steps.length} Complete) · Step{" "}
              {currentStep.num}
            </span>
          </div>
          <h3 className="mt-0.5 text-sm font-semibold text-[#221d18]">
            {currentStep.title}
          </h3>
          <p className="mt-0.5 text-xs leading-relaxed text-[#33463c]">
            <strong className="text-[#145c42]">Why this helps:</strong>{" "}
            {currentStep.whyItMatters}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onJump(currentStep.tab, currentStep.subTab)}
            className="flex min-h-[38px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#156146]"
          >
            <span>{currentStep.actionLabel}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Hide starter tour"
            title="Hide starter tour"
            className="flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#9ecdb9] bg-[#faf5ea] text-[#4a4033] hover:text-[#221d18]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-4 gap-1.5">
        {steps.map((s) => (
          <button
            key={s.num}
            type="button"
            onClick={() => onJump(s.tab, s.subTab)}
            className={`flex items-center gap-1 rounded border px-2 py-1 text-left text-[10px] font-medium transition-colors ${
              s.done
                ? "border-[#9ecdb9] bg-[#faf5ea] text-[#1b7a58]"
                : s.num === currentStep.num
                ? "border-[#1b7a58] bg-[#faf5ea] font-semibold text-[#221d18]"
                : "border-[#c7dfd2] bg-[#d6ebdf] text-[#4c6256]"
            }`}
          >
            {s.done && <CheckCircle2 className="h-3 w-3 shrink-0" />}
            <span className="truncate">
              {s.num}. {s.title.split(" ")[0]}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
