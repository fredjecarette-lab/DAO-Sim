import { StandingCard } from "./standing/StandingCard";
import { formatNum } from "../utils/formatNum";
import { spillPerHour } from "../game/qi";
import { scaleReward } from "../game/walkRewards";
import { subTabOpen } from "../game/storyUnlocks";
import { currentSeason } from "../game/seasons";
import { artFor } from "../data/artRegistry";
import { SeasonChip } from "./seasons/SeasonScenes";
import { SeasonWeather } from "./seasons/SeasonWeather";
import { bringToTop, scrollPageTop, settle } from "../utils/pageScroll";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSleek } from "../utils/uiStyle";
import { INSCRIPTION_TUNING, inscriptionBonus } from "../data/cultivation/inscriptions";
import { inscriptionCost, spendableLayerQi } from "../game/cultivationEngine";
import { realmStageLabel } from "../data/cultivation/names";
import { Compass, Lock, Sparkles } from "lucide-react";
import { REALMS, TECHNIQUES } from "../data/gameData";
import { MAIN_STORY_CHAPTERS } from "../data/storyQuests";
import { BREAKTHROUGH_PLACE, breakthroughReadiness } from "../data/breakthrough";
import { useGameNav } from "./shell/navContext";
import { CostumeDef, Encounter, GameState, IdleSkillId, Realm, WalkMood } from "../types/game";
import { Button, DaoWait, FadeSwitch, InkIcon, Panel, ProgressBar, QiBar, RibbonTabs, ribbonTapJustHappened, ScrollHeader, ArtSeal, Seal, SmoothCollapse, cx } from "./ui";
import { SpiritWalkPanel } from "./SpiritWalkPanel";
import { formatDuration } from "../data/timedActions";
import { DaoImg } from "./DaoImg";
import { StoryTile } from "./story/StoryTile";
import { ChoiceList } from "./cultivate/ChoiceList";
import { LayerRing } from "./cultivation/LayerRing";
import { PathView } from "./cultivation/PathView";
import { MeridiansView } from "./cultivation/MeridiansView";
import { BreakthroughNeedChips } from "./cultivation/BreakthroughNeeds";
import { SpotSheet } from "./cultivation/SpotSheet";
import { SeclusionScene } from "./cultivation/SeclusionScene";
import { SeclusionSheet } from "./cultivation/SeclusionSheet";
import { Portrait } from "./companions/shared";
import { flushSync } from "react-dom";
import { swapGlide } from "../utils/foldMotion";
import { formatQi, formatRate } from "./cultivation/format";
import { layerKey, layerLabel, layerProgress } from "../data/cultivation/layers";
import { getMeditationSpot } from "../data/skills/inner";
import { SpiritPetFigure } from "./skills/SpiritPetFigure";
import { spotDensity, spotElementLabel } from "../data/cultivation/spots";
import { CULTIVATION_TUNING } from "../data/cultivation/tuning";
import { absorbInfo, inSeclusion } from "../game/cultivationEngine";
import type { DeepCultivationActions } from "../hooks/useDeepCultivationActions";
import { aiReady } from "../ai/transport";
import { sceneText } from "./ui/SceneText";
import { personalize } from "../game/playerName";
import { smallArt } from "../utils/smallArt";

export const ABODE_IMAGE = "/src/assets/images/abode_meditation_cave_1794843100710.webp";

// The Dao Path (story, rumors, bond arcs) and daily mandates now live in the Dao Journal.
export type CultivateSubView = "abode" | "path" | "meridians" | "walk";
export const CULTIVATE_SUBVIEWS: CultivateSubView[] = ["abode", "path", "meridians", "walk"];

export interface StoryFlashNotice {
  title: string;
  chapterTitle: string;
  rewardLine: string;
  text: string;
}

