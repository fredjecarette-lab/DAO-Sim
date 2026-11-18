import React, { useLayoutEffect, useRef, useState } from "react";
import { Check, Compass, Sparkles, X } from "lucide-react";
import { REALMS, TECHNIQUES } from "../data/gameData";
import { MAIN_STORY_CHAPTERS } from "../data/storyQuests";
import { checkBreakthrough } from "../data/breakthrough";
import { CostumeDef, Encounter, GameState, IdleSkillId, Realm } from "../types/game";
import { Button, FadeSwitch, InkIcon, Panel, ProgressBar, RibbonTabs, ScrollHeader, Seal, cx } from "./ui";
import { SpiritWalkPanel } from "./SpiritWalkPanel";
import { formatDuration } from "../data/timedActions";
import { DaoImg } from "./DaoImg";
import { ChoiceList } from "./cultivate/ChoiceList";

const ABODE_IMAGE = "/src/assets/images/abode_meditation_cave_1794843100710.webp";

// The Dao Path (story, rumors, bond arcs) and daily mandates now live in the Dao Journal.
export type CultivateSubView = "abode" | "walk";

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
  /** Phase 7: Meditation skill strip + running gathering action. */
  lifeStrip?: {
    meditationLevel: number;
    meditationPct: number;
    spotName: string;
    activity: { skill: IdleSkillId; glyph: string; label: string } | null;
    onOpen: (skill: IdleSkillId) => void;
  };
  onSeekFate: () => void;
  onWeaveDynamicFate: () => void;
  onResolveChoice: (index: number) => void;
  onSpiritWalkStride: () => void;
  onResolveWalkEncounter: (choiceIdx: number) => void;
  onOpenCompanionChat: (companionId: string) => void;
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
      <div className="truncate text-[13px] font-semibold text-ink">{title}</div>
      {sub && <div className="truncate text-[11.5px] tabular-nums text-ink-3">{sub}</div>}
    </div>
    {right}
  </li>
);

