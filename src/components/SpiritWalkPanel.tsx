import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { formatNum } from "../utils/formatNum";
import { keepInView } from "../utils/pageScroll";
import { revealSpan } from "../utils/reveal";
import { Footprints, Pause, Play } from "lucide-react";
import { getProtagonistPortraitUrl } from "../data/gameData";
import { Companion, CostumeDef, GameState, ProtagonistPoseId, SpiritWalkEncounter, WalkDigest, WalkMood } from "../types/game";
import { journeyRoads, roadJournal, steleKey, TOGETHER_MILESTONES } from "../game/walkEngine";
import { ROAD_MASTERY_TUNING, roadBonuses, roadProgress, walkRank } from "../game/walkMastery";
import { walkScenes, type WalkScene } from "../data/walkMoments";
import { routeFor } from "../data/walkRoutes";
import { ZONES } from "../data/martial/zones";
import { SpoilChips } from "./world/SpoilsCard";
import { ProgressBar } from "./ui";
import { DaoImg } from "./DaoImg";
import { ArtReveal, NewArtMark } from "./ArtReveal";
import { isNewArt } from "../game/artSeen";
import { ArtSeal, Button, InkIcon, Panel, Seal } from "./ui";
import { ChoiceList } from "./cultivate/ChoiceList";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import { Segmented } from "./ui/Segmented";
import { ChoicePicker } from "./ui/ChoicePicker";
import { Portrait } from "./companions/shared";
import { artFor } from "../data/artRegistry";
import { personalize } from "../game/playerName";
import { sceneText } from "./ui/SceneText";
import { smallArt } from "../utils/smallArt";
import { thumbFor } from "../data/artRegistry";
import { GLIDE_MS, InkLandscape, SCENE_H, pathY } from "./walk/InkLandscape";

/** A 52 px medal: the portrait's tile copy, not the 1200 px painting. */
const heroMedal = (url: string) => thumbFor(smallArt(url) ?? url);

