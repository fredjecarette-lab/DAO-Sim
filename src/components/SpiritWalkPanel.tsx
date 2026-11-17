import React, { useEffect, useState } from "react";
import { Compass, Footprints, Pause, Play, Sparkles } from "lucide-react";
import { getProtagonistPortraitUrl } from "../data/gameData";
import { Companion, CostumeDef, ProtagonistPoseId, SpiritWalkEncounter } from "../types/game";
import { DaoImg } from "./DaoImg";

interface SpiritWalkPanelProps {
  walkSteps: number;
  protagonistName: string;
  protagonistCostume: CostumeDef;
  protagonistPoseId?: ProtagonistPoseId;
  partyCompanions: Companion[];
  allCompanions: Companion[];
  activeEncounter: SpiritWalkEncounter | null;
  storyBeatTitle?: string;
  storyObjectiveLabel?: string;
  onStride: () => void;
  onResolveEncounter: (choiceIdx: number) => void;
}

export const SpiritWalkPanel: React.FC<SpiritWalkPanelProps> = ({
  walkSteps,
  protagonistName,
  protagonistCostume,
  protagonistPoseId,
  partyCompanions,
  allCompanions,
  activeEncounter,
  storyBeatTitle,
  storyObjectiveLabel,
  onStride,
  onResolveEncounter,
}) => {
  const [autoStroll, setAutoStroll] = useState(false);

  useEffect(() => {
    if (!autoStroll || activeEncounter) return;
    const id = window.setInterval(() => {
      onStride();
    }, 2200);
    return () => window.clearInterval(id);
  }, [autoStroll, activeEncounter, onStride]);

  // Smooth parallax offsets derived from walkSteps (compositor transforms only)
  const farHillShift = -((walkSteps * 18) % 240);
  const midHillShift = -((walkSteps * 34) % 240);
  const foregroundShift = -((walkSteps * 56) % 240);
  const strideBob = walkSteps % 2 === 0 ? 0 : -4;
  const ridgeSlopeY = Math.round(Math.sin(walkSteps * 0.7) * 8);

  const encounterSpeaker = activeEncounter?.speakerId
    ? allCompanions.find((c) => c.id === activeEncounter.speakerId) ?? null
    : null;

  return (
    <div className="space-y-4">
      <section className="overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#faf5ea] shadow-sm">
        {/* Animated Ink-Wash Moving Mountain Ridge Viewport */}
        <div className="relative h-56 w-full overflow-hidden bg-gradient-to-b from-[#f3ead8] via-[#e7dcc5] to-[#d6c6a6] sm:h-64">
          {/* Subtle Sun / Moon Halo + Drifting Cloud Wisps */}
          <div
            className="pointer-events-none absolute right-10 top-6 h-16 w-16 rounded-full opacity-75"
            style={{
              background:
                "radial-gradient(circle, rgba(232,185,84,0.65) 0%, rgba(232,185,84,0.12) 60%, transparent 75%)",
            }}
          />
          <svg
            viewBox="0 0 400 80"
            preserveAspectRatio="none"
            className="anim-mist pointer-events-none absolute inset-x-0 top-4 h-20 w-full opacity-45"
            aria-hidden="true"
          >
            <ellipse cx="95" cy="30" rx="58" ry="10" fill="#faf5ea" />
            <ellipse cx="265" cy="22" rx="72" ry="12" fill="#faf5ea" />
          </svg>

          {/* Far Mountain Silhouette Layer */}
          <svg
            aria-hidden="true"
            viewBox="0 0 960 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-full w-[160%] transition-transform duration-700 ease-out"
            style={{ transform: `translateX(${farHillShift}px)` }}
          >
            <path
              d="M0,165 Q90,95 190,140 T390,115 T580,145 T770,105 T960,140 L960,220 L0,220 Z"
              fill="#c5b89e"
              opacity="0.55"
            />
          </svg>

          {/* Mid-Ridge Mist & Distant Pagoda Pavilion */}
          <svg
            aria-hidden="true"
            viewBox="0 0 960 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-full w-[160%] transition-transform duration-700 ease-out"
            style={{ transform: `translateX(${midHillShift}px)` }}
          >
            <path
              d="M0,180 Q130,115 260,152 T520,130 T780,158 T960,132 L960,220 L0,220 Z"
              fill="#9c937f"
              opacity="0.6"
            />
            {/* Pagoda silhouettes along the ridge */}
            <g transform="translate(245, 114)" fill="#5c5243" opacity="0.65">
              <polygon points="0,18 28,18 14,6" />
              <rect x="6" y="18" width="16" height="14" />
              <polygon points="-4,10 32,10 14,0" />
            </g>
            <g transform="translate(690, 120)" fill="#5c5243" opacity="0.55">
              <polygon points="0,16 24,16 12,5" />
              <rect x="5" y="16" width="14" height="12" />
            </g>
          </svg>

          {/* Foreground Rolling Hill & Stone Trail */}
          <svg
            aria-hidden="true"
            viewBox="0 0 960 220"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 left-0 h-full w-[160%] transition-transform duration-700 ease-out"
            style={{ transform: `translateX(${foregroundShift}px)` }}
          >
            <path
              d="M0,185 Q120,150 240,175 T480,165 T720,182 T960,168 L960,220 L0,220 Z"
              fill="#5d5848"
            />
            <path
              d="M0,192 Q120,160 240,183 T480,174 T720,189 T960,177"
              fill="none"
              stroke="#dfd2b8"
              strokeWidth="4"
              strokeDasharray="10 8"
              opacity="0.7"
            />
            {/* Pine silhouettes & lanterns */}
            {[95, 290, 440, 610, 815].map((x, idx) => (
              <g key={x} transform={`translate(${x}, ${idx % 2 === 0 ? 142 : 148})`}>
                <rect x="6" y="18" width="4" height="16" fill="#2c261f" />
                <polygon points="8,0 -2,16 18,16" fill="#2d4c3e" />
                <polygon points="8,8 -4,22 20,22" fill="#233d31" />
              </g>
            ))}
          </svg>

          {/* Top Left Crest Status */}
          <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
            <div className="rounded-lg border border-[#c9b99c]/80 bg-[#faf5ea]/90 px-3 py-1.5 backdrop-blur-sm">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#221d18]">
                <Compass className="h-3.5 w-3.5 text-[#1b7a58]" />
                <span>Cloudpeak Spirit Walk</span>
              </div>
              <p className="font-mono text-[11px] tabular-nums text-[#5c5243]">
                Crest Distance: {walkSteps} li{" "}
                {autoStroll && !activeEncounter ? "· Auto-Strolling" : ""}
              </p>
            </div>

            {storyBeatTitle && (
              <div className="hidden max-w-[260px] rounded-lg border border-[#c9b99c]/80 bg-[#faf5ea]/90 px-3 py-1.5 text-right backdrop-blur-sm sm:block">
                <p className="truncate text-[11px] font-semibold text-[#a46a10]">
                  Thread: {storyBeatTitle}
                </p>
                {storyObjectiveLabel && (
                  <p className="truncate text-[10px] text-[#5c5243]">
                    {storyObjectiveLabel}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Walking Cultivators on the Trail */}
          <div
            className="absolute bottom-7 left-1/2 flex -translate-x-1/2 items-end gap-3 transition-transform duration-500 ease-out"
            style={{
              transform: `translate(-50%, ${strideBob + ridgeSlopeY}px)`,
            }}
          >
            {partyCompanions.slice(0, 2).map((comp) => (
              <div key={comp.id} className="flex flex-col items-center">
                <DaoImg
                  src={comp.portraitUrl}
                  alt={comp.name}
                  className="h-10 w-10 rounded-full border-2 border-[#e4dac4] object-cover object-top shadow-md"
                />
                <span className="mt-0.5 rounded bg-[#1f1a15]/80 px-1.5 py-0.5 text-[9px] font-semibold text-[#faf5ea]">
                  {comp.name}
                </span>
              </div>
            ))}

            <div data-reward-origin="spirit-walk" className="flex flex-col items-center">
              <div className="relative">
                <DaoImg
                  src={getProtagonistPortraitUrl(protagonistCostume.id, protagonistPoseId)}
                  alt={protagonistName}
                  className="h-14 w-14 rounded-full border-2 border-[#e8b954] object-cover object-top shadow-lg"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-[#faf5ea] bg-[#1b7a58] text-white"
                >
                  <Footprints className="h-3 w-3" />
                </span>
              </div>
              <span className="mt-1 rounded bg-[#221d18]/90 px-2 py-0.5 text-[10px] font-semibold text-[#f9efdc]">
                {protagonistName}
              </span>
            </div>
          </div>
        </div>

        {/* Trail Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e4dac4] bg-[#faf5ea] p-4">
          <p className="max-w-md text-xs leading-relaxed text-[#5c5243]">
            Roam Cloudpeak's mist-veiled ridges to gather ambient Qi, unearth wild ore &amp; herbs, decipher ancient steles, and cross paths with traveling companions.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setAutoStroll((prev) => !prev)}
              className={`flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                autoStroll
                  ? "btn-fate-mystic border-[#593b8b] bg-[#593b8b] text-white hover:bg-[#472e70]"
                  : "btn-amber-sheen border-[#c9b99c] bg-[#f1e9d7] text-[#221d18] hover:border-[#a46a10]"
              }`}
            >
              {autoStroll ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause Auto-Stroll</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 text-[#593b8b]" />
                  <span>Auto-Stroll Ridge</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={Boolean(activeEncounter)}
              onClick={onStride}
              className="btn-jade-sheen flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Stride Forward</span>
            </button>
          </div>
        </div>
      </section>

      {/* Active Ridge Encounter Card */}
      {activeEncounter && (
        <section className="anim-panel-enter rounded-xl border border-[#c9b99c] bg-[#faf5ea] p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
            {encounterSpeaker && (
              <DaoImg
                src={encounterSpeaker.portraitUrl}
                alt={encounterSpeaker.name}
                className="h-16 w-16 shrink-0 rounded-xl border border-[#c9b99c] object-cover object-top"
              />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#593b8b]">
                {activeEncounter.subtitle}
              </p>
              <h4
                className="mt-0.5 text-base font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {activeEncounter.title}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#383028]">
                {activeEncounter.text}
              </p>
            </div>
          </div>

          <div className="mt-3 space-y-2 rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#a46a10]">
              Choose Your Action on the Ridge:
            </p>
            {activeEncounter.choices.map((ch, idx) => {
              const toneTag =
                ch.tone === "right"
                  ? { label: "Immortal", cls: "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]" }
                  : ch.tone === "demon"
                  ? { label: "Sovereign", cls: "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]" }
                  : { label: "Pragmatic", cls: "border-[#d9b97e] bg-[#f9efdc] text-[#7c4d08]" };
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onResolveEncounter(idx)}
                  className="dao-dialogue-choice group flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-xl px-3.5 py-2 text-left text-xs font-semibold text-[#221d18]"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#a46a10]/50 bg-[#f9efdc] font-mono text-[11px] font-bold text-[#7c4d08] group-hover:bg-[#a46a10] group-hover:text-[#faf5ea]">
                      {idx + 1}
                    </span>
                    <span className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${toneTag.cls}`}>
                      {toneTag.label}
                    </span>
                    <span className="leading-snug text-[#221d18]">{ch.label}</span>
                  </span>
                  <span className="shrink-0 font-mono text-sm font-bold text-[#a46a10] transition-transform group-hover:translate-x-0.5">
                    ▸
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
