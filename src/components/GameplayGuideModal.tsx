import React from "react";
import { X, Flame, Castle, Users, Hammer, Swords, GraduationCap } from "lucide-react";
import { DaoImg } from "./DaoImg";

interface GameplayGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Restarts the interactive story-themed tutorial. */
  onReplayTutorial?: () => void;
}

const FLOW_STEPS = [
  {
    step: "Scroll I",
    title: "Cultivate Qi & Roam the Spirit Walk",
    desc: "Meditate inside your Cave Abode, stroll Cloudpeak's Spirit Walk ridge to discover Dao Steles, invest Insight Points into your Skill Tree, and weather Lightning Tribulations.",
    sceneUrl: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
    icon: Flame,
    tone: "text-[#1b7a58]",
  },
  {
    step: "Scroll II",
    title: "Restore Your Sect & Craft Workshops",
    desc: "Raise buildings across Cloudpeak Valley, tend the Spirit Garden, brew elixirs in the Alchemy Hall, forge blades at the Artifact Forge, and scribe battle talismans.",
    sceneUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
    icon: Hammer,
    tone: "text-[#a46a10]",
  },
  {
    step: "Scroll III",
    title: "Welcome Gate Visitors & Deepen Bonds",
    desc: "Talented maidens and sworn brothers arrive as your Sect & Realm rise. Converse in fullscreen scenes, fulfill personal commissions, and host Pavilion Gatherings.",
    sceneUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
    icon: Users,
    tone: "text-[#9e2433]",
  },
  {
    step: "Scroll IV",
    title: "Bind Spirit Gear & Follow the Dao Path",
    desc: "Equip forged weapons, armor, and treasures in Character › Hero (everything you own is in the Bag). Your Main Story, daily Mandates, Bestiary and Lore live in the Dao Journal—the scroll button in the top bar.",
    sceneUrl: "/src/assets/images/alchemy_cauldron_hall_1794843100617.webp",
    icon: Castle,
    tone: "text-[#1b7a58]",
  },
  {
    step: "Scroll V",
    title: "Explore Cities & Conquer Ten Realms",
    desc: "Form a combat squad with auto-battle and tactical Focus dodges. In the World tab, farm Secret Beast Groves, visit cities for rare manuals, and rule all 10 Outer Realms.",
    sceneUrl: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1712]/82 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div className="anim-scroll-unroll flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[#c9b99c] bg-[#faf5ea] shadow-2xl">
        {/* Illustrated Header Banner */}
        <div className="relative h-28 w-full shrink-0 overflow-hidden border-b border-[#d9b97e]">
          <DaoImg
            src="/src/assets/images/sect_village_vista_1794841687084.webp"
            alt="Cloudpeak Sect Scroll Archive"
            className="h-full w-full object-cover object-center"
            fallback={
              <div className="h-full w-full bg-gradient-to-br from-[#3a2f23] to-[#1e1812]" />
            }
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#19130d]/95 via-[#19130d]/50 to-[#19130d]/25" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gameplay guide"
            className="absolute right-3 top-3 flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#d5c7ad]/70 bg-[#faf5ea]/90 text-[#221d18] hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="absolute bottom-3 left-5 right-14">
            <p className="text-[11px] font-semibold tracking-wide text-[#f2ca6b]">
              Cloudpeak Pavilion Archive
            </p>
            <h3
              id="guide-modal-title"
              className="text-lg font-semibold text-[#faf5ea] sm:text-xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Cultivator&apos;s Initiation Scroll
            </h3>
            <p className="text-xs text-[#e2d4b8]">
              Your illustrated path from obscure disciple to Sovereign of the Nine Provinces.
            </p>
          </div>
        </div>

        <div className="dao-scroll flex-1 space-y-3 overflow-y-auto p-5">
          {FLOW_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="flex items-stretch overflow-hidden rounded-xl border border-[#dcd0b6] bg-[#f1e9d7]"
              >
                <div className="relative hidden w-28 shrink-0 overflow-hidden border-r border-[#d5c7ad] sm:block">
                  <DaoImg
                    src={item.sceneUrl}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    fallback={
                      <div className="h-full w-full bg-gradient-to-br from-[#e7dcc4] to-[#cfc0a3]" />
                    }
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#19130d]/85 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 text-[10.5px] font-semibold text-[#f2ca6b]">
                    {item.step}
                  </span>
                </div>

                <div className="flex flex-1 items-start gap-3 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#cbbda2] bg-[#faf5ea]">
                    <Icon className={`h-5 w-5 ${item.tone}`} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-[#a46a10] sm:hidden">
                      {item.step}
                    </div>
                    <h4
                      className="text-sm font-semibold text-[#221d18]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5c5243]">{item.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#dfd3bc] bg-[#f4ecdb] px-5 py-3">
          {onReplayTutorial && (
            <button
              type="button"
              onClick={onReplayTutorial}
              className="btn-jade-sheen flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 text-xs font-semibold text-white hover:bg-[#156146]"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Replay Story Initiation</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-lg border border-[#c9b99c] bg-[#faf5ea] px-5 py-2 text-xs font-semibold text-[#221d18] hover:bg-[#efe6d2]"
          >
            Return to Sect
          </button>
        </div>
      </div>
    </div>
  );
};