interface CultivateViewProps {
  /** Notices shown right under the Abode / Spirit Walk ribbon (next-step slip, away report…). */
  header?: React.ReactNode;
  subView?: CultivateSubView;
  onChangeSubView?: (view: CultivateSubView) => void;
  gameState: GameState;
  protagonistCostume: CostumeDef;
  playerPower: number;
  realm: Realm;
  realmIndex: number;
  totalRealms: number;
  qi: number;
  tapQi: number;
  qiPerSec: number;
  breakBonus: number;
  activeTechniqueId: string;
  activeEvent: Encounter | null;
  isGeneratingFate: boolean;
  fateError: string | null;
  domainQiMult?: number;
  domainPowerBonus?: number;
  onMeditate: () => void;
  onBreakthrough: () => void;
  /** At the peak of the last realm: write a page of the Unwritten (the capstone). */
  onInscribe?: () => void;
  /** Write a law of your own, past the Script (data/cultivation/laws.ts). */
  onWriteLaw: (realm: number, id: string) => void;
  /** Phase 7: Meditation skill strip + running gathering action. */
  lifeStrip?: {
    meditationLevel: number;
    meditationPct: number;
    spotName: string;
    activity: { skill: IdleSkillId; glyph: string; label: string } | null;
    onOpen: (skill: IdleSkillId) => void;
  };
  /** Phase 8: deeper cultivation actions. */
  cult: {
    actions: DeepCultivationActions;
    /** Live breathing-rhythm meditation (minigame). */
    onBreathe: () => void;
    /** Dao Comprehension minigame. */
    onComprehend: () => void;
    onOpenRootChoice: () => void;
    onOpenArts: () => void;
  };
  onSeekFate: () => void;
  /** Seek Fate draws left (three, one back every few hours). */
  fateCharges?: { have: number; nextInMs: number };
  onWeaveDynamicFate: () => void;
  onResolveChoice: (index: number) => void;
  onSpiritWalkStride: (auto?: boolean) => void;
  onReadWalkDigest: () => void;
  onResolveWalkTale: (id: string, choiceIdx: number) => void;
  onSetWalkMood: (mood: WalkMood | null) => void;
  onResolveWalkEncounter: (choiceIdx: number) => void;
  /** Who walks the ridge with you (null: alone). */
  onSetWalkWith: (companionId: string | null) => void;
  onStartJourney: (zoneId: string | null) => void;
  onToggleWalkTask: () => void;
  onOpenCompanionChat: (companionId: string) => void;
  /** Opens the main-story scroll (the story tile on the Abode page). */
  onOpenStory?: () => void;
  /** Journal › Mandates (the “Mandate fulfilled” slip under the story tile). */
  onOpenMandates?: () => void;
  /** The season sheet (the season's seal on the Abode's painting). */
  onOpenSeason?: () => void;
  /** The first breakthrough waits for its scene in a story-led game: that scene's title (game/breakthroughHold.ts). */
  breakHeld?: string | null;
}

/** One status line inside the Abode panel (injury, favourite, domain). */
const StatusRow: React.FC<{
  glyph: string;
  tone: "vermilion" | "gold" | "ink" | "jade";
  title: React.ReactNode;
  sub?: React.ReactNode;
  right?: React.ReactNode;
}> = ({ glyph, tone, title, sub, right }) => (
  <li className="flex min-h-[48px] items-center gap-2.5 py-1.5">
    <Seal glyph={glyph} tone={tone} size={24} />
    <div className="min-w-0 flex-1">
      <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{title}</div>
      {sub && <div className="truncate text-[11.5px] tabular-nums text-ink-3">{sub}</div>}
    </div>
    {right}
  </li>
);

/** One of the Abode's smaller actions: a parchment tablet with its name and a short line under it. */
const SmallAction: React.FC<{
  label: React.ReactNode;
  sub?: React.ReactNode;
  icon?: React.ReactNode;
  locked?: boolean;
  disabled?: boolean;
  onClick: () => void;
  title?: string;
  "aria-label"?: string;
}> = ({ label, sub, icon, locked, ...rest }) => (
  <Button variant="ghost" size="sm" className="min-w-0 flex-col !gap-0 !px-1.5 py-1" {...rest}>
    <span className="flex max-w-full items-center gap-1 truncate">
      {icon}
      {label}
    </span>
    {sub && (
      <span className={cx("flex max-w-full items-center gap-0.5 truncate text-[11px] font-semibold tabular-nums", rest.disabled ? "text-ink-2" : "text-ink-3")}>
        {locked && <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />}
        <span className="truncate">{sub}</span>
      </span>
    )}
  </Button>
);