const KIND_GLYPH: Record<SpiritWalkEncounter["kind"], string> = {
  companion: "友",
  stele: "碑",
  forage: "草",
  skirmish: "戰",
  omen: "兆",
  road: "路",
  beast: "獸",
  together: "伴",
  fork: "岐",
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
  /** One li; `auto`: on Auto (finds settle themselves, the walk goes on while a moment waits). */
  onStride: (auto?: boolean) => void;
  onResolveEncounter: (choiceIdx: number) => void;
  /** The Road digest looked at. */
  onReadDigest: () => void;
  /** A tale of the road answered (its id, the choice). */
  onResolveTale: (id: string, choiceIdx: number) => void;
  /** Which of their scenes come first (null: whatever the road brings). */
  onSetMood: (mood: WalkMood | null) => void;
  /** Who walks the ridge with you (a companion id), and choosing them. */
  walkWith?: string;
  onSetWalkWith: (companionId: string | null) => void;
  game: GameState;
  /** Set out for a region (its zone id), or turn back (null). */
  onStartJourney: (zoneId: string | null) => void;
  /** Walk while away (the one main activity), or stop. */
  onToggleWalkTask: () => void;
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
  game,
  onStartJourney,
  onToggleWalkTask,
  onReadDigest,
  onResolveTale,
  onSetMood,
}) => {
  const journey = game.walkJourney ?? null;
  const route = journey ? routeFor(journey.zoneId) : undefined;
  const journeyZone = journey ? ZONES.find((z) => z.id === journey.zoneId) : undefined;
  const roads = journeyRoads(game).filter((r) => r.open && r.route);
  const walkingAway = game.activeTask?.kind === "walk";
  const waiting = game.walkQueue?.length ?? 0;
  const together = game.walkTogether ?? {};
  const [autoStroll, setAutoStroll] = useState(false);
  // The latest stride, read by the timer: the parent passes a new function on every game tick (each second), and a
  // timer restarted with it never reached its 2.2 s, so Auto did nothing.
  const stride = useRef(onStride);
  stride.current = onStride;

  // Auto walks on while a moment waits to be read: finds settle themselves and go into the digest (owner, Dec 2026:
  // “not easy to just let it walk and come back”).
  useEffect(() => {
    if (!autoStroll) return;
    const id = window.setInterval(() => stride.current(true), 2200);
    return () => window.clearInterval(id);
  }, [autoStroll]);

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
  const momentCutout = Boolean(activeEncounter?.art?.cutout);
  // The original, kept in the Gallery once tapped and seen whole (ArtReveal).
  const momentFull = activeEncounter?.art ? artFor(activeEncounter.art.category, activeEncounter.art.id) : undefined;
  const [momentOpen, setMomentOpen] = useState(false);
  // The tale being read (kept while its window leaves).
  const [tale, setTale] = useState<SpiritWalkEncounter | null>(null);
  const [taleOpen, setTaleOpen] = useState(false);
  // A moment that stops the walk comes into view as it arrives (it used to wait below the road's records).
  const encounterRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!activeEncounter) return;
    const id = window.setTimeout(() => {
      const el = encounterRef.current;
      if (!el) return;
      keepInView(el, 12);
      // Below the screen: scroll just enough to show it, never past its own top.
      const r = el.getBoundingClientRect();
      revealSpan(el, r.top, r.bottom);
    }, 60);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeEncounter?.id]);
  useEffect(() => {
    setMomentOpen(Boolean(momentArt));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeEncounter?.id]);

  return (
    <div className="space-y-4">
      <Panel padding="none" animate>
        {/* Shan-shui ink-wash ridge: parallax layers glide one stride at a time */}
        <div ref={sceneRef} className="relative w-full overflow-hidden" style={{ height: SCENE_H, background: "#f2f0ea" }}>
          <InkLandscape walkSteps={walkSteps} width={sceneW} region={journey?.zoneId} progress={journey ? journey.li / Math.max(1, journey.length) : 0}>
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
                          src={smallArt(comp.portraitUrl) ?? comp.portraitUrl}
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
                          src={heroMedal(getProtagonistPortraitUrl(protagonistCostume.id, protagonistPoseId))}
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
              {route && journey ? route.road : "Cloudpeak ridge"} <span aria-hidden="true">·</span>{" "}
              <span className="font-bold normal-case tracking-normal tabular-nums text-[#15151a]">
                {journey ? `${formatNum(journey.li)} / ${formatNum(journey.length)} li` : `${formatNum(walkSteps)} li`}
              </span>
              {activeEncounter ? (
                <span className="ml-1.5 font-semibold normal-case tracking-normal text-vermilion">· a moment</span>
              ) : (
                autoStroll && <span className="ml-1.5 font-semibold normal-case tracking-normal text-jade">· strolling</span>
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
        </div>

        {/* The walk's controls stay: by hand a moment stops you until it is read; on Auto the road goes on. */}
        <div className="flex items-center gap-2.5 p-3.5">
          <Button
            variant="primary"
            size="lg"
            className="flex-1"
            onClick={() => onStride()}
            disabled={Boolean(activeEncounter)}
            icon={<Footprints className="h-[18px] w-[18px]" />}
          >
            {activeEncounter ? "A moment waits" : "Stride Forward"}
          </Button>
          <Button
            variant={autoStroll ? "jade" : "ghost"}
            size="lg"
            aria-pressed={autoStroll}
            onClick={() => {
              // The first stride at once, so the tap is answered; then one every couple of seconds.
              if (!autoStroll) onStride(true);
              setAutoStroll(!autoStroll);
            }}
            icon={autoStroll ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          >
            {autoStroll ? "Pause" : "Auto"}
          </Button>
        </div>
        {activeEncounter && (
          <section ref={encounterRef} aria-label="Ridge encounter" className="anim-fade border-y border-ink-2/15 p-4">

          <div className="flex items-start gap-3">
            {encounterSpeaker ? (
              <DaoImg
                src={smallArt(encounterSpeaker.portraitUrl) ?? encounterSpeaker.portraitUrl}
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
              className="pressable relative mt-3 block w-full overflow-hidden rounded-md shadow-[0_0_0_1px_var(--thread)]"
            >
              <img
                src={momentArt}
                alt=""
                decoding="async"
                className={`${momentWide ? "aspect-video" : "aspect-[4/3]"} w-full ${momentCutout ? "bg-paper-3 object-contain p-2" : "object-cover object-top"}`}
              />
              {isNewArt(momentFull) && <NewArtMark />}
            </button>
          )}
          {activeEncounter.inscription && <Inscription text={activeEncounter.inscription} />}
          <EncounterText text={activeEncounter.text} className="mt-2 text-[13px] leading-relaxed text-ink-2" />
          {activeEncounter.spoils && <RoadSpoils spoils={activeEncounter.spoils} />}
          {activeEncounter.keepsake && activeEncounter.withId && <RoadGift id={activeEncounter.withId} gift={activeEncounter.keepsake} />}
          <EncounterChoices ev={activeEncounter} rowAttr="data-walk-choice" onChoose={onResolveEncounter} />
          {waiting > 0 && <p className="mt-2 text-[11.5px] text-ink-3">{waiting} more waiting on the road</p>}
          </section>
        )}
        <RoadTales
          tales={game.walkTales ?? []}
          allCompanions={allCompanions}
          onOpen={(e) => {
            setTale(e);
            setTaleOpen(true);
          }}
        />
        <RoadDigest digest={game.walkDigest} onRead={onReadDigest} />
        {journey && route && journeyZone && (
          <div className="px-3.5 pb-3.5">
            <JourneyBanner zoneId={journey.zoneId} road={route.road} place={journeyZone.name} li={journey.li} length={journey.length} fit={Boolean(journey.fit)} mateName={journey.mate ? allCompanions.find((c) => c.id === journey.mate)?.name : undefined} onTurnBack={() => onStartJourney(null)} />
          </div>
        )}
        {!journey && roads.length > 0 && (
          <div className="px-3.5 pb-3.5">
            <ChoicePicker
              label="The road"
              value=""
              onChange={(v) => v && onStartJourney(v)}
              options={[
                { value: "", label: "Cloudpeak ridge", sub: "No road · the ridge", icon: <Seal glyph="峰" size={32} /> },
                ...roads.map((r) => ({
                  value: r.zone.id,
                  label: r.route!.road,
                  sub: `${r.zone.name} · ${r.length} li${r.arrivals ? ` · reached ×${r.arrivals}` : " · new"}`,
                  icon: <RegionThumb zoneId={r.zone.id} />,
                })),
              ]}
            />
          </div>
        )}
        {sect.length > 0 && (
          <div className="px-3.5 pb-3.5">
            <ChoicePicker
              label="Walking with"
              value={mate?.id ?? ""}
              onChange={(v) => onSetWalkWith(v || null)}
              options={[
                { value: "", label: "Alone", sub: "Walking with no one", icon: <Seal glyph="獨" size={32} /> },
                ...[...sect]
                  // The one beside you, then your favourite, then by the li you have walked together.
                  .sort(
                    (a, b) =>
                      Number(b.id === mate?.id) - Number(a.id === mate?.id) ||
                      Number(b.id === game.favoriteCompanionId) - Number(a.id === game.favoriteCompanionId) ||
                      (together[b.id] ?? 0) - (together[a.id] ?? 0) ||
                      b.affection - a.affection
                  )
                  .map((c) => ({
                  value: c.id,
                  label: c.name,
                  sub: `${c.romanceStage ?? ""}${c.romanceStage ? " · " : ""}${c.gender === "male" ? "Brotherhood" : "Affection"} ${Math.round(c.affection)}${together[c.id] ? ` · ${formatNum(together[c.id])} li together` : ""}`,
                  icon: <Portrait c={c} round className="h-8 w-8 border border-ink-2/30" />,
                })),
              ]}
            />
          </div>
        )}
        {mate && <WalkScenes game={game} mate={mate} onSetMood={onSetMood} />}
        <div className="px-3.5 pb-3.5">
          <Button variant={walkingAway ? "jade" : "ghost"} className="w-full" aria-pressed={walkingAway} onClick={onToggleWalkTask} icon={<Footprints className="h-4 w-4" />}>
            {walkingAway
              ? "Walking while away · Stop"
              : game.activeTask?.kind === "hunt"
                ? "Walk while away · ends the hunt"
                : game.activeTask?.kind === "gather"
                  ? "Walk while away · ends gathering"
                  : "Walk while away"}
          </Button>
        </div>
        <RoadJournal game={game} allCompanions={allCompanions} />
      </Panel>


      {/* A painted moment with her, or a tale of the road: full screen, like every story moment. */}
      {activeEncounter && momentArt && (
        <MomentWindow
          ev={activeEncounter}
          open={momentOpen}
          allCompanions={allCompanions}
          onClose={() => setMomentOpen(false)}
          onChoose={(i) => {
            setMomentOpen(false);
            onResolveEncounter(i);
          }}
        />
      )}
      {tale && (
        <MomentWindow
          ev={tale}
          open={taleOpen}
          allCompanions={allCompanions}
          onClose={() => setTaleOpen(false)}
          onChoose={(i) => {
            setTaleOpen(false);
            onResolveTale(tale.id, i);
          }}
        />
      )}
    </div>
  );
};

/** A moment on the road, full screen: its painting (if any), its words, its choices. */
const MomentWindow: React.FC<{
  ev: SpiritWalkEncounter;
  open: boolean;
  allCompanions: Companion[];
  onClose: () => void;
  onChoose: (i: number) => void;
}> = ({ ev, open, allCompanions, onClose, onChoose }) => {
  const speaker = ev.speakerId ? allCompanions.find((c) => c.id === ev.speakerId) : undefined;
  const art = ev.art ? artFor(ev.art.category, ev.art.id, "mid") : undefined;
  const full = ev.art ? artFor(ev.art.category, ev.art.id) : undefined;
  return (
    <ParchmentDialog
      open={open}
      onClose={onClose}
      fullscreen
      z={56}
      closeLabel="Close"
      title={ev.title}
      subtitle={ev.subtitle}
      leading={
        speaker ? (
          <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
            <DaoImg src={smallArt(speaker.portraitUrl) ?? speaker.portraitUrl} alt={speaker.name} className="h-full w-full object-cover object-top" />
          </span>
        ) : undefined
      }
      hero={
        art && (
          <div className={`relative overflow-hidden ${ev.art?.wide ? "aspect-video" : ev.art?.cutout ? "h-[44dvh] bg-paper-3" : "h-[56dvh]"}`}>
            <ArtReveal full={full ?? art} label={ev.title} className="absolute inset-0 h-full w-full">
              <img src={art} alt="" decoding="async" className={`absolute inset-0 h-full w-full ${ev.art?.cutout ? "object-contain p-4" : "object-cover object-top"}`} />
            </ArtReveal>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
          </div>
        )
      }
    >
      {ev.inscription && <Inscription text={ev.inscription} />}
      <EncounterText text={ev.text} className="mt-2 text-[13.5px] leading-relaxed text-ink" />
      {ev.spoils && <RoadSpoils spoils={ev.spoils} />}
      {ev.keepsake && ev.withId && <RoadGift id={ev.withId} gift={ev.keepsake} />}
      <EncounterChoices ev={ev} rowAttr="data-walk-moment-choice" onChoose={onChoose} />
    </ParchmentDialog>
  );
};

/** The choices of an encounter; at a fork, the two paths side by side. */
const EncounterChoices: React.FC<{ ev: SpiritWalkEncounter; rowAttr: string; onChoose: (i: number) => void }> = ({ ev, rowAttr, onChoose }) =>
  ev.kind === "fork" ? (
    <div className="mt-3 grid grid-cols-2 gap-2">
      {ev.choices.map((c, i) => (
        <button
          key={i}
          type="button"
          {...{ [rowAttr]: i }}
          onClick={() => onChoose(i)}
          className="pressable flex min-h-[112px] flex-col items-center justify-center gap-1.5 rounded-md bg-paper-3 px-3 py-3 text-center shadow-[0_0_0_1px_var(--thread)]"
        >
          <Seal glyph={i === 0 ? "左" : "右"} size={28} tone="gold" />
          <span className="font-heading text-[14px] font-bold leading-tight text-ink">{c.label}</span>
          <span className="text-[12px] italic leading-snug text-ink-2">{c.hint}</span>
        </button>
      ))}
    </div>
  ) : (
    <ChoiceList className="mt-3" rowAttr={rowAttr} choices={ev.choices.map((c) => ({ label: personalize(c.label), tone: c.tone }))} onChoose={onChoose} />
  );

/** The mood of the walk, each with how many of their scenes you have seen, and the scenes themselves in a fold. */
const WalkScenes: React.FC<{ game: GameState; mate: Companion; onSetMood: (m: WalkMood | null) => void }> = ({ game, mate, onSetMood }) => {
  const all = walkScenes(game, mate);
  const kinds = (["stories", "memories", "romance"] as const).filter((k) => all[k].length > 0);
  const seen = (k: WalkMood) => all[k].filter((x) => x.seen).length;
  const LABEL: Record<WalkMood, string> = { stories: "Stories", memories: "Memories", romance: "Romance" };
  const mood = game.walkMood && kinds.includes(game.walkMood) ? game.walkMood : "any";
  const total = kinds.reduce((n, k) => n + all[k].length, 0);
  const found = kinds.reduce((n, k) => n + seen(k), 0);
  // Romance reads as two lists: the hours in her everyday clothes, and those after her first night (owner, Dec 2026).
  const groups = kinds
    .flatMap((k) =>
      k === "romance"
        ? [
            { id: "romance", label: LABEL.romance, list: all.romance.filter((x) => !x.intimate) },
            { id: "intimate", label: "Intimate", list: all.romance.filter((x) => x.intimate) },
          ]
        : [{ id: k as string, label: LABEL[k], list: all[k] }]
    )
    .filter((g) => g.list.length > 0);
  return (
    <div className="px-3.5 pb-3.5">
      <Segmented<WalkMood | "any">
        label="The mood of the walk"
        value={mood}
        onChange={(m) => onSetMood(m === "any" ? null : m)}
        options={[
          { id: "any", label: "Surprise", sub: `${found}/${total}` },
          ...kinds.map((k) => ({ id: k, label: LABEL[k], sub: `${seen(k)}/${all[k].length}` })),
        ]}
      />
      <details className="group text-[12.5px] text-ink-2">
        <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center justify-between font-semibold [&::-webkit-details-marker]:hidden">
          <span>Scenes with {mate.name}</span>
          <InkIcon name="chevronRight" size={14} className="text-ink-3 transition-transform group-open:rotate-90" />
        </summary>
        <div className="space-y-4 pb-1">
          {groups.map((g) => (
            <SceneGroup key={`${mate.id}:${g.id}`} label={g.label} list={g.list} />
          ))}
        </div>
      </details>
    </div>
  );
};

/** One kind of scene: its count, its tiles, and the title of the seal you tapped. */
const SceneGroup: React.FC<{ label: string; list: WalkScene[] }> = ({ label, list }) => {
  const [named, setNamed] = useState<string | null>(null);
  const title = list.find((x) => x.key === named)?.title;
  return (
    <section>
      <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-3">
        {label} {list.filter((x) => x.seen).length}/{list.length}
      </p>
      <ul className="grid grid-cols-5 gap-2">
        {list.map((x) => (
          <li key={x.key}>
            <SceneTile scene={x} named={x.key === named} onName={() => setNamed((n) => (n === x.key ? null : x.key))} />
          </li>
        ))}
      </ul>
      <p aria-live="polite" className={title ? "mt-2 font-heading text-[14px] font-bold text-ink" : "sr-only"}>
        {title}
      </p>
    </section>
  );
};

/** One scene: its painting once seen (tap to see it whole), a seal that says its title if it has none, a dark tile until then. */
const SceneTile: React.FC<{ scene: WalkScene; named: boolean; onName: () => void }> = ({ scene, named, onName }) => {
  const full = scene.art ? artFor(scene.art.category, scene.art.id) : undefined;
  const box = "aspect-square w-full rounded-md";
  if (scene.seen && full)
    return (
      <ArtReveal full={full} label={scene.title ?? "See the painting whole"} className={`${box} shadow-[0_0_0_1px_var(--thread)]`}>
        <img src={thumbFor(full)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
      </ArtReveal>
    );
  if (scene.seen)
    return (
      <button
        type="button"
        data-scene-seal
        aria-label={scene.title ?? "Seen"}
        aria-pressed={named}
        onClick={onName}
        className={`pressable ${box} grid place-items-center bg-paper-3 ${named ? "shadow-[0_0_0_1.5px_var(--vermilion)]" : "shadow-[0_0_0_1px_var(--thread)]"}`}
      >
        <Seal glyph="伴" size={26} />
      </button>
    );
  const label = scene.opensAt !== undefined ? `Opens at ${scene.opensAt}` : scene.waiting ? "Waiting to be read" : "Not seen yet";
  return (
    <span role="img" aria-label={label} className={`${box} grid place-items-center bg-[#24252b] text-[12px] font-semibold tabular-nums text-[#d8d3c4] ${scene.waiting ? "shadow-[0_0_0_1.5px_var(--vermilion)]" : ""}`}>
      {scene.opensAt !== undefined ? `${scene.opensAt}♥` : scene.waiting ? "New" : "?"}
    </span>
  );
};

/** Tales of the road: moments that came on Auto or while away, to read whenever you like. */
const RoadTales: React.FC<{ tales: SpiritWalkEncounter[]; allCompanions: Companion[]; onOpen: (e: SpiritWalkEncounter) => void }> = ({ tales, allCompanions, onOpen }) => {
  if (!tales.length) return null;
  return (
    <details className="group border-t border-[color:var(--hairline)] px-3.5 text-[12.5px] text-ink-2">
      <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 font-semibold [&::-webkit-details-marker]:hidden">
        <span>Tales of the road</span>
        <span className="flex shrink-0 items-center gap-2">
          <span className="rounded-full bg-vermilion px-1.5 text-[10.5px] font-bold leading-[18px] text-[#f8f7f3]">{tales.length}</span>
          <InkIcon name="chevronRight" size={14} className="text-ink-3 transition-transform group-open:rotate-90" />
        </span>
      </summary>
      <ul className="space-y-2 pb-4">
        {tales.map((e) => {
          const url = e.art ? artFor(e.art.category, e.art.id) : undefined;
          const who = allCompanions.find((c) => c.id === (e.withId ?? e.speakerId));
          return (
            <li key={e.id}>
              <button type="button" data-walk-tale={e.id} onClick={() => onOpen(e)} className="pressable flex min-h-[56px] w-full items-center gap-3 rounded-md bg-paper-3 p-2 text-left shadow-[0_0_0_1px_var(--thread)]">
                {url ? (
                  <img src={thumbFor(url)} alt="" loading="lazy" decoding="async" className="h-11 w-16 shrink-0 rounded object-cover object-top" />
                ) : who ? (
                  <Portrait c={who} round className="h-10 w-10 shrink-0 border border-ink-2/30" />
                ) : (
                  <Seal glyph="友" size={36} />
                )}
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-heading text-[14px] font-bold text-ink">{e.title}</span>
                  <span className="block truncate text-[11.5px] text-ink-3">{e.subtitle}</span>
                </span>
                <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />
              </button>
            </li>
          );
        })}
      </ul>
    </details>
  );
};

/** Paragraphs of an encounter (the road's lore is written in more than one). */
const EncounterText: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <div className={`space-y-2 ${className ?? ""}`}>
    {personalize(text)
      .split(/\n\s*\n/)
      .map((para, i) => (
        <p key={i}>{sceneText(para)}</p>
      ))}
  </div>
);

/** Words carved in stone: a grey slab with the verse cut into it. */
const Inscription: React.FC<{ text: string }> = ({ text }) => (
  <figure className="mt-3 overflow-hidden rounded-md bg-[#5d5b57] px-4 py-4 text-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08),inset_0_2px_10px_rgba(0,0,0,0.35)] dark:bg-[#3a3936]">
    <span aria-hidden="true" className="font-seal mb-2 block text-[15px] leading-none text-[#ecebe6]/55">碑</span>
    {/* Written with “ / ” between the lines of the verse: each line cut on its own. */}
    <blockquote className="font-heading text-[14.5px] italic leading-relaxed text-[#ecebe6] [text-shadow:0_1px_0_rgba(0,0,0,0.6),0_-1px_0_rgba(255,255,255,0.12)]">
      {personalize(text)
        .split(/\s+\/\s+/)
        .map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
    </blockquote>
  </figure>
);

/** A journey's chest, as the spoils card shows it. */
const RoadSpoils: React.FC<{ spoils: NonNullable<SpiritWalkEncounter["spoils"]> }> = ({ spoils }) => (
  <div className="mt-3 rounded-md bg-paper-3 p-3 shadow-[0_0_0_1px_var(--thread)]">
    <p className="mb-2 text-[10.5px] font-bold uppercase tracking-[0.1em] text-gold">The road’s end</p>
    <SpoilChips
      stones={spoils.stones}
      resources={spoils.chest}
      gear={spoils.gear ? { name: spoils.gear.name, rarity: spoils.gear.rarity, slot: spoils.gear.slot, artKey: spoils.gear.recipeId } : null}
      extra={
        <>
          {spoils.insight ? <li className="rounded-full bg-jade/12 px-2.5 py-1 text-[12.5px] font-semibold text-jade">+{spoils.insight} Dao Insight</li> : null}
          {spoils.slip ? <li className="rounded-full bg-vermilion/10 px-2.5 py-1 text-[12.5px] font-semibold text-vermilion">A sealed slip</li> : null}
        </>
      }
    />
  </div>
);

/** A region's painting, small (the road picker). */
const RegionThumb: React.FC<{ zoneId: string }> = ({ zoneId }) => {
  const url = artFor("zones", zoneId, true);
  return url ? (
    <img src={url} alt="" decoding="async" className="h-8 w-12 rounded object-cover shadow-[0_0_0_1px_var(--thread)]" />
  ) : (
    <Seal glyph="路" size={32} />
  );
};

/** The road you are on: the region's painting, how far, the two waypoints. */
const JourneyBanner: React.FC<{
  zoneId: string;
  road: string;
  place: string;
  li: number;
  length: number;
  fit: boolean;
  mateName?: string;
  onTurnBack: () => void;
}> = ({ zoneId, road, place, li, length, fit, mateName, onTurnBack }) => {
  const url = artFor("zones", zoneId, "mid");
  return (
    <div className="overflow-hidden rounded-md shadow-[0_0_0_1px_var(--thread)]">
      <div className="relative h-24">
        {url && <img src={url} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" />}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-x-3 bottom-2 text-[#f8f7f3]">
          <p className="font-heading text-[15px] font-bold leading-tight [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]">{road}</p>
          <p className="text-[11px] opacity-90">
            To {place}
            {fit && mateName ? ` · ${mateName} knows this country` : ""}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3 bg-paper-3 px-3 py-2">
        <div className="relative flex-1">
          <ProgressBar value={li / Math.max(1, length)} size="sm" label={`${li} of ${length} li`} />
          {[1 / 3, 2 / 3].map((f) => (
            <span
              key={f}
              aria-hidden="true"
              className={`absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-paper-3 ${li / length >= f ? "bg-jade" : "bg-ink-3/50"}`}
              style={{ left: `${f * 100}%` }}
            />
          ))}
        </div>
        <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-ink-2">
          {formatNum(li)} / {formatNum(length)} li
        </span>
        <button type="button" onClick={onTurnBack} className="pressable shrink-0 text-[11.5px] font-semibold text-ink-3 underline-offset-2 hover:underline">
          Turn back
        </button>
      </div>
    </div>
  );
};

/** What settled itself on the road (Auto, walking while away): the newest first, what is new marked. */
const RoadDigest: React.FC<{ digest?: WalkDigest; onRead: () => void }> = ({ digest, onRead }) => {
  if (!digest?.entries.length) return null;
  const fresh = digest.entries.slice(0, digest.unread);
  const qi = fresh.reduce((n, e) => n + (e.qi ?? 0), 0);
  const stones = fresh.reduce((n, e) => n + (e.stones ?? 0), 0);
  return (
    <details
      className="group border-t border-[color:var(--hairline)] px-3.5 text-[12.5px] text-ink-2"
      onToggle={(e) => {
        if (e.currentTarget.open) onRead();
      }}
    >
      <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-2 font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 truncate">
          Along the road
          {digest.unread > 0 ? (
            <span className="font-normal text-ink-3">
              {" "}
              · {[qi && `+${formatNum(qi)} Qi`, stones && `+${formatNum(stones)} Stones`].filter(Boolean).join(" · ") || "new finds"}
            </span>
          ) : null}
        </span>
        <span className="flex shrink-0 items-center gap-2">
          {digest.unread > 0 && <span className="rounded-full bg-vermilion px-1.5 text-[10.5px] font-bold leading-[18px] text-[#f8f7f3]">{digest.unread}</span>}
          <InkIcon name="chevronRight" size={14} className="text-ink-3 transition-transform group-open:rotate-90" />
        </span>
      </summary>
      <ul className="space-y-3 pb-4">
        {digest.entries.map((e, i) => (
          <li key={`${e.at}_${i}`} className="flex items-start gap-2.5">
            <ArtSeal category="encounters" id={e.kind} glyph={KIND_GLYPH[e.kind] ?? "遇"} tone={i < digest.unread ? "vermilion" : "ink"} size={26} stamp="moment" />
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate font-semibold text-ink">{e.title}</span>
              </span>
              {e.gains && <span className="block text-[11.5px] font-semibold text-jade">{e.gains}</span>}
              <span className="mt-0.5 block text-[12px] leading-snug text-ink-2">
                <span className="text-ink-3">{e.did}. </span>
                {e.msg}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
};

/** The Road journal: steles read, creatures seen, regions reached, what they gave you. */
const RoadJournal: React.FC<{ game: GameState; allCompanions: Companion[] }> = ({ game, allCompanions }) => {
  const j = roadJournal(game);
  const finds = game.walkFinds ?? {};
  const read = new Set(finds.steles ?? []);
  const steles = ZONES.flatMap((z) => (routeFor(z.id)?.steles ?? []).map((s, i) => ({ key: steleKey(z.id, i), s, road: routeFor(z.id)!.road }))).filter((x) => read.has(x.key));
  const beasts = (finds.beasts ?? []).flatMap((id) => {
    for (const z of ZONES) {
      const m = [...z.monsters, ...(z.elite ? [z.elite] : [])].find((x) => x.id === id);
      if (m) return [m];
    }
    return [];
  });
  const together = Object.entries(game.walkTogether ?? {})
    .map(([id, li]) => ({ c: allCompanions.find((c) => c.id === id), li }))
    .filter((x) => x.c && x.li > 0)
    .sort((a, b) => b.li - a.li);
  const rank = walkRank(game.spiritWalkSteps ?? 0);
  const bonus = roadBonuses(game);
  const roads = ZONES.filter((z) => routeFor(z.id)).map((z) => ({ z, p: roadProgress(game, z.id) })).filter(({ z, p }) => p.arrived || p.steles || p.beasts || (finds.journeys?.[z.id] ?? 0));
  if (!j.steles && !j.beasts && !j.journeys && !together.length && !game.spiritWalkSteps) return null;
  return (
    <details className="group border-t border-[color:var(--hairline)] px-3.5 text-[12.5px] text-ink-2">
      <summary className="pressable flex min-h-[44px] cursor-pointer list-none items-center justify-between font-semibold text-ink-2 [&::-webkit-details-marker]:hidden">
        <span>
          Road journal{" "}
          <span className="font-normal text-ink-3">
            {/* Only what has been found is counted on the line: "碑 0/28 · 獸 0/126 · 路 0/14" met a first walk. */}
            {[
              j.steles ? `碑 ${j.steles}/${j.totalSteles}` : null,
              j.beasts ? `獸 ${j.beasts}/${j.totalBeasts}` : null,
              j.regions ? `路 ${j.regions}/${ZONES.length}` : null,
            ]
              .filter(Boolean)
              .map((t) => ` · ${t}`)
              .join("") || ` · ${formatNum(game.spiritWalkSteps ?? 0)} li`}
          </span>
        </span>
        <InkIcon name="chevronRight" size={14} className="text-ink-3 transition-transform group-open:rotate-90" />
      </summary>
      <div className="space-y-4 pb-4">
        <section className="rounded-md bg-paper-3 px-3 py-2.5 shadow-[0_0_0_1px_var(--thread)]">
          <p className="flex items-baseline justify-between gap-2">
            <span className="font-heading text-[14px] font-bold text-ink">{rank.name}</span>
            <span className="text-[11px] tabular-nums text-ink-3">{formatNum(game.spiritWalkSteps ?? 0)} li</span>
          </p>
          <p className="text-[11.5px] text-ink-2">
            Away · 1 li / {rank.msPerLi / 1000} s{rank.qi ? ` · +${Math.round(rank.qi * 100)}% Qi a stride` : ""}
            {rank.next ? ` · ${rank.next.name} at ${formatNum(rank.next.li)} li` : ""}
          </p>
          {rank.next && <ProgressBar className="mt-1.5" value={((game.spiritWalkSteps ?? 0) - rank.li) / (rank.next.li - rank.li)} size="sm" label={`${rank.name} to ${rank.next.name}`} />}
        </section>
        {roads.length > 0 && (
          <section>
            <p className="mb-1.5 flex items-baseline justify-between text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-3">
              <span>Roads mastered</span>
              <span className="normal-case tracking-normal">
                {bonus.roads}/{ZONES.filter((z) => routeFor(z.id)).length}
                {bonus.roads ? ` · +${(bonus.roads * ROAD_MASTERY_TUNING.qiPerRoad * 100).toFixed(1)}% Qi · +${Math.round(bonus.roads * ROAD_MASTERY_TUNING.gatherPerRoad * 100)}% gathering` : ""}
              </span>
            </p>
            <ul className="space-y-1.5">
              {roads.map(({ z, p }) => (
                <li key={z.id} className="flex items-center gap-2">
                  <RegionThumb zoneId={z.id} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[12px] font-semibold text-ink">{z.name}</span>
                    <span className="block text-[11px] tabular-nums text-ink-3">
                      路 {p.arrived ? "✓" : "–"} · 碑 {p.steles}/{p.totalSteles} · 獸 {p.beasts}/{p.totalBeasts}
                    </span>
                  </span>
                  {p.known && <Seal glyph="通" size={24} tone="gold" />}
                </li>
              ))}
            </ul>
          </section>
        )}
        {steles.length > 0 && (
          <section>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-3">Steles read</p>
            <ul className="space-y-1">
              {steles.map(({ key, s, road }) => (
                <li key={key}>
                  <details className="group/st">
                    <summary className="pressable flex min-h-[36px] cursor-pointer list-none items-center justify-between [&::-webkit-details-marker]:hidden">
                      <span className="font-semibold text-ink">{s.title}</span>
                      <span className="text-[11px] text-ink-3">{road}</span>
                    </summary>
                    <Inscription text={s.inscription} />
                    <p className="mt-2 text-[12.5px] leading-relaxed text-ink-2">{personalize(s.note)}</p>
                  </details>
                </li>
              ))}
            </ul>
          </section>
        )}
        {beasts.length > 0 && (
          <section>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-3">Seen on the road</p>
            <ul className="grid grid-cols-4 gap-2">
              {beasts.map((m) => {
                const url = artFor("creatures", m.id, true);
                return (
                  <li key={m.id} className="text-center">
                    <div className="aspect-square overflow-hidden rounded-md bg-paper-3 shadow-[0_0_0_1px_var(--thread)]">
                      {url ? <img src={url} alt="" decoding="async" className="h-full w-full object-contain" /> : <Seal glyph="獸" size={28} />}
                    </div>
                    <p className="mt-0.5 line-clamp-2 break-words text-[10.5px] leading-tight text-ink-3">{m.name}</p>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
        {together.length > 0 && (
          <section>
            <p className="mb-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-ink-3">Li together</p>
            <ul className="space-y-2">
              {together.map(({ c, li }) => {
                const gift = finds.keepsakes?.[c!.id];
                return (
                  <li key={c!.id} className="flex items-start gap-2.5">
                    <Portrait c={c!} round className="h-9 w-9 shrink-0 border border-ink-2/30" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="truncate font-semibold text-ink">{c!.name}</span>
                        <span className="shrink-0 text-[11px] tabular-nums text-ink-3">{formatNum(li)} li</span>
                      </span>
                      {gift ? (
                        <span className="mt-0.5 flex items-start gap-2 text-[11.5px] leading-snug text-ink-2">
                          {artFor("roadgifts", c!.id, true) && <img src={artFor("roadgifts", c!.id, true)} alt="" decoding="async" className="h-9 w-9 shrink-0 object-contain" />}
                          <span>
                          <span className="font-semibold text-gold">{gift.name}</span> · {personalize(gift.desc)}
                          </span>
                        </span>
                      ) : (
                        <span className="block text-[11px] text-ink-3">
                          {TOGETHER_MILESTONES.filter((m) => li >= m).length}/{TOGETHER_MILESTONES.length} scenes
                        </span>
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        )}
      </div>
    </details>
  );
};

/** What they give you at 1,000 li: its picture (roadgifts/<id>) once painted, its name and a line. */
const RoadGift: React.FC<{ id: string; gift: { name: string; desc: string } }> = ({ id, gift }) => {
  const url = artFor("roadgifts", id, true);
  return (
    <div className="mt-3 flex items-center gap-3 rounded-md bg-paper-3 p-3 shadow-[0_0_0_1px_var(--thread)]">
      {url ? <img src={url} alt="" decoding="async" className="h-16 w-16 shrink-0 object-contain" /> : <Seal glyph="贈" size={40} tone="gold" />}
      <span className="min-w-0">
        <span className="block text-[10.5px] font-bold uppercase tracking-[0.1em] text-gold">To mark the road</span>
        <span className="block font-heading text-[14px] font-bold text-ink">{gift.name}</span>
        <span className="block text-[12px] leading-snug text-ink-2">{personalize(gift.desc)}</span>
      </span>
    </div>
  );
};