export const CultivateView: React.FC<CultivateViewProps> = ({
  header,
  subView: controlledSubView,
  onChangeSubView,
  gameState,
  protagonistCostume,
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
  lifeStrip,
  onSeekFate,
  onWeaveDynamicFate,
  onResolveChoice,
  onSpiritWalkStride,
  onResolveWalkEncounter,
  onOpenCompanionChat,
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
    if (gameState.tutorial?.status === "active") return;
    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [subView, gameState.tutorial?.status]);
  const [abodeImgError, setAbodeImgError] = useState(false);

  const activeTech = TECHNIQUES.find((t) => t.id === activeTechniqueId) ?? TECHNIQUES[0];
  const isMaxRealm = realmIndex >= totalRealms - 1;
  const canBreak = qi >= realm.maxQi && !isMaxRealm;
  const qiFrac = realm.maxQi > 0 ? qi / realm.maxQi : 0;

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

  const check = isMaxRealm ? null : checkBreakthrough(gameState);
  const reqs = check
    ? [
        { key: "qi", label: "Qi full", ok: check.qiReady },
        ...check.items.map((it) => ({
          key: `${it.kind}_${it.key}`,
          label: it.kind === "gear" ? it.name : it.need > 1 ? `${it.name} ×${it.need}` : it.name,
          ok: it.ok,
        })),
      ]
    : [];
  const readyCount = reqs.filter((r) => r.ok).length;
  const nextRealm = REALMS[realmIndex + 1];

  const fateBusy = Boolean(activeEvent) || isGeneratingFate;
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
          { id: "walk", label: "Spirit Walk", badge: gameState.activeWalkEvent ? true : undefined },
        ]}
      />
      {header}

      <FadeSwitch switchKey={subView} index={subView === "abode" ? 0 : 1}>
        {subView === "abode" && (
          <div className="space-y-3">
            {unreadComp && (
              <button
                type="button"
                onClick={() => onOpenCompanionChat(unreadComp.id)}
                className="pressable anim-unroll flex min-h-[56px] w-full items-center gap-2.5 rounded-[2px_8px_8px_2px] border-l-4 border-vermilion bg-paper-4 px-3 py-2 text-left shadow-[0_1px_3px_rgba(60,40,15,0.15)]"
              >
                <DaoImg
                  src={unreadComp.portraitUrl}
                  alt=""
                  className="h-9 w-9 shrink-0 rounded-md object-cover object-top shadow-[0_0_0_1px_var(--thread)]"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13.5px] font-bold text-ink">{unreadComp.name} is waiting</span>
                  <span className="block truncate text-[11.5px] italic text-ink-3">
                    {unreadMsg?.text ?? "A private word outside your lantern screen…"}
                  </span>
                </span>
                <span className="shrink-0 whitespace-nowrap pl-1 text-[13px] font-bold text-vermilion">Answer ›</span>
              </button>
            )}

            {activeEvent && (
              <Panel animate aria-label="Fate encounter">
                <ScrollHeader
                  title="Fate Encounter"
                  meta={activeEvent.isDynamic ? "Woven fate" : "Sect chronicle"}
                />
                <h3 className="font-heading text-[16px] font-bold leading-snug text-ink">{activeEvent.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-2">{activeEvent.text}</p>
                <ChoiceList
                  className="mt-3"
                  rowAttr="data-fate-choice"
                  choices={activeEvent.choices.map((c) => ({ label: c.tag, tone: c.type }))}
                  onChoose={onResolveChoice}
                />
              </Panel>
            )}

            {/* Abode: illustration, idle Qi, one main action, two quiet ones */}
            <Panel padding="none" animate>
              <div className="relative h-44 w-full bg-lacquer-2">
                {!abodeImgError ? (
                  <DaoImg
                    src={ABODE_IMAGE}
                    alt="Immortal Cave Abode overlooking misty peaks"
                    onError={() => setAbodeImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="ink-mountains h-full w-full opacity-30" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1410]/90 via-[#1c1410]/25 to-transparent" />
                <div className="absolute inset-x-3.5 bottom-3">
                  <p className="truncate text-[10.5px] font-semibold uppercase tracking-[0.1em] text-gold-2">
                    Active method · {activeTech.name}
                  </p>
                  <h2 className="font-heading text-[22px] font-bold leading-tight text-[#faf3e3]">
                    Immortal Cave Abode
                  </h2>
                </div>
              </div>

              <div className="p-3.5">
                <div data-tutorial="idle-qi">
                  <div className="mb-1.5 flex items-baseline justify-between gap-2 text-[12px]">
                    <span className="font-medium text-ink-2">Idle cultivation</span>
                    <span className="truncate font-bold tabular-nums text-jade">
                      +{qiPerSec.toFixed(1)} Qi/s
                      <span className="font-medium text-ink-3">
                        {" · "}
                        {qi >= realm.maxQi
                          ? "Qi full"
                          : qiPerSec > 0
                          ? `full in ${formatDuration(((realm.maxQi - qi) / qiPerSec) * 1000)}`
                          : `${Math.round(qiFrac * 100)}%`}
                      </span>
                    </span>
                  </div>
                  <ProgressBar
                    value={qiFrac}
                    tone={canBreak ? "gold" : "jade"}
                    label={`Qi ${Math.floor(qi).toLocaleString()} of ${realm.maxQi.toLocaleString()}`}
                  />
                </div>

                {/* Phase 7: Meditation skill + the running gathering action */}
                {lifeStrip && (
                  <div className="mt-2.5 space-y-1.5">
                    <button
                      type="button"
                      onClick={() => lifeStrip.onOpen("meditation")}
                      data-tutorial="meditation-strip"
                      className="pressable flex min-h-[44px] w-full items-center gap-2.5 rounded-lg bg-paper-4 px-2.5 py-1.5 text-left"
                    >
                      <Seal glyph="靜" tone="jade" size={26} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2 text-[12px]">
                          <span className="truncate font-semibold text-ink">
                            Meditation <span className="tabular-nums text-gold">Lv.{lifeStrip.meditationLevel}</span>
                          </span>
                          <span className="truncate text-[11px] text-ink-3">{lifeStrip.spotName}</span>
                        </span>
                        <ProgressBar className="mt-1" size="sm" value={lifeStrip.meditationPct} label="Meditation experience" />
                      </span>
                      <InkIcon name="chevronRight" size={16} className="shrink-0 text-vermilion" />
                    </button>
                    {lifeStrip.activity && (
                      <button
                        type="button"
                        onClick={() => lifeStrip.activity && lifeStrip.onOpen(lifeStrip.activity.skill)}
                        className="pressable flex min-h-[44px] w-full items-center gap-2.5 rounded-lg bg-paper-4 px-2.5 py-1.5 text-left"
                      >
                        <Seal glyph={lifeStrip.activity.glyph} tone="ink" size={26} />
                        <span className="min-w-0 flex-1 truncate text-[12px] font-semibold text-jade">{lifeStrip.activity.label}</span>
                        <InkIcon name="chevronRight" size={16} className="shrink-0 text-vermilion" />
                      </button>
                    )}
                  </div>
                )}

                <div className="mt-3.5 space-y-2.5">
                  {canBreak && (
                    <Button
                      variant="gold"
                      size="lg"
                      block
                      data-tutorial="breakthrough"
                      onClick={onBreakthrough}
                      className="anim-unroll"
                      icon={<Seal glyph="破" tone="vermilion" size={24} stamp />}
                    >
                      Prepare Breakthrough
                    </Button>
                  )}
                  <Button
                    variant={canBreak ? "ghost" : "primary"}
                    size={canBreak ? "md" : "lg"}
                    block
                    data-tutorial="meditate"
                    onClick={onMeditate}
                    icon={<InkIcon name="cultivate" size={20} />}
                  >
                    Meditate
                    <span className={cx("font-semibold tabular-nums", canBreak ? "text-ink-3" : "text-[#ffd9c9]")}>
                      +{tapQi.toLocaleString()} Qi
                    </span>
                  </Button>
                  <div className="grid grid-cols-2 gap-2.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={fateBusy}
                      onClick={onSeekFate}
                      icon={<Compass className="h-4 w-4 text-gold" />}
                    >
                      Seek Fate
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      disabled={fateBusy}
                      onClick={onWeaveDynamicFate}
                      title="Dynamic Encounter: a fate woven just for you"
                      aria-label="Dynamic Encounter"
                      icon={<Sparkles className={cx("h-4 w-4 text-[#6d4fa3]", isGeneratingFate && "animate-pulse")} />}
                    >
                      {isGeneratingFate ? "Weaving…" : "Encounter"}
                    </Button>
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

            {/* Breakthrough readiness */}
            <Panel animate>
              <ScrollHeader
                title="Breakthrough"
                meta={`Realm ${realmIndex + 1} / ${totalRealms}`}
                right={canBreak ? <Seal glyph="備" tone="jade" size={24} stamp label="Ready" /> : undefined}
              />
              {isMaxRealm || !check ? (
                <p className="text-[13px] text-ink-2">Peak realm reached. Nothing above but the Heavens.</p>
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
                        {readyCount} of {reqs.length} ready
                      </dd>
                    </div>
                  </dl>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {reqs.map((r) => (
                      <li
                        key={r.key}
                        className={cx(
                          "inline-flex max-w-full items-center gap-1 rounded-full border px-2.5 py-1 text-[11.5px] font-semibold",
                          r.ok ? "border-jade/35 bg-jade/10 text-jade" : "border-ink/20 bg-paper-4 text-ink-2"
                        )}
                      >
                        {r.ok ? (
                          <Check className="h-3 w-3 shrink-0" aria-label="ready" />
                        ) : (
                          <X className="h-3 w-3 shrink-0 text-vermilion" aria-label="missing" />
                        )}
                        <span className="truncate">{r.label}</span>
                      </li>
                    ))}
                  </ul>
                  {!canBreak && (
                    <p className="mt-2.5 text-[12px] text-ink-3">
                      Fill your Qi to attempt the breakthrough. Missing offerings can be made in the Sect.
                    </p>
                  )}
                </>
              )}
            </Panel>
          </div>
        )}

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
          />
        )}
      </FadeSwitch>
    </div>
  );
};