export const CultivateView: React.FC<CultivateViewProps> = ({
  header,
  subView: controlledSubView,
  onChangeSubView,
  gameState,
  protagonistCostume,
  playerPower,
  realm,
  realmIndex,
  totalRealms,
  qi,
  tapQi,
  qiPerSec,
  activeTechniqueId,
  activeEvent,
  isGeneratingFate,
  fateError,
  domainQiMult = 1,
  domainPowerBonus = 0,
  onMeditate,
  onBreakthrough,
  onInscribe,
  onWriteLaw,
  lifeStrip,
  cult,
  onSeekFate,
  fateCharges,
  onWeaveDynamicFate,
  onResolveChoice,
  onSpiritWalkStride,
  onReadWalkDigest,
  onResolveWalkTale,
  onSetWalkMood,
  onResolveWalkEncounter,
  onSetWalkWith,
  onStartJourney,
  onToggleWalkTask,
  onOpenCompanionChat,
  onOpenStory,
  onOpenMandates,
  onOpenSeason,
  breakHeld,
}) => {
  const [internalSubView, setInternalSubView] = useState<CultivateSubView>("abode");
  const subView = controlledSubView ?? internalSubView;
  const setSubView = (view: CultivateSubView) => {
    setInternalSubView(view);
    onChangeSubView?.(view);
  };
  const prevSubViewRef = useRef(subView);
  useLayoutEffect(() => {
    if (prevSubViewRef.current === subView) return;
    prevSubViewRef.current = subView;
    if (ribbonTapJustHappened()) return;
    return settle(() => scrollPageTop());
  }, [subView]);
  const [abodeImgError, setAbodeImgError] = useState(false);

  const activeTech = TECHNIQUES.find((t) => t.id === activeTechniqueId) ?? TECHNIQUES[0];
  const isMaxRealm = realmIndex >= totalRealms - 1;
  const canBreak = qi >= realm.maxQi && !isMaxRealm && !breakHeld;
  // Phase 8: layers, spot density, seclusion, stones.
  const lp = layerProgress(realmIndex, qi);
  const c = gameState.cultivation;
  const secluded = inSeclusion(gameState);
  const seclusion = c.seclusion;
  const doorGuard = seclusion?.guardId ? gameState.companions.find((x) => x.id === seclusion.guardId) : undefined;
  // Shutting the door and opening it: the cave takes the place of the Abode and the page below glides.
  const abodeHead = useRef<HTMLDivElement>(null);
  const glideAbode = (apply: () => void) => (abodeHead.current ? swapGlide(abodeHead.current, () => flushSync(apply), 0.8) : apply());
  const spot = getMeditationSpot(gameState.lifeSkills.meditationSpot);
  const density = spotDensity(gameState, spot);
  // A fate encounter just answered: its outcome stays on the page until closed (or the next one is drawn).
  const [fateDone, setFateDone] = useState<{ title: string; text: string; stones: number; qi: number } | null>(null);
  const absorb = absorbInfo(gameState);
  const [spotsOpen, setSpotsOpen] = useState(false);
  const [seclusionOpen, setSeclusionOpen] = useState(false);
  const [, setNow] = useState(0);
  useEffect(() => {
    if (!secluded) return;
    const id = window.setInterval(() => setNow((n) => n + 1), 1000);
    return () => window.clearInterval(id);
  }, [secluded]);
  // A layer reached: a calm shine around the ring (playtest: a seal stamp for every layer was too much).
  const key = layerKey(realmIndex, qi);
  const prevKey = useRef(key);
  const [stamp, setStamp] = useState<{ id: number; text: string } | null>(null);
  useEffect(() => {
    if (key > prevKey.current && Math.floor(key / 10) === Math.floor(prevKey.current / 10)) {
      setStamp({ id: key, text: layerLabel(key % 10) });
      const t = window.setTimeout(() => setStamp(null), 2400);
      prevKey.current = key;
      return () => window.clearTimeout(t);
    }
    prevKey.current = key;
  }, [key]);
  const nextLayerMs = qiPerSec > 0 ? ((lp.size - lp.into) / qiPerSec) * 1000 : 0;

  const domainQiPct = Math.round((domainQiMult - 1) * 100);
  const injuryLeftMs = Math.max(0, (gameState.injuryUntil ?? 0) - Date.now());

  const currentChapter = MAIN_STORY_CHAPTERS[gameState.storyChapterIndex] ?? null;
  const currentBeat = currentChapter ? currentChapter.beats[gameState.storyBeatIndex] ?? null : null;

  const partyCompanions = gameState.companions.filter((c) => gameState.partyIds.includes(c.id));

  const favourite = gameState.favoriteCompanionId
    ? gameState.companions.find(
        (c) => c.id === gameState.favoriteCompanionId && c.recruited && c.gender === "female"
      ) ?? null
    : null;
  const unreadId = gameState.unreadCompanionIds?.[0];
  const unreadComp = unreadId ? gameState.companions.find((c) => c.id === unreadId) ?? null : null;
  const unreadMsg = unreadComp ? (gameState.chatHistory[unreadComp.id] ?? []).slice(-1)[0] : undefined;

  // One reading of the breakthrough for the ring, this card, the Path and the slip (data/breakthrough.ts).
  const readiness = breakthroughReadiness(gameState);
  const check = isMaxRealm ? null : readiness;
  const sleek = useSleek();
  const nav = useGameNav();
  const reqs = check ? readiness.parts : [];
  const readyCount = readiness.readyCount;
  // Bright "ready" only when every offering is in hand; Qi full alone is "prepare".
  const allReady = Boolean(check?.ready);
  const missingNames = reqs.filter((r) => !r.ok && r.key !== "qi").map((r) => r.label);
  // Where the first missing offering is made (the chips and the line below them go there).
  const firstPlace = readiness.firstMissing ? BREAKTHROUGH_PLACE[readiness.firstMissing.source] : null;
  const nextRealm = REALMS[realmIndex + 1];

  const fateBusy = Boolean(activeEvent) || isGeneratingFate;
  // Seek Fate (or a woven Encounter) puts its card at the top of the page, a screen above the button: bring it into
  // view when it comes (playtest-style: the tap only greyed the buttons).
  const fateRef = useRef<HTMLDivElement>(null);
  const shownFate = useRef<string | null>(activeEvent?.title ?? null);
  useEffect(() => {
    const title = activeEvent?.title ?? null;
    if (title === shownFate.current) return;
    shownFate.current = title;
    if (title) settle(() => bringToTop(fateRef.current));
  }, [activeEvent?.title]);
  // The Abode's one hero action: the breakthrough once Qi and every offering are ready, else Meditate.
  const heroBreak = canBreak && allReady;
  const meditateButton = (hero: boolean) =>
    hero ? (
      <Button
        variant="primary"
        size="lg"
        block
        onClick={onMeditate}
        icon={<InkIcon name="cultivate" size={20} />}
      >
        Meditate
        <span className="font-semibold tabular-nums text-[#ffd9c9]">+{formatQi(tapQi)} Qi</span>
      </Button>
    ) : (
      <SmallAction label="Meditate" sub={`+${formatQi(tapQi)} Qi`} onClick={onMeditate} />
    );
  const fulfilledMandates = gameState.dailyQuests.filter((q) => !q.claimed && q.progress >= q.target).length;
  const statusRows: React.ReactNode[] = [];
  if (injuryLeftMs > 0)
    statusRows.push(
      <StatusRow
        key="injury"
        glyph="傷"
        tone="vermilion"
        title="Injured · Qi gain halved"
        sub="From a failed breakthrough"
        right={<span className="shrink-0 text-[13px] font-bold tabular-nums text-vermilion">{formatDuration(injuryLeftMs)}</span>}
      />
    );
  if (favourite)
    statusRows.push(
      <StatusRow
        key="fav"
        glyph="寵"
        tone="gold"
        title={`${favourite.name} · favourite consort`}
        sub="+16% Qi · +85 Power · +0.8 stones/s"
        right={
          <Button variant="quiet" size="sm" className="shrink-0" onClick={() => onOpenCompanionChat(favourite.id)}>
            Visit ›
          </Button>
        }
      />
    );
  if (domainQiPct > 0 || domainPowerBonus > 0)
    statusRows.push(
      <StatusRow
        key="domain"
        glyph="域"
        tone="ink"
        title="Domain resonance"
        sub={`+${domainQiPct}% Qi · +${domainPowerBonus} Power`}
      />
    );

  return (
    <div>
      <RibbonTabs<CultivateSubView>
        label="Cultivate sections"
        value={subView}
        onChange={setSubView}
        tabs={[
          { id: "abode", label: "Abode" },
          { id: "path", label: "Path", badge: c.rootChoicePending ? true : undefined },
          { id: "meridians", label: "Meridians" },
          { id: "walk", label: "Walk", badge: gameState.activeWalkEvent || gameState.walkQueue?.length || gameState.walkTales?.length ? true : undefined },
        ].filter((t) => subTabOpen(gameState, "cultivate", t.id)) as { id: CultivateSubView; label: string; badge?: boolean }[]}
      />
      {header}

      <FadeSwitch switchKey={subView} index={CULTIVATE_SUBVIEWS.indexOf(subView)}>
        {subView === "abode" && (
          <div className="space-y-4">
            {unreadComp && (
              <button
                type="button"
                onClick={() => onOpenCompanionChat(unreadComp.id)}
                className="pressable anim-unroll flex min-h-[56px] w-full items-center gap-2.5 rounded-[2px_8px_8px_2px] border-l-4 border-vermilion bg-paper-4 px-3 py-2 text-left shadow-[0_1px_3px_rgba(20,20,30,0.15)]"
              >
                <DaoImg
                  src={smallArt(unreadComp.portraitUrl) ?? unreadComp.portraitUrl}
                  alt=""
                  className="h-9 w-9 shrink-0 rounded-md object-cover object-top shadow-[0_0_0_1px_var(--thread)]"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-bold text-ink">{unreadComp.name} is waiting</span>
                  <span className="line-clamp-2 text-[11.5px] italic leading-snug text-ink-3">
                    {unreadMsg?.text.replace(/\*/g, "") ?? "A private word outside your lantern screen…"}
                  </span>
                </span>
                <span className="shrink-0 whitespace-nowrap pl-1 text-[13px] font-bold cta-link text-vermilion">Answer ›</span>
              </button>
            )}

            {activeEvent && (
              <div ref={fateRef}>
              <Panel animate aria-label="Fate encounter">
                <ScrollHeader
                  title="Fate Encounter"
                  meta={activeEvent.isDynamic ? "Woven fate" : "Sect chronicle"}
                />
                <h3 className="font-heading text-[16px] font-bold leading-snug text-ink">{activeEvent.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{sceneText(personalize(activeEvent.text))}</p>
                <ChoiceList
                  className="mt-3"
                  rowAttr="data-fate-choice"
                  choices={activeEvent.choices.map((c) => ({ label: c.tag, tone: c.type }))}
                  onChoose={(i) => {
                    const ch = activeEvent.choices[i];
                    if (ch) {
                      const paid = scaleReward(gameState, ch);
                      setFateDone({ title: activeEvent.title, text: ch.msg, stones: paid.stones, qi: paid.qi });
                    }
                    onResolveChoice(i);
                  }}
                />
              </Panel>
              </div>
            )}
            {/* What came of it: the card used to vanish on the tap and the outcome went unread into the log. */}
            {!activeEvent && fateDone && (
              <Panel animate aria-label="Fate encounter, its outcome">
                <ScrollHeader title="Fate Encounter" meta="What came of it" />
                <h3 className="font-heading text-[16px] font-bold leading-snug text-ink">{fateDone.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{sceneText(personalize(fateDone.text))}</p>
                {(fateDone.stones > 0 || fateDone.qi > 0) && (
                  <p className="mt-2 text-[12px] font-semibold tabular-nums text-jade">
                    {[fateDone.qi > 0 ? `+${formatQi(fateDone.qi)} Qi` : "", fateDone.stones > 0 ? `+${formatQi(fateDone.stones)} Spirit Stones` : ""].filter(Boolean).join(" · ")}
                  </p>
                )}
                <Button variant="ghost" block className="mt-3" onClick={() => setFateDone(null)}>
                  Close
                </Button>
              </Panel>
            )}


            {onOpenStory && <StoryTile game={gameState} playerPower={playerPower} onOpen={onOpenStory} />}

            {/* Sleek: the Journal's count in the top bar already says it (one notice, not two). It folds open and,
                once claimed, shut (SmoothCollapse; it vanished and the Abode jumped up under the thumb). The gap below
                it folds with it: the box takes no margin of its own (space-y gives each block a bottom margin). */}
            {onOpenMandates && !sleek && (
              <SmoothCollapse open={fulfilledMandates > 0} className="!mb-0">
                <div className="pb-4">
                  <button
                    type="button"
                    onClick={onOpenMandates}
                    className="pressable flex min-h-[48px] w-full items-center gap-2.5 rounded-[2px_8px_8px_2px] border-l-4 border-jade bg-paper-4 px-3 py-2 text-left shadow-[0_1px_3px_rgba(20,20,30,0.15)]"
                  >
                    <Seal glyph="令" tone="jade" size={26} stamp />
                    <span className="min-w-0 flex-1 truncate text-[13.5px] font-bold text-ink">
                      {fulfilledMandates > 1 ? `${fulfilledMandates} mandates fulfilled` : "Mandate fulfilled"}
                    </span>
                    <span className="shrink-0 whitespace-nowrap pl-1 text-[13px] font-bold cta-link text-vermilion">Claim ›</span>
                  </button>
                </div>
              </SmoothCollapse>
            )}

            {/* Abode: illustration, idle Qi, one main action, two quiet ones */}
            <Panel padding="none" animate>
              <div ref={abodeHead} className="bg-lacquer-2">
                {secluded && seclusion ? (
                  <SeclusionScene
                    painting={artFor("seasons", currentSeason(), "mid") ?? ABODE_IMAGE}
                    startedAt={seclusion.startedAt}
                    endsAt={seclusion.endsAt}
                    onLeave={() => glideAbode(cult.actions.leaveSeclusion)}
                  />
                ) : (
                  <div className="relative h-28 w-full">
                    {!abodeImgError ? (
                      <DaoImg
                        src={artFor("seasons", currentSeason(), "mid") ?? ABODE_IMAGE}
                        alt="Immortal Cave Abode overlooking misty peaks"
                        onError={() => setAbodeImgError(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="ink-mountains h-full w-full opacity-30" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#16171c]/90 via-[#16171c]/25 to-transparent" />
                    <SeasonWeather count={10} sun={["73%", "24%"]} />
                    {onOpenSeason && <SeasonChip onOpen={onOpenSeason} />}
                    {/* Your Lotus Toad, if you have it, keeps the cave company */}
                    <SpiritPetFigure game={gameState} skill="meditation" size={50} style={{ right: 16, bottom: 12 }} />
                    <div className="absolute bottom-3 left-3.5 right-[72px]">
                      <p className="text-[11px] font-semibold uppercase leading-snug tracking-[0.1em] text-gold-2">
                        Method · {activeTech.name}
                      </p>
                      <h2 className="font-heading text-[22px] font-bold leading-tight text-[#faf3e3]">
                        Immortal Cave Abode
                      </h2>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3.5" data-abode-work="">
                <div className="relative flex items-center gap-3">
                  <div className="relative">
                    <LayerRing layer={lp.layer} frac={lp.frac} peakFull={lp.peakFull} size={104} />
                    {stamp && (
                      <span key={stamp.id} className="layer-shine" role="status">
                        <span className="sr-only">Reached {stamp.text}</span>
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[12px] font-semibold uppercase leading-snug tracking-[0.06em] text-ink-3">
                      {lp.peakFull ? (isMaxRealm ? "The peak of the path" : breakHeld ? "Waits for the tale" : allReady ? "Ready to ascend" : "Peak full") : layerLabel(lp.layer)}
                    </p>
                    <p className="truncate text-[17px] font-bold leading-tight text-jade tabular-nums">
                      +{formatRate(qiPerSec)} Qi/s
                      {secluded && <span className="ml-1 text-[12px] font-semibold text-vermilion">×{seclusion?.mult.toFixed(1)}</span>}
                    </p>
                    <p className="truncate text-[12px] text-ink-3 tabular-nums">
                      {lp.peakFull
                        ? spillPerHour(gameState) > 0
                          ? `Brims over · +${formatNum(spillPerHour(gameState))}◆/h`
                          : `Reserve ${formatQi(c.reserve)}`
                        : qiPerSec > 0
                        ? `Next layer in ${formatDuration(nextLayerMs)}`
                        : `${Math.round(lp.frac * 100)}%`}
                    </p>
                    <QiBar
                      className="mt-1.5"
                      level={qi / Math.max(1, realm.maxQi)}
                      tone={canBreak ? "gold" : "jade"}
                      label={`Realm Qi ${formatQi(qi)} of ${formatQi(realm.maxQi)}`}
                    />
                    <p className="mt-0.5 truncate text-[11px] tabular-nums text-ink-3">
                      Realm {formatQi(qi)} / {formatQi(realm.maxQi)}
                    </p>
                  </div>
                </div>

                {secluded && seclusion ? (
                  <div className="mt-2.5 flex min-h-[44px] items-center gap-2.5 rounded-lg bg-paper-4 px-2.5 py-1.5">
                    {doorGuard ? <Portrait c={doorGuard} round className="h-8 w-8 shrink-0" /> : <Seal glyph="閉" tone="ink" size={26} />}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] font-semibold text-ink">{doorGuard ? `${doorGuard.name} keeps the door` : "The door is sealed"}</span>
                      <span className="block truncate text-[11px] tabular-nums text-ink-3">
                        +{formatQi(seclusion.bonusQi)} bonus Qi · {(seclusion.risk * 100).toFixed(1)}% risk
                      </span>
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSpotsOpen(true)}
                    className="pressable mt-2.5 flex min-h-[44px] w-full items-center gap-2.5 rounded-lg bg-paper-4 px-2.5 py-1.5 text-left"
                  >
                    <ArtSeal category="spots" id={spot.id} glyph={spot.glyph} tone="ink" size={26} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[12px] font-semibold text-ink">{spot.name}</span>
                      <span className="block truncate text-[11px] text-ink-3">
                        {spotElementLabel(spot)} Qi · density ×{density.total.toFixed(2)}
                      </span>
                    </span>
                    <span className="shrink-0 text-[12px] font-bold cta-link text-vermilion">Spots ›</span>
                  </button>
                )}

                {/* Phase 7: Meditation skill + the running gathering action */}
                {lifeStrip && (
                  <div className="mt-2.5 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => lifeStrip.onOpen("meditation")}
                      className="pressable flex min-h-[44px] w-full items-center gap-2.5 rounded-lg bg-paper-4 px-2.5 py-1.5 text-left"
                    >
                      <Seal glyph="靜" tone="jade" size={26} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2 text-[12px]">
                          <span className="truncate font-semibold text-ink">
                            Meditation <span className="tabular-nums text-gold">Lv.{lifeStrip.meditationLevel}</span>
                          </span>
                          {/* The spot is named on the row above. */}
                        </span>
                        <ProgressBar className="mt-1" size="sm" value={lifeStrip.meditationPct} label="Meditation experience" />
                      </span>
                      <InkIcon name="chevronRight" size={16} className="shrink-0 cta-link text-vermilion" />
                    </button>
                    {lifeStrip.activity && (
                      <button
                        type="button"
                        onClick={() => lifeStrip.activity && lifeStrip.onOpen(lifeStrip.activity.skill)}
                        className="pressable flex min-h-[44px] w-full items-center gap-2.5 rounded-lg bg-paper-4 px-2.5 py-1.5 text-left"
                      >
                        <ArtSeal category="skills" id={lifeStrip.activity.skill} glyph={lifeStrip.activity.glyph} tone="ink" size={26} />
                        <span className="min-w-0 flex-1 truncate text-[12px] font-semibold text-jade">{lifeStrip.activity.label}</span>
                        <InkIcon name="chevronRight" size={16} className="shrink-0 cta-link text-vermilion" />
                      </button>
                    )}
                  </div>
                )}

                {/* One hero action (the breakthrough once every offering is in hand, else Meditate), then the
                    rest as one even row of small tablets. */}
                <div className="mt-3.5 space-y-2.5">
                  {heroBreak ? (
                    <Button
                      variant="gold"
                      size="lg"
                      block
                      fx="ascend"
                      onClick={onBreakthrough}
                      className="anim-unroll"
                      icon={<Seal glyph="破" tone="vermilion" size={24} stamp />}
                    >
                      <span className="flex min-w-0 flex-col items-start leading-tight">
                        <span>Attempt Breakthrough</span>
                        <span className="max-w-full truncate text-[11.5px] font-semibold text-[#fff1d6]/90">
                          {nextRealm ? `To ${nextRealm.name} · ` : ""}every offering ready
                        </span>
                      </span>
                    </Button>
                  ) : (
                    !secluded && meditateButton(true)
                  )}
                  <div className="grid-fill-3">
                    {/* Shut away, what is sealed is not shown. */}
                    {!secluded && (
                      <>
                        {heroBreak && meditateButton(false)}
                        <SmallAction label="Breathe" sub="Bonus Qi" onClick={cult.onBreathe} title="Breathing rhythm: bonus Qi" />
                        <SmallAction
                          label="Absorb"
                          sub={absorb.kept <= 0 ? "Qi full" : `${formatQi(absorb.cost)} stones`}
                          disabled={gameState.stones < absorb.cost || absorb.kept <= 0}
                          onClick={cult.actions.absorb}
                          title={`Absorb ${absorb.cost} Spirit Stones for ${formatQi(absorb.kept)} Qi`}
                        />
                        <SmallAction
                          label="Seclusion"
                          sub={realmIndex < CULTIVATION_TUNING.seclusionMinRealm ? (REALMS[CULTIVATION_TUNING.seclusionMinRealm]?.name ?? "A higher realm") : "1–8 hours"}
                          locked={realmIndex < CULTIVATION_TUNING.seclusionMinRealm}
                          disabled={realmIndex < CULTIVATION_TUNING.seclusionMinRealm}
                          onClick={() => setSeclusionOpen(true)}
                        />
                      </>
                    )}
                    <SmallAction
                      label="Seek Fate"
                      icon={<Compass className="h-3.5 w-3.5 text-gold" />}
                      sub={
                        fateCharges && fateCharges.have <= 0
                          ? `Back in ${Math.max(1, Math.ceil(fateCharges.nextInMs / 3600_000))}h`
                          : fateCharges
                          ? `${fateCharges.have} left`
                          : "A chance meeting"
                      }
                      disabled={fateBusy || (fateCharges ? fateCharges.have <= 0 : false)}
                      onClick={onSeekFate}
                    />
                    {aiReady() && (
                      <SmallAction
                        label={isGeneratingFate ? "Weaving…" : "Encounter"}
                        icon={isGeneratingFate ? <DaoWait size={22} /> : <Sparkles className="h-3.5 w-3.5 text-[#6d4fa3]" />}
                        sub="Woven for you"
                        disabled={fateBusy || (fateCharges ? fateCharges.have <= 0 : false)}
                        onClick={onWeaveDynamicFate}
                        title="Woven encounter"
                        aria-label="Dynamic Encounter"
                      />
                    )}
                  </div>
                  {fateError && <p className="text-[12px] leading-snug text-vermilion">{fateError}</p>}
                </div>

                {statusRows.length > 0 && (
                  <ul className="mt-3 divide-y divide-[color:var(--hairline)] border-t border-[color:var(--hairline)]">
                    {statusRows}
                  </ul>
                )}
              </div>
            </Panel>

            {/* Breakthrough readiness (folded into the hero button once everything is ready) */}
            {!(heroBreak && check) && (
            <Panel animate>
              <ScrollHeader
                title="Breakthrough"
                meta={realmStageLabel(realmIndex)}
                right={
                  canBreak && !allReady ? (
                    <button
                      type="button"
                      onClick={onBreakthrough}
                      className="pressable min-h-[36px] whitespace-nowrap text-[13px] font-bold text-vermilion"
                    >
                      Prepare ›
                    </button>
                  ) : undefined
                }
              />
              {isMaxRealm || !check ? (
                (() => {
                  const pages = gameState.cultivation.inscriptions ?? 0;
                  const cost = inscriptionCost(gameState);
                  const have = spendableLayerQi(gameState);
                  const bonus = inscriptionBonus(pages);
                  return (
                    <div>
                      <p className="text-[13px] leading-relaxed text-ink-2">
                        No realm is left above you. Peak Qi writes <b>pages of the Unwritten</b>: each a small, permanent gain.
                      </p>
                      <dl className="mt-2 divide-y divide-[color:var(--hairline)] text-[13px]">
                        <div className="flex items-center justify-between gap-3 py-1.5">
                          <dt className="text-ink-3">Pages written</dt>
                          <dd className="font-bold tabular-nums text-ink">
                            {pages}/{INSCRIPTION_TUNING.max}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-3 py-1.5">
                          <dt className="text-ink-3">Their gift</dt>
                          <dd className="font-bold tabular-nums text-jade">
                            +{Math.round((bonus.qiMult - 1) * 100)}% Qi · +{Math.round((bonus.powerMult - 1) * 100)}% Power
                          </dd>
                        </div>
                        {cost !== null && (
                          <div className="flex items-center justify-between gap-3 py-1.5">
                            <dt className="text-ink-3">Next page</dt>
                            <dd className="font-bold tabular-nums text-ink">
                              {formatQi(Math.min(have, cost))} / {formatQi(cost)} Qi
                            </dd>
                          </div>
                        )}
                      </dl>
                      {cost !== null && onInscribe ? (
                        <Button
                          variant={lp.peakFull && have >= cost ? "gold" : "ghost"}
                          block
                          className="mt-2"
                          disabled={!lp.peakFull || have < cost}
                          onClick={onInscribe}
                        >
                          {lp.peakFull ? (have >= cost ? "Write a page" : "Needs more Qi") : "Needs Layer 9"}
                        </Button>
                      ) : cost === null ? (
                        <p className="mt-2 text-[12.5px] italic text-ink-3">The book is full. The last page reads: “And then…”</p>
                      ) : null}
                    </div>
                  );
                })()
              ) : (
                <>
                  <dl className="divide-y divide-[color:var(--hairline)] text-[13px]">
                    <div className="flex items-center justify-between gap-3 py-1.5">
                      <dt className="text-ink-3">Next realm</dt>
                      <dd className="truncate font-bold text-ink">{nextRealm?.name ?? "—"}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-3 py-1.5">
                      <dt className="text-ink-3">Requirements</dt>
                      <dd
                        className={cx(
                          "font-bold tabular-nums",
                          readyCount === reqs.length ? "text-jade" : "text-gold"
                        )}
                      >
                        {readyCount}/{reqs.length} ready
                      </dd>
                    </div>
                    {/* Held for the tale (a story-led game's first realm): name the scene that opens it. The line below
                        says so in Classic; Sleek hides that line, and “1/1 ready” with no button read as broken. */}
                    {sleek && breakHeld && qi >= realm.maxQi && (
                      <div className="flex items-center justify-between gap-3 py-1.5">
                        <dt className="shrink-0 text-ink-3">Opens with</dt>
                        <dd className="min-w-0 truncate font-bold text-gold">‘{breakHeld}’</dd>
                      </div>
                    )}
                  </dl>
                  {/* Each offering as its icon and have/need: a tap opens its sheet, where to find it first when missing. */}
                  <BreakthroughNeedChips
                    className="mt-2"
                    qi={readiness.qiReady}
                    items={reqs.flatMap((r) => (r.item ? [r.item] : []))}
                    onGear={nav ? () => nav.jump("sect", BREAKTHROUGH_PLACE.forge.sub) : undefined}
                  />
                  <p className={cx("mt-2.5 text-[12px] text-ink-3", sleek && "hidden")}>
                    {breakHeld && qi >= realm.maxQi
                      ? `Opens with ‘${breakHeld}’`
                      : canBreak
                      ? `Qi full · still needed: ${missingNames.join(", ")}`
                      : firstPlace
                        ? `Fill the peak (Layer 9) to attempt · ${missingNames[0]} at ${firstPlace.place}`
                        : "Fill the peak (Layer 9) to attempt"}
                  </p>
                </>
              )}
            </Panel>
            )}
            <StandingCard game={gameState} place="abode" />
          </div>
        )}

        {subView === "path" && (
          <PathView
            game={gameState}
            onOpenRootChoice={cult.onOpenRootChoice}
            onPurifyRoot={cult.actions.purifyRoot}
            onComprehend={cult.onComprehend}
            onDualCultivate={cult.actions.dualCultivate}
            onDualCultivateAll={cult.actions.dualCultivateAll}
            onOpenSpots={() => setSpotsOpen(true)}
            onOpenSeclusion={() => (secluded ? setSubView("abode") : setSeclusionOpen(true))}
            onOpenMeridians={() => setSubView("meridians")}
            onOpenArts={cult.onOpenArts}
            onWriteLaw={onWriteLaw}
          />
        )}

        {subView === "meridians" && <MeridiansView game={gameState} onOpenAcupoint={cult.actions.openAcupoint} onSetOpenInTurn={cult.actions.setOpenInTurn} />}

        {subView === "walk" && (
          <SpiritWalkPanel
            walkSteps={gameState.spiritWalkSteps ?? 0}
            protagonistName={gameState.protagonist.name}
            protagonistCostume={protagonistCostume}
            protagonistPoseId={gameState.protagonist.poseId}
            partyCompanions={partyCompanions}
            allCompanions={gameState.companions}
            activeEncounter={gameState.activeWalkEvent ?? null}
            storyBeatTitle={currentBeat?.title}
            storyObjectiveLabel={currentBeat?.objectiveLabel}
            onStride={onSpiritWalkStride}
            onResolveEncounter={onResolveWalkEncounter}
            walkWith={gameState.walkWith}
            onSetWalkWith={onSetWalkWith}
            game={gameState}
            onStartJourney={onStartJourney}
            onToggleWalkTask={onToggleWalkTask}
            onReadDigest={onReadWalkDigest}
            onResolveTale={onResolveWalkTale}
            onSetMood={onSetWalkMood}
          />
        )}
      </FadeSwitch>
      <SpotSheet
        open={spotsOpen}
        onClose={() => setSpotsOpen(false)}
        game={gameState}
        onChoose={(id) => {
          cult.actions.chooseSpot(id);
          setSpotsOpen(false);
        }}
        onAttune={cult.actions.attuneSpot}
      />
      <SeclusionSheet
        open={seclusionOpen}
        onClose={() => setSeclusionOpen(false)}
        game={gameState}
        onStart={(...order) => {
          // The scene is there, in view, as the sheet draws away from over it.
          flushSync(() => cult.actions.startSeclusion(...order));
          if (abodeHead.current) bringToTop(abodeHead.current);
        }}
      />
    </div>
  );
};
