import React, { useEffect, useState } from "react";
import { Footprints, Pause, Play } from "lucide-react";
import { getProtagonistPortraitUrl } from "../data/gameData";
import { Companion, CostumeDef, ProtagonistPoseId, SpiritWalkEncounter } from "../types/game";
import { DaoImg } from "./DaoImg";
import { Button, InkIcon, Panel, Seal } from "./ui";
import { ChoiceList } from "./cultivate/ChoiceList";

const KIND_GLYPH: Record<SpiritWalkEncounter["kind"], string> = {
  companion: "友",
  stele: "碑",
  forage: "草",
  skirmish: "戰",
  omen: "兆",
};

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
    <div className="space-y-3">
      <Panel padding="none" animate>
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
            <ellipse cx="95" cy="30" rx="58" ry="10" fill="#fbfaf6" />
            <ellipse cx="265" cy="22" rx="72" ry="12" fill="#fbfaf6" />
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
            <g transform="translate(245, 114)" fill="#55555c" opacity="0.65">
              <polygon points="0,18 28,18 14,6" />
              <rect x="6" y="18" width="16" height="14" />
              <polygon points="-4,10 32,10 14,0" />
            </g>
            <g transform="translate(690, 120)" fill="#55555c" opacity="0.55">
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

          {/* Distance plaque */}
          <div className="absolute left-3 top-3 rounded-md bg-paper-2/90 px-2.5 py-1 shadow-[0_0_0_1px_var(--thread)]">
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink-3">Cloudpeak ridge</p>
            <p className="text-[13px] font-bold tabular-nums text-ink">
              {walkSteps.toLocaleString()} li
              {autoStroll && !activeEncounter && (
                <span className="ml-1.5 text-[11px] font-semibold text-jade">· strolling</span>
              )}
            </p>
          </div>
          {storyBeatTitle && (
            <div className="absolute right-3 top-3 hidden max-w-[260px] rounded-md bg-paper-2/90 px-2.5 py-1 text-right shadow-[0_0_0_1px_var(--thread)] sm:block">
              <p className="truncate text-[11px] font-semibold text-gold">Thread: {storyBeatTitle}</p>
              {storyObjectiveLabel && <p className="truncate text-[10.5px] text-ink-3">{storyObjectiveLabel}</p>}
            </div>
          )}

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
                <span className="dao-ink-plaque mt-0.5 rounded-full px-1.5 py-0.5 text-[9px] font-semibold text-[#fbfaf6]">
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
                  className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border border-[#fbfaf6] bg-[#1b7a58] text-white"
                >
                  <Footprints className="h-3 w-3" />
                </span>
              </div>
              <span className="dao-ink-plaque mt-1 rounded-full px-2 py-0.5 text-[10px] font-semibold text-[#f6f3ec]">
                {protagonistName}
              </span>
            </div>
          </div>
        </div>

        {/* Trail controls: one main action (Stride), auto-stroll toggle beside it */}
        <div className="flex items-center gap-2.5 p-3.5">
          <Button
            variant="primary"
            size="lg"
            className="flex-1"
            disabled={Boolean(activeEncounter)}
            onClick={onStride}
            icon={<Footprints className="h-[18px] w-[18px]" />}
          >
            Stride Forward
          </Button>
          <Button
            variant={autoStroll ? "jade" : "ghost"}
            size="lg"
            aria-pressed={autoStroll}
            onClick={() => setAutoStroll((prev) => !prev)}
            icon={autoStroll ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          >
            {autoStroll ? "Pause" : "Auto"}
          </Button>
        </div>
        <details className="group border-t border-[color:var(--hairline)] px-3.5 text-[12.5px] text-ink-2">
          <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center justify-between font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
            About the Spirit Walk
            <InkIcon name="chevronRight" size={14} className="text-ink-3 transition-transform group-open:rotate-90" />
          </summary>
          <p className="pb-3 leading-relaxed text-ink-3">
            Roam Cloudpeak&apos;s misty ridges to gather Qi, find wild ore and herbs, read ancient steles and meet
            travelling companions. Auto strolls one stride every couple of seconds.
          </p>
        </details>
      </Panel>

      {/* Active ridge encounter */}
      {activeEncounter && (
        <Panel animate aria-label="Ridge encounter">
          <div className="flex items-start gap-3">
            {encounterSpeaker ? (
              <DaoImg
                src={encounterSpeaker.portraitUrl}
                alt={encounterSpeaker.name}
                className="h-14 w-14 shrink-0 rounded-md object-cover object-top shadow-[0_0_0_1px_var(--thread)]"
              />
            ) : (
              <Seal glyph={KIND_GLYPH[activeEncounter.kind] ?? "遇"} tone="ink" size={40} stamp />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-vermilion">{activeEncounter.subtitle}</p>
              <h3 className="font-heading text-[16px] font-bold leading-snug text-ink">{activeEncounter.title}</h3>
            </div>
          </div>
          <p className="mt-2 text-[13px] leading-relaxed text-ink-2">{activeEncounter.text}</p>
          <ChoiceList
            className="mt-3"
            rowAttr="data-walk-choice"
            choices={activeEncounter.choices.map((c) => ({ label: c.label, tone: c.tone }))}
            onChoose={onResolveEncounter}
          />
        </Panel>
      )}
    </div>
  );
};
