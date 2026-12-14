import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { formatNum } from "../utils/formatNum";
import { Footprints, Pause, Play } from "lucide-react";
import { getProtagonistPortraitUrl } from "../data/gameData";
import { Companion, CostumeDef, ProtagonistPoseId, SpiritWalkEncounter } from "../types/game";
import { DaoImg } from "./DaoImg";
import { ArtSeal, Button, InkIcon, Panel, Seal } from "./ui";
import { ChoiceList } from "./cultivate/ChoiceList";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import { ChoicePicker } from "./ui/ChoicePicker";
import { Portrait } from "./companions/shared";
import { artFor } from "../data/artRegistry";
import { personalize } from "../game/playerName";
import { smallArt } from "../utils/smallArt";
import { GLIDE_MS, InkLandscape, SCENE_H, pathY } from "./walk/InkLandscape";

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
  /** Who walks the ridge with you (a companion id), and choosing them. */
  walkWith?: string;
  onSetWalkWith: (companionId: string | null) => void;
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
  walkWith,
  onSetWalkWith,
}) => {
  const [autoStroll, setAutoStroll] = useState(false);
  // The latest stride, read by the timer: the parent passes a new function on every game tick (each second), and a
  // timer restarted with it never reached its 2.2 s, so Auto did nothing.
  const stride = useRef(onStride);
  stride.current = onStride;

  useEffect(() => {
    if (!autoStroll || activeEncounter) return;
    const id = window.setInterval(() => stride.current(), 2200);
    return () => window.clearInterval(id);
  }, [autoStroll, activeEncounter]);

  // Measured scene width: the tiled ink layers cover it and the walkers sit on the path.
  const sceneRef = useRef<HTMLDivElement>(null);
  const [sceneW, setSceneW] = useState(360);
  useLayoutEffect(() => {
    const el = sceneRef.current;
    if (!el) return;
    const measure = () => setSceneW(Math.max(1, Math.round(el.clientWidth)));
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const strideBob = walkSteps % 2 === 0 ? 0 : -3;

  const encounterSpeaker = activeEncounter?.speakerId
    ? allCompanions.find((c) => c.id === activeEncounter.speakerId) ?? null
    : null;

  // The one walking beside you (in place of the party's small dots), and everyone you could take.
  const mate = walkWith ? allCompanions.find((c) => c.id === walkWith && c.recruited) : undefined;
  const sect = allCompanions.filter((c) => c.recruited);
  // A painted moment (one of hers) opens full screen as it comes; closing it leaves it waiting below.
  const momentArt = activeEncounter?.art ? artFor(activeEncounter.art.category, activeEncounter.art.id, "mid") : undefined;
  const momentWide = Boolean(activeEncounter?.art?.wide);
  const [momentOpen, setMomentOpen] = useState(false);
  useEffect(() => {
    setMomentOpen(Boolean(momentArt));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeEncounter?.id]);

  return (
    <div className="space-y-4">
      <Panel padding="none" animate>
        {/* Shan-shui ink-wash ridge: parallax layers glide one stride at a time */}
        <div ref={sceneRef} className="relative w-full overflow-hidden" style={{ height: SCENE_H, background: "#f2f0ea" }}>
          <InkLandscape walkSteps={walkSteps} width={sceneW}>
            {(nearX, glide) => {
              const heroX = Math.round(sceneW * 0.47);
              const footAt = (sx: number) => Math.round(pathY(nearX + sx));
              const move = glide ? `transform ${GLIDE_MS}ms cubic-bezier(0.33, 0.02, 0.2, 1)` : "none";
              return (
                <>
                  {/* Encounter waiting further along the path */}
                  {activeEncounter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0"
                      style={{ transform: `translate3d(${heroX + 62}px, ${footAt(heroX + 62) - 34}px, 0) translateX(-50%)`, transition: move }}
                    >
                      <div className="anim-float flex flex-col items-center">
                        <ArtSeal category="encounters" id={activeEncounter.kind} glyph={KIND_GLYPH[activeEncounter.kind] ?? "遇"} tone="vermilion" size={24} stamp="moment" />
                        <span className="mt-0.5 block h-3 w-px bg-[#15151a]/60" />
                      </div>
                    </div>
                  )}

                  {/* The one you chose walks a step behind you */}
                  {mate && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0"
                      style={{ transform: `translate3d(${heroX - 58}px, ${footAt(heroX - 58) - 42 - strideBob}px, 0) translateX(-50%)`, transition: move }}
                    >
                      <DaoImg
                        src={smallArt(mate.portraitUrl) ?? mate.portraitUrl}
                        alt=""
                        className="h-10 w-10 rounded-full object-cover object-top shadow-[0_0_0_1px_#d6bc7c,0_0_0_2.5px_#f8f7f3,0_0_0_3.5px_#15151a,0_3px_8px_rgba(21,21,26,0.4)]"
                      />
                    </div>
                  )}
                  {/* Otherwise the party follows as small ink-ringed dots */}
                  {(mate ? [] : partyCompanions).slice(0, 2).map((comp, idx) => {
                    const sx = heroX - 64 - idx * 30;
                    return (
                      <div
                        key={comp.id}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-0"
                        style={{
                          transform: `translate3d(${sx}px, ${footAt(sx) - 26 + (idx % 2 === 0 ? -strideBob : strideBob)}px, 0) translateX(-50%)`,
                          transition: move,
                        }}
                      >
                        <DaoImg
                          src={comp.portraitUrl}
                          alt=""
                          className="h-6 w-6 rounded-full object-cover object-top shadow-[0_0_0_1.5px_#f8f7f3,0_0_0_2.5px_#15151a,0_2px_4px_rgba(21,21,26,0.35)]"
                        />
                      </div>
                    );
                  })}

                  {/* The hero on the path: ink-framed medallion with a vermilion scarf */}
                  <div
                    className="pointer-events-none absolute left-0 top-0"
                    style={{ transform: `translate3d(${heroX}px, ${footAt(heroX) - 54 + strideBob}px, 0) translateX(-50%)`, transition: move }}
                  >
                    <div data-reward-origin="spirit-walk" className="flex flex-col items-center">
                      <div className="relative">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 40 26"
                          className="sw-scarf absolute -left-[22px] top-[26px] h-[20px] w-[32px]"
                        >
                          <path d="M40,6 C28,3 20,10 9,7 C5,6 2,8 0,11 C6,10 9,13 15,12 C24,11 30,9 40,11Z" fill="#a8322a" />
                          <path d="M38,10 C29,12 23,18 12,20 C8,21 5,24 3,26 C9,23 13,25 18,23 C27,20 32,15 39,14Z" fill="#8f2a23" />
                          <path d="M40,6 C28,3 20,10 9,7" fill="none" stroke="#15151a" strokeWidth="0.6" opacity="0.5" />
                        </svg>
                        <DaoImg
                          src={getProtagonistPortraitUrl(protagonistCostume.id, protagonistPoseId)}
                          alt={protagonistName}
                          className="relative h-[52px] w-[52px] rounded-full object-cover object-top shadow-[0_0_0_1px_#d6bc7c,0_0_0_3px_#f8f7f3,0_0_0_4.5px_#15151a,0_4px_10px_rgba(21,21,26,0.45)]"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-0.5 -right-1 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#a8322a] text-[#f8f7f3] shadow-[0_0_0_1.5px_#f8f7f3]"
                        >
                          <Footprints className="h-[11px] w-[11px]" />
                        </span>
                      </div>
                      <span className="mt-1.5 max-w-[120px] truncate rounded-[3px] bg-[#f8f7f3]/95 px-1.5 py-[1px] text-[10.5px] font-semibold leading-[15px] text-[#15151a] shadow-[0_0_0_1px_rgba(214,188,124,0.9),0_1px_3px_rgba(21,21,26,0.3)]">
                        {protagonistName}
                      </span>
                    </div>
                  </div>
                </>
              );
            }}
          </InkLandscape>

          {/* Distance plaque: paper slip with a gold hairline */}
          <div className="absolute left-3 top-3 rounded-[3px] bg-[#f8f7f3]/92 px-2.5 py-1.5 shadow-[0_0_0_1px_#d6bc7c,inset_0_0_0_2px_#f8f7f3,inset_0_0_0_2.5px_rgba(214,188,124,0.45),0_1px_4px_rgba(21,21,26,0.12)]">
            <p className="whitespace-nowrap text-[10.5px] font-semibold uppercase leading-[14px] tracking-[0.12em] text-[#43434b]">
              Cloudpeak ridge <span aria-hidden="true">·</span>{" "}
              <span className="font-bold normal-case tracking-normal tabular-nums text-[#15151a]">
                {formatNum(walkSteps)} li
              </span>
              {autoStroll && !activeEncounter && (
                <span className="ml-1.5 font-semibold normal-case tracking-normal text-jade">· strolling</span>
              )}
            </p>
          </div>
          {storyBeatTitle && (
            <div className="absolute right-3 top-3 hidden max-w-[260px] rounded-[3px] bg-[#f8f7f3]/92 px-2.5 py-1 text-right shadow-[0_0_0_1px_#d6bc7c,0_1px_4px_rgba(21,21,26,0.12)] sm:block">
              <p className="truncate text-[11px] font-semibold text-[#8a6d2c]">Thread: {storyBeatTitle}</p>
              {storyObjectiveLabel && <p className="truncate text-[10.5px] text-[#43434b]">{storyObjectiveLabel}</p>}
            </div>
          )}

          {/* Painter's inscription and seal */}
          <p
            aria-hidden="true"
            className="font-seal pointer-events-none absolute right-3.5 top-3 text-[13px] leading-[15px] text-[#15151a]/70 [writing-mode:vertical-rl] sm:hidden"
          >
            雲峰行旅
          </p>
          <Seal glyph="道" size={26} className="pointer-events-none absolute bottom-3 right-3" />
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
            onClick={() => {
              // The first stride at once, so the tap is answered; then one every couple of seconds.
              if (!autoStroll && !activeEncounter) onStride();
              setAutoStroll(!autoStroll);
            }}
            icon={autoStroll ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          >
            {autoStroll ? "Pause" : "Auto"}
          </Button>
        </div>
        {sect.length > 0 && (
          <div className="px-3.5 pb-3.5">
            <ChoicePicker
              label="Walking with"
              value={mate?.id ?? ""}
              onChange={(v) => onSetWalkWith(v || null)}
              options={[
                { value: "", label: "Alone", sub: "Walking with no one", icon: <Seal glyph="獨" size={32} /> },
                ...sect.map((c) => ({
                  value: c.id,
                  label: c.name,
                  sub: `${c.romanceStage ?? ""}${c.romanceStage ? " · " : ""}${c.gender === "male" ? "Brotherhood" : "Affection"} ${Math.round(c.affection)}`,
                  icon: <Portrait c={c} round className="h-8 w-8 border border-ink-2/30" />,
                })),
              ]}
            />
          </div>
        )}
        <details className="group border-t border-[color:var(--hairline)] px-3.5 text-[12.5px] text-ink-2">
          <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center justify-between font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
            About
            <InkIcon name="chevronRight" size={14} className="text-ink-3 transition-transform group-open:rotate-90" />
          </summary>
          <p className="pb-3 leading-relaxed text-ink-3">
            Qi each stride · an encounter every nine or so · rewards grow with your realm · take a companion: half the encounters are with them, closer as you grow closer · Auto strides every couple of seconds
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
              <ArtSeal category="encounters" id={activeEncounter.kind} glyph={KIND_GLYPH[activeEncounter.kind] ?? "遇"} tone="ink" size={40} stamp="moment" />
            )}
            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-vermilion">{activeEncounter.subtitle}</p>
              <h3 className="font-heading text-[16px] font-bold leading-snug text-ink">{activeEncounter.title}</h3>
            </div>
          </div>
          {momentArt && (
            <button
              type="button"
              onClick={() => setMomentOpen(true)}
              aria-label="Look again"
              className="pressable mt-3 block w-full overflow-hidden rounded-md shadow-[0_0_0_1px_var(--thread)]"
            >
              <img src={momentArt} alt="" decoding="async" className={`${momentWide ? "aspect-video" : "aspect-[4/3]"} w-full object-cover object-top`} />
            </button>
          )}
          <p className="mt-2 text-[13px] leading-relaxed text-ink-2">{personalize(activeEncounter.text)}</p>
          <ChoiceList
            className="mt-3"
            rowAttr="data-walk-choice"
            choices={activeEncounter.choices.map((c) => ({ label: personalize(c.label), tone: c.tone }))}
            onChoose={onResolveEncounter}
          />
        </Panel>
      )}

      {/* A painted moment with her: full screen, like every story moment that shows a painting. */}
      {activeEncounter && momentArt && (
        <ParchmentDialog
          open={momentOpen}
          onClose={() => setMomentOpen(false)}
          fullscreen
          z={56}
          closeLabel="Close"
          title={activeEncounter.title}
          subtitle={activeEncounter.subtitle}
          leading={
            encounterSpeaker ? (
              <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
                <DaoImg src={smallArt(encounterSpeaker.portraitUrl) ?? encounterSpeaker.portraitUrl} alt={encounterSpeaker.name} className="h-full w-full object-cover object-top" />
              </span>
            ) : undefined
          }
          hero={
            <div className={`relative overflow-hidden ${momentWide ? "aspect-video" : "h-[56dvh]"}`}>
              <img src={momentArt} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover object-top" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
            </div>
          }
        >
          <p className="text-[13.5px] leading-relaxed text-ink">{personalize(activeEncounter.text)}</p>
          <ChoiceList
            className="mt-3"
            rowAttr="data-walk-moment-choice"
            choices={activeEncounter.choices.map((c) => ({ label: personalize(c.label), tone: c.tone }))}
            onChoose={(i) => {
              setMomentOpen(false);
              onResolveEncounter(i);
            }}
          />
        </ParchmentDialog>
      )}
    </div>
  );
};
