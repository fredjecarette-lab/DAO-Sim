import React from "react";
import { X, Flame, Castle, Users, Hammer, Swords, GraduationCap } from "lucide-react";

interface GameplayGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Restarts the interactive tutorial. */
  onReplayTutorial?: () => void;
}

const FLOW_STEPS = [
  {
    step: "01",
    title: "Cultivate Qi & Roam the Spirit Walk",
    desc: "Meditate inside your Cave Abode, stroll the Spirit Walk mountain ridge to meet roaming maidens and discover Dao Steles, invest Insight Points into your 3-Branch Skill Tree, and shatter Realm bottlenecks.",
    icon: Flame,
    tone: "text-[#1b7a58]",
  },
  {
    step: "02",
    title: "Build Your Illustrated Sect & Craft Workshops",
    desc: "Pan and zoom across Cloudpeak Valley, assign companions to Gathering Nodes, harvest the Spirit Garden, brew Pills in the Alchemy Hall, forge Weapons & Armor at the Artifact Forge, and scribe Battle Scrolls in the Talisman Pavilion.",
    icon: Hammer,
    tone: "text-[#a46a10]",
  },
  {
    step: "03",
    title: "Recruit Gate Visitors & Complete Bond Commissions",
    desc: "New heroes and maidens arrive at your Mountain Gate as your Sect & Realm grow. Converse fullscreen with shifting portraits, fulfill companion commissions right from your Forge or Cauldron, unlock kiss & curtain milestones, and host multi-guest Pavilion Gatherings.",
    icon: Users,
    tone: "text-[#9e2433]",
  },
  {
    step: "04",
    title: "Equip Gear & Unlock Story Organically",
    desc: "Equip forged blades, robes, and jade treasures onto yourself and your companions (favored gear grants extra Affection). Non-choice Main Story beats blossom automatically as you craft, walk, recruit, and conquer.",
    icon: Castle,
    tone: "text-[#1b7a58]",
  },
  {
    step: "05",
    title: "Deploy Squad Auto-Battle Across Groves & 10 Realms",
    desc: "Assign up to 2 Vanguard, Tactician, or Support companions and let them auto-battle at 1x or 2x speed with Auto-Heal Pill & Scroll safety. Farm Secret Groves or Support, Dominate, and Plunder all 10 Outer Realms.",
    icon: Swords,
    tone: "text-[#593b8b]",
  },
];

export const GameplayGuideModal: React.FC<GameplayGuideModalProps> = ({
  isOpen,
  onClose,
  onReplayTutorial,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1712]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#c9b99c] bg-[#faf5ea] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#dfd3bc] px-5 py-3.5">
          <div>
            <h3
              id="guide-modal-title"
              className="text-base font-semibold text-[#221d18] sm:text-lg"
              style={{ fontFamily: "var(--font-display)" }}
            >
              How the Game Flows — Cultivator&apos;s Scroll
            </h3>
            <p className="text-xs text-[#5c5243]">
              Your step-by-step path from obscure novice to Eternal Dao Monarch.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gameplay guide"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] text-[#221d18] hover:bg-[#e5dac2]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="dao-scroll flex-1 space-y-3 overflow-y-auto p-5">
          {FLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex items-start gap-3.5 rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3.5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#cbbda2] bg-[#faf5ea]">
                  <Icon className={`h-5 w-5 ${item.tone}`} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#221d18]">
                    {item.step}. {item.title}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#5c5243]">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[#dfd3bc] bg-[#f4ecdb] px-5 py-3">
          {onReplayTutorial && (
            <button
              type="button"
              onClick={onReplayTutorial}
              className="flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#e4f2eb] px-4 py-2 text-xs font-semibold text-[#145c42] hover:bg-[#d4ebe0]"
            >
              <GraduationCap className="h-4 w-4" />
              Replay tutorial
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg bg-[#221d18] px-5 py-2 text-xs font-semibold text-[#faf5ea] hover:bg-[#383028]"
          >
            Return to Sect
          </button>
        </div>
      </div>
    </div>
  );
};
