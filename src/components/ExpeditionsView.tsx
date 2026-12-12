import { SecretRealms, type ExpeditionActions } from "./world/SecretRealms";
import { rollGroveSpoils } from "../game/groveSpoils";
import { campaignGroundIndex, guardianMarkOnWin } from "../game/martialEngine";
import { campaignStones } from "../game/campaignSpoils";
import { ZONES } from "../data/martial/zones";
import { combatLevel, fightPreview, groveHunt, huntFoeStats, huntProfile } from "../game/martialEngine";
import { campaignCallBeat, campaignCalled } from "../game/campaignGate";
import { formatNum } from "../utils/formatNum";
import { campaignStance } from "../data/storyQuests";
import { getAlignment } from "../data/gameData";

/** Without a choice in the chapter yet, the path you have walked decides which verdict keeps faith. */
const pathStance = (t: string) =>
  t === "neutral" ? null : { verdict: (t === "right" ? "help" : t === "demon" ? "destroy" : "takeover") as "help" | "destroy" | "takeover", label: "your path" };
import { getMartial } from "../game/martialEngine";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { HuntingGrounds, RISK, RISK_TONE } from "./world/HuntingGrounds";
import { findDuelTarget } from "../game/martialEngine";
import { shortName } from "../data/domains";
import { REALM_TARGETS, TRAINING_MISSIONS } from "../data/gameData";
import { WorldTravelView } from "./WorldTravelView";
import { CampaignPrepCard, CampaignStageRunner } from "./CampaignRunnerPanel";
import { MAIDEN_QUESTLINES } from "../data/skillsAndQuests";
import { RESOURCES, SECRET_GROVES } from "../data/craftingData";
import { formatDuration } from "../data/timedActions";
import {
  ActiveMission,
  CombatState,
  Companion,
  GameState,
  MerchantStockItem,
  RealmTarget,
  ScrollKey,
  PillKey,
  ResourceKey,
  CropKey,
} from "../types/game";
import { costLines } from "../data/sectBuildings";
import { Button, FadeSwitch, InkIcon, ItemIcon, Panel, ProgressBar, RibbonTabs, ribbonTapJustHappened, ScrollHeader, Seal, SmoothCollapse, StatTile, Stagger, cx } from "./ui";
import { CombatPanel } from "./world/CombatPanel";
import { PartyBar } from "./world/PartyBar";
import { About, ArtThumb, LockedList, PowerCheck, SupplyChips, Tag } from "./world/parts";
import { useSleek } from "../utils/uiStyle";
import { SleekCraftRow, SleekNeeds, type NeedSpec } from "./sect/SectParts";
import type { CostLine } from "../data/sectBuildings";
import { groveArt } from "./world/art";

/** Sleek: how ready you are for a recommended Combat Lv (as the grove duels show it). */
const readyTone = (yours: number, rec: number): "jade" | "gold" | "vermilion" =>
  yours >= rec ? "jade" : yours >= rec - 3 ? "gold" : "vermilion";

/** A supply line (data/sectBuildings costLines) as a Sleek need: the icon, the amount, red with "have N" when short. */
const lineNeed = (l: CostLine): NeedSpec => {
  const [prefix, key] = l.id.split(":");
  const kind = prefix === "pill" ? "pill" : prefix === "scroll" ? "scroll" : prefix === "herb" ? "crop" : prefix === "res" ? "resource" : undefined;
  return { kind, itemKey: key, stones: l.id === "stones", label: l.label, have: l.have, need: l.need };
};

/**
 * Sleek: a realm campaign as one card. Ruler's portrait, the realm's name (a tap unfolds its story), facts as pills and
 * one quiet action; the domain's Talk and Reap sit on a single line under it once the realm is yours.
 */
const SleekRealmCard: React.FC<{
  name: string;
  thumb?: string;
  thumbAlt: string;
  story: React.ReactNode;
  tags: React.ReactNode;
  action: React.ReactNode;
  domain?: React.ReactNode;
}> = ({ name, thumb, thumbAlt, story, tags, action, domain }) => {
  const [open, setOpen] = useState(false);
  return (
    <Panel padding="sm">
      <div className="flex items-center gap-3">
        <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
          <ArtThumb src={thumb} alt={thumbAlt} className="h-12 w-12" imgClassName="object-top" />
          <span className="min-w-0 flex-1">
            <span className="block truncate font-[family-name:var(--font-body)] text-[15px] font-semibold leading-tight text-ink">{name}</span>
            <span className="mt-1 flex flex-wrap items-center gap-1">{tags}</span>
          </span>
        </button>
        {action}
      </div>
      <SmoothCollapse open={open}>
        <p className="pl-[60px] pt-2 text-[12px] leading-snug text-ink-3">{story}</p>
      </SmoothCollapse>
      {domain}
    </Panel>
  );
};

/** A grove's two ways in: Hunt (idle, runs offline like any hunt) and the smaller hands-on Duel. */
const GroveButtons: React.FC<{ groveId: string; hunting: boolean; onHunt?: () => void; onDuel: () => void }> = ({ groveId, hunting, onHunt, onDuel }) => (
  <div className="flex w-[76px] shrink-0 flex-col items-stretch gap-1">
    {hunting ? (
      <span className="grid min-h-[44px] place-items-center rounded-md bg-vermilion px-2 text-[12px] font-bold text-white">Hunting</span>
    ) : (
      onHunt && (
        <Button variant="primary" size="sm" onClick={onHunt}>
          Hunt
        </Button>
      )
    )}
    <Button variant="ghost" size="sm" className="!min-h-[36px] !text-vermilion" onClick={onDuel}>
      Duel
    </Button>
  </div>
);

const EXP_ORDER: ExpSubView[] = ["world", "raids", "groves", "training"];

/** "fame" moved to Character › Hero (App routes old links there). */
export type ExpSubView = "world" | "raids" | "groves" | "training";

interface ExpeditionsViewProps {
  subView?: ExpSubView;
  onChangeSubView?: (view: ExpSubView) => void;
  protagonistName?: string;
  protagonistPortrait?: string;
  protagonistFilter?: string;
  protagonistCostumeId?: string;
  protagonistWeaponName?: string;
  activeTechniqueName?: string;
  activeTechniqueElement?: string;
  activeTechniqueMasteryLevel?: number;
  critChancePct?: number;
  lifestealPct?: number;
  companions: Companion[];
  partyIds: string[];
  maxPartySize?: number;
  playerPower: number;
  partySynergy: { bonusPct: number; label: string | null };
  grandGateLevel: number;
  missionTimeMult: number;
  /** Secret-Realm Expeditions (start / claim / dismiss). */
  expeditionActions?: ExpeditionActions;
  activeMissions: ActiveMission[];
  activeCombat: CombatState | null;
  conqueredRealms: string[];
  destroyedRealms: string[];
  recruitedRulers: string[];
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">;
  domainBenefitCooldowns: Record<string, number>;
  maidenQuests?: Record<string, number>;
  domainBonuses?: {
    activeCount: number;
    qiMult: number;
    powerBonus: number;
    breakBonus: number;
    growBonus: number;
  };
  scrolls: Record<ScrollKey, number>;
  /** All pills (for expedition supplies). */
  pills?: Record<PillKey, number>;
  storyCombatHint?: {
    title: string;
    objectiveLabel: string;
  } | null;
  onTogglePartyMember: (companionId: string) => void;
  onStartCombat?: (targetId: string) => void;
  onStartGroveCombat: (groveId: string) => void;
  martialActions?: import("../hooks/useMartialActions").MartialActions;
  onOpenCooking?: () => void;
  /** Open a gathering craft (from a hunting ground's "Gathered here"). */
  onOpenSkill?: (skill: import("../types/game").IdleSkillId) => void;
  onCombatAction: (
    action: "strike" | "palm" | "guard" | "dodge" | "combo" | "retreat"
  ) => void;
  /** Use a duel supply from the belt (`${kind}:${key}`; game/duelSupplies.ts). */
  onToggleCombatSpeed?: () => void;
  onToggleAutoScrolls?: () => void;
  onResolveVictory: (verdict: "help" | "takeover" | "destroy") => void;
  onResolveGroveVictory: () => void;
  onHuntGroveAgain?: (groveId: string) => void;
  /** Keep hunting turned on or off (off ends the run and shows its tally: App, GroveRunCard). */
  onGroveRepeatChange?: (on: boolean) => void;
  groveRunWins?: number;
  onStartMission: (missionId: string) => void;
  onClaimMission: (missionIndex: number) => void;
  onVisitDomain: (companionId: string) => void;
  domainActions?: import("./world/DomainCourtPanel").DomainActions;
  /** Open this realm's court (from a companion's Next up): inside if you are there, else its place on the map. */
  openCourt?: string | null;
  onCourtOpened?: () => void;
  onReapDomainBenefit: (realmId: string) => void;
  gameState: GameState;
  onStartTravel: (targetId: string, kind: "sect" | "city" | "realm") => void;
  onBuyMerchantItem: (item: MerchantStockItem) => void;
  onSellItem?: (kind: import("../game/skillsEngine").OfferKind, key: string, qty: number) => void;
  onBuyCityRecipe: (cityId: string) => void;
  onLearnCityTechnique: (cityId: string) => void;
  onCompleteSideQuest: (questId: string) => void;
  onToggleRealmOutpost: (realmId: string) => void;
  onStartCampaign: (realmId: string) => void;
  onResolveCampaignChoice: (choiceIndex: number) => void;
  onLaunchCampaignBoss: () => void;
  onAbandonCampaign: () => void;
}

export const ExpeditionsView: React.FC<ExpeditionsViewProps> = ({
  subView: controlledSubView,
  onChangeSubView,
  protagonistName = "You",
  protagonistPortrait,
  protagonistFilter,
  protagonistCostumeId = "novice_jade",
  protagonistWeaponName = "Bare Spirit Blade",
  activeTechniqueName = "Primordial Breath Scripture",
  activeTechniqueElement = "Earth",
  activeTechniqueMasteryLevel = 1,
  critChancePct = 10,
  lifestealPct = 0,
  companions,
  partyIds,
  maxPartySize = 2,
  playerPower,
  partySynergy,
  grandGateLevel,
  missionTimeMult,
  expeditionActions,
  activeMissions,
  activeCombat,
  conqueredRealms,
  destroyedRealms,
  recruitedRulers,
  realmStatus,
  domainBenefitCooldowns,
  maidenQuests = {},
  domainBonuses,
  scrolls,
  pills,
  storyCombatHint,
  onTogglePartyMember,
  onStartGroveCombat,
  martialActions,
  onOpenCooking,
  onOpenSkill,
  onCombatAction,
  onToggleCombatSpeed,
  onToggleAutoScrolls,
  onResolveVictory,
  onResolveGroveVictory,
  onHuntGroveAgain,
  onGroveRepeatChange,
  groveRunWins,
  onStartMission,
  onClaimMission,
  onVisitDomain,
  domainActions,
  openCourt,
  onCourtOpened,
  onReapDomainBenefit,
  gameState,
  onStartTravel,
  onBuyMerchantItem,
  onSellItem,
  onBuyCityRecipe,
  onLearnCityTechnique,
  onCompleteSideQuest,
  onToggleRealmOutpost,
  onStartCampaign,
  onResolveCampaignChoice,
  onLaunchCampaignBoss,
  onAbandonCampaign,
}) => {
  const [internalSubView, setInternalSubView] = useState<ExpSubView>("raids");
  const subView = controlledSubView ?? internalSubView;
  const setSubView = (view: ExpSubView) => {
    setInternalSubView(view);
    onChangeSubView?.(view);
  };
  const [now, setNow] = useState(() => Date.now());
  const [prepTargetId, setPrepTargetId] = useState<string | null>(null);
  const prevSubViewRef = useRef(subView);

  useLayoutEffect(() => {
    if (prevSubViewRef.current === subView) return;
    prevSubViewRef.current = subView;
    if (ribbonTapJustHappened()) return;
    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [subView]);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  // A duel or a campaign replaces the tab's content: start it at the top, where its scene is, instead of wherever the
  // list had been scrolled (playtest: the page jumped about). Leaving it returns to where you were in the list, by the
  // grove you just fought, ready for another (playtest: it used to land at the top of the tab).
  const fightKey = `${activeCombat ? "duel" : ""}${gameState.activeCampaign ? "camp" : ""}`;
  const prevFightKey = useRef(fightKey);
  const listScrollRef = useRef(0);
  useLayoutEffect(() => {
    if (prevFightKey.current === fightKey) return;
    const wasIdle = prevFightKey.current === "";
    prevFightKey.current = fightKey;
    if (wasIdle) {
      listScrollRef.current = window.scrollY;
      if (window.scrollY > 0) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    } else if (fightKey === "") {
      const y = listScrollRef.current;
      window.scrollTo({ top: y, left: 0, behavior: "auto" });
      // The list may still be laying out its pictures: settle once more on the next frame.
      requestAnimationFrame(() => window.scrollTo({ top: y, left: 0, behavior: "auto" }));
    } else if (window.scrollY > 0) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [fightKey]);

  const busyCompanionIds = new Set(
    activeMissions.flatMap((m) => m.companionIds)
  );
  const sectFighters = companions.filter(
    (c) => c.recruited && !c.staysInDomain
  );
  const awayOnExpedition = new Set(gameState.expeditions?.active?.squad ?? []);
  const availableForTraining = sectFighters.filter(
    (c) => !busyCompanionIds.has(c.id) && !partyIds.includes(c.id) && !awayOnExpedition.has(c.id)
  );
  const partyMembers = companions.filter((c) => partyIds.includes(c.id));

  const isGroveCombat = activeCombat?.mode === "grove";
  const activeTarget =
    activeCombat && !isGroveCombat
      ? REALM_TARGETS.find((t) => t.id === activeCombat.targetId) ?? null
      : null;
  const activeGrove =
    activeCombat && isGroveCombat
      ? findDuelTarget(activeCombat.targetId)
      : null;

  // Duels and campaigns are measured against your Combat Level (the Martial overhaul), not your realm or sect.
  const combatPow = combatLevel(gameState);
  const sleek = useSleek();
  // A realm opens with its Mountain Gate level and when the main story sends you there (game/campaignGate.ts).
  const realmOpen = (t: RealmTarget) => grandGateLevel >= t.minGateLevel && campaignCalled(gameState, t);
  const openRealms = REALM_TARGETS.filter(realmOpen);
  const lockedRealms = REALM_TARGETS.filter((t) => !realmOpen(t));
  const openGroves = SECRET_GROVES.filter((g) => grandGateLevel >= g.minGateLevel);
  const lockedGroves = SECRET_GROVES.filter((g) => grandGateLevel < g.minGateLevel);
  // Each grove's beast on the idle hunt (martialEngine.groveHunt): how it would go for you now, and which one you hunt.
  const groveProf = subView === "groves" ? huntProfile(gameState) : null;
  const groveIdle = (id: string) => {
    const t = groveHunt(id);
    return t && groveProf ? fightPreview(groveProf, t.monster, huntFoeStats(t), getMartial(gameState).kills[id] ?? 0) : null;
  };
  const huntingGrove = gameState.activeTask?.kind === "hunt" && gameState.activeTask.monsterId.startsWith("grove_") ? gameState.activeTask.monsterId : null;
  const prepTarget: RealmTarget | null = prepTargetId
    ? REALM_TARGETS.find((t) => t.id === prepTargetId) ?? null
    : null;

  const renderRealm = (target: RealmTarget) => {
    const recruited = recruitedRulers.includes(target.id);
    const destroyed = destroyedRealms.includes(target.id);
    const conquered = conqueredRealms.includes(target.id);
    const rStatus =
      realmStatus[target.id] ??
      (destroyed ? "destroyed" : recruited ? "dominated" : conquered ? "allied" : undefined);
    const domainActive = rStatus === "allied" || rStatus === "dominated";
    const rulerComp = companions.find((c) => c.id === target.linkedCompanionId);
    const localsLeft = companions.filter(
      (c) => c.homeRealmId === target.id && !c.staysInDomain && !c.recruited
    ).length;
    const nextBenefitAt = domainBenefitCooldowns[target.id] ?? 0;
    const cooldownSec = Math.max(0, Math.ceil((nextBenefitAt - now) / 1000));
    const questDef = MAIDEN_QUESTLINES.find((q) => q.companionId === target.linkedCompanionId);
    const questStage = questDef ? maidenQuests[questDef.companionId] ?? 0 : 0;
    const courtP = gameState.domainCourts?.[target.id] ?? { pact: false, wed: false };

    if (sleek) {
      const patrolledToday = conquered && gameState.patrolDays?.[target.id] === gameState.day;
      return (
        <SleekRealmCard
          key={target.id}
          name={target.name}
          thumb={rulerComp?.portraitUrl}
          thumbAlt={target.rulerName}
          story={
            <>
              {target.rulerName} · against <b className="text-ink">{target.enemyName}</b>. {target.miniStory}
            </>
          }
          tags={
            <>
              <Tag tone="gold">{target.realmTier}</Tag>
              <Tag tone={readyTone(combatPow, target.recommendedPower)}>Lv {target.recommendedPower} rec</Tag>
              {rStatus === "dominated" && <Tag tone="violet">Vassal +{target.tributePerSec}/s</Tag>}
              {rStatus === "allied" && <Tag tone="jade">Allied</Tag>}
              {rStatus === "destroyed" && <Tag tone="vermilion">Ruins</Tag>}
              {questDef && !courtP.pact && (
                <Tag tone="violet">{questStage >= 3 ? "Sworn" : `Tale ${["I", "II", "III"][Math.min(2, questStage)]}`}</Tag>
              )}
              {courtP.wed ? <Tag tone="vermilion">Wed</Tag> : courtP.pact ? <Tag tone="jade">Pact</Tag> : null}
              {localsLeft > 0 && <Tag>{localsLeft} to recruit</Tag>}
            </>
          }
          action={
            <Button
              variant="ghost"
              size="sm"
              className={cx("shrink-0", !patrolledToday && combatPow >= target.recommendedPower && "!text-vermilion")}
              disabled={patrolledToday}
              onClick={() => setPrepTargetId(target.id)}
            >
              {conquered ? (patrolledToday ? "Done" : "Patrol") : "Plan"}
            </Button>
          }
          domain={
            domainActive && rulerComp ? (
              <div className="mt-3 flex items-center gap-2 border-t border-[color:var(--hairline)] pt-3">
                <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-ink">
                  {shortName(rulerComp.name)}&apos;s domain
                  <span className="font-medium text-ink-3"> · {rStatus === "dominated" ? "Dominated" : "Supported"}</span>
                </span>
                <Button variant="ghost" size="sm" className="shrink-0" onClick={() => onVisitDomain(rulerComp.id)}>
                  {questDef && questStage < 3 ? `Tale ${questStage}/3` : "Talk"}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className={cx("shrink-0 tabular-nums", cooldownSec === 0 && "!text-[#8a6418]")}
                  disabled={cooldownSec > 0}
                  onClick={() => onReapDomainBenefit(target.id)}
                >
                  {cooldownSec > 0 ? formatDuration(cooldownSec * 1000) : "Reap"}
                </Button>
              </div>
            ) : undefined
          }
        />
      );
    }

    return (
      <Panel key={target.id} padding="sm">
        <div className="flex gap-3">
          <ArtThumb
            src={rulerComp?.portraitUrl}
            alt={target.rulerName}
            className="h-[72px] w-[60px]"
            imgClassName="object-top"
          />
          <div className="min-w-0 flex-1">
            <h4 className="font-heading text-[15px] font-extrabold leading-snug text-ink">{target.name}</h4>
            <p className="text-[11.5px] font-medium leading-snug text-[#8a6418]">
              {target.realmTier} · {target.rulerName}
            </p>
            <PowerCheck rec={target.recommendedPower} yours={combatPow} level className="mt-0.5 block" />
            <div className="mt-1 flex flex-wrap gap-1">
              {rStatus === "dominated" && <Tag tone="violet">Vassal +{target.tributePerSec}/s</Tag>}
              {rStatus === "allied" && <Tag tone="jade">Allied</Tag>}
              {rStatus === "destroyed" && <Tag tone="vermilion">Ruins</Tag>}
              {questDef && !courtP.pact && (
                <Tag tone="violet">{questStage >= 3 ? "Sworn to you" : `Tale ${["I", "II", "III"][Math.min(2, questStage)]} of III`}</Tag>
              )}
              {courtP.wed ? <Tag tone="vermilion">Wed · you rule</Tag> : courtP.pact ? <Tag tone="jade">Pact bound</Tag> : null}
              {localsLeft > 0 && <Tag>{localsLeft} to recruit</Tag>}
              {/* A first conquest opens the next hunting ground (game/martialEngine › grantCampaignWrit). */}
              {!conquered && (() => {
                const z = ZONES[campaignGroundIndex(target.recommendedPower)];
                return z && gameState.realmIndex < z.realmIndex ? <Tag tone="jade">Opens {z.name}</Tag> : null;
              })()}
            </div>
          </div>
        </div>

        <Button
          variant={combatPow >= target.recommendedPower ? "primary" : "ghost"}
          block
          size="sm"
          className="mt-2.5"
          disabled={conquered && gameState.patrolDays?.[target.id] === gameState.day}
          onClick={() => setPrepTargetId(target.id)}
        >
          {conquered ? (gameState.patrolDays?.[target.id] === gameState.day ? "Patrolled today" : "Plan a patrol") : "Plan campaign"}
        </Button>

        <About label="Story" className="-mb-1">
          <p>
            Antagonist: <b className="text-ink">{target.enemyName}</b>. {target.miniStory}
          </p>
        </About>

        {domainActive && rulerComp && (
          <div className="mt-1 border-t border-[color:var(--hairline)] pt-2.5">
            <div className="text-[12.5px] font-semibold text-ink">
              {rulerComp.name}&apos;s domain
              <span className="font-medium text-ink-3"> · {rStatus === "dominated" ? "Dominated" : "Supported"}</span>
            </div>
            <p className="mt-0.5 text-[11.5px] leading-snug text-ink-3">
              {target.domainBenefitDesc ?? rulerComp.domainBenefitLabel}
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button variant="ghost" size="sm" onClick={() => onVisitDomain(rulerComp.id)}>
                {questDef && questStage < 3 ? `Talk · her tale, ${questStage}/3` : `Talk to ${shortName(rulerComp.name)}`}
              </Button>
              <Button
                variant="gold"
                fx={cooldownSec > 0 ? undefined : "shimmer"}
                size="sm"
                disabled={cooldownSec > 0}
                onClick={() => onReapDomainBenefit(target.id)}
                className="tabular-nums"
              >
                {cooldownSec > 0 ? `Ready in ${formatDuration(cooldownSec * 1000)}` : "Reap gift"}
              </Button>
            </div>
          </div>
        )}
      </Panel>
    );
  };

  return (
    <div>
      <RibbonTabs<ExpSubView>
        label="World sections"
        value={subView}
        onChange={setSubView}
        tabs={[
          { id: "world", label: "World Map", badge: gameState.activeTravel ? true : undefined },
          { id: "raids", label: "Campaigns" },
          { id: "groves", label: "Hunt" },
          {
            id: "training",
            label: "Expeditions",
            badge: activeMissions.length + (gameState.expeditions?.active && now >= gameState.expeditions.active.endsAt ? 1 : 0),
          },
        ]}
      />

      <FadeSwitch switchKey={subView} index={EXP_ORDER.indexOf(subView)} className="space-y-4">
        {subView === "world" && (
          <WorldTravelView
            game={gameState}
            now={now}
            grandGateLevel={grandGateLevel}
            onStartTravel={onStartTravel}
            onBuyMerchantItem={onBuyMerchantItem}
            onSellItem={onSellItem}
            onBuyCityRecipe={onBuyCityRecipe}
            onLearnCityTechnique={onLearnCityTechnique}
            onCompleteSideQuest={onCompleteSideQuest}
            onToggleRealmOutpost={onToggleRealmOutpost}
            onVisitDomain={onVisitDomain}
            domainActions={domainActions}
            openCourt={openCourt}
            onCourtOpened={onCourtOpened}
          />
        )}

        {(subView === "raids" || subView === "groves") && (
          <>
            {activeCombat && (activeTarget || activeGrove) ? (
              <CombatPanel
                combatStyle={getMartial(gameState).style}
                combat={activeCombat}
                spoils={activeCombat.outcome === "victory" && activeCombat.mode === "grove" ? rollGroveSpoils(gameState, activeCombat) : null}
                guardianMark={
                  activeCombat.outcome === "victory" && activeCombat.targetId.startsWith("zoneboss_")
                    ? guardianMarkOnWin(gameState, activeCombat.targetId.slice("zoneboss_".length))
                    : null
                }
                companions={companions}
                patrol={Boolean(activeTarget && conqueredRealms.includes(activeTarget.id))}
                verdictStones={
                  activeTarget && activeCombat.outcome === "victory"
                    ? {
                        help: campaignStones(gameState, activeTarget, "help") + (gameState.activeCampaign?.bonusStones ?? 0),
                        takeover: campaignStones(gameState, activeTarget, "takeover") + (gameState.activeCampaign?.bonusStones ?? 0),
                        destroy: campaignStones(gameState, activeTarget, "destroy") + (gameState.activeCampaign?.bonusStones ?? 0),
                        patrol: campaignStones(gameState, activeTarget, "patrol") + (gameState.activeCampaign?.bonusStones ?? 0),
                      }
                    : undefined
                }
                stance={
                  activeTarget
                    ? campaignStance(gameState, activeTarget.minChapter ?? 2) ?? pathStance(getAlignment(gameState.righteous, gameState.demon).type)
                    : null
                }
                target={activeTarget}
                grove={activeGrove}
                protagonistName={protagonistName}
                costumeId={protagonistCostumeId}
                weaponName={protagonistWeaponName}
                techName={activeTechniqueName}
                techElement={activeTechniqueElement}
                techMasteryLevel={activeTechniqueMasteryLevel}
                critChancePct={critChancePct}
                lifestealPct={lifestealPct}
                // Who really fights this duel (its own list: your hunting companion in a grove or guardian duel, your
                // party in a campaign), not the campaign party (playtest: companions showed up uninvited).
                partyMembers={companions.filter((c) => activeCombat.partyIds.includes(c.id))}
                onCombatAction={onCombatAction}
                onToggleCombatSpeed={onToggleCombatSpeed}
                onToggleAutoScrolls={onToggleAutoScrolls}
                onResolveVictory={onResolveVictory}
                onResolveGroveVictory={onResolveGroveVictory}
                onHuntGroveAgain={onHuntGroveAgain}
                onRepeatChange={onGroveRepeatChange}
                runWins={groveRunWins}
              />
            ) : subView === "raids" ? (
              // The campaign party; the Hunt tab has its own companion (one, under your food).
              <PartyBar
                heroName={protagonistName}
                heroPortrait={protagonistPortrait}
                heroFilter={protagonistFilter}
                fighters={sectFighters}
                partyIds={partyIds}
                busyIds={busyCompanionIds}
                maxPartySize={maxPartySize}
                playerPower={combatPow}
                synergy={partySynergy}
                storyHint={storyCombatHint}
                onToggle={onTogglePartyMember}
              />
            ) : null}

            {subView === "raids" && !activeCombat && gameState.activeCampaign && (() => {
              const campTarget = REALM_TARGETS.find((t) => t.id === gameState.activeCampaign?.realmId);
              if (!campTarget) return null;
              return (
                <CampaignStageRunner
                  game={gameState}
                  campaign={gameState.activeCampaign}
                  target={campTarget}
                  playerPower={combatPow}
                  onResolveChoice={onResolveCampaignChoice}
                  onLaunchBossDuel={onLaunchCampaignBoss}
                  onAbandonCampaign={onAbandonCampaign}
                />
              );
            })()}

            {subView === "raids" && !gameState.activeCampaign && !activeCombat && (
              <>
                {domainBonuses && domainBonuses.activeCount > 0 && (
                  <Panel padding="sm">
                    <ScrollHeader title="Your domains" meta={`${domainBonuses.activeCount} active`} className="mb-2" />
                    <div className="grid grid-cols-3 gap-2">
                      <StatTile label="Qi" value={`+${Math.round((domainBonuses.qiMult - 1) * 100)}%`} tone="jade" />
                      <StatTile label="Power" value={`+${domainBonuses.powerBonus}`} tone="gold" />
                      <StatTile label="Break" value={`+${domainBonuses.breakBonus}%`} tone="vermilion" />
                    </div>
                  </Panel>
                )}
                <ScrollHeader title="Realm campaigns" meta={`${openRealms.length}/${REALM_TARGETS.length} open`} className="mb-0 mt-1" />
                {openRealms.length === 0 && lockedRealms[0] && (
                  // Nothing open yet: say when the story sends you (campaigns wait for it, game/campaignGate.ts).
                  <p className="-mt-2 px-0.5 text-[12.5px] leading-snug text-ink-3">
                    {lockedRealms[0].name} opens at “{campaignCallBeat(lockedRealms[0])?.title ?? `Chapter ${lockedRealms[0].minChapter}`}”
                  </p>
                )}
                <Stagger className="space-y-4">{openRealms.map(renderRealm)}</Stagger>
                {lockedRealms.length > 0 && (
                  <LockedList
                    title="Sealed realms"
                    rows={lockedRealms.map((t) => ({
                      id: t.id,
                      name: t.name,
                      sub: `${t.realmTier} · Rec. Combat Lv ${t.recommendedPower}`,
                      req: grandGateLevel < t.minGateLevel ? `Gate Lv.${t.minGateLevel}` : `Story · ${campaignCallBeat(t)?.title ?? `Chapter ${t.minChapter}`}`,
                    }))}
                  />
                )}
              </>
            )}

            {subView === "groves" && !activeCombat && (
              <>
                {martialActions && <HuntingGrounds game={gameState} actions={martialActions} onOpenCooking={onOpenCooking} onOpenSkill={onOpenSkill} heroPortrait={protagonistPortrait} />}
                {/* Groves: each alpha hunted idly like a ground's creature (runs offline), or fought hands-on in a duel. */}
                <ScrollHeader title="Groves" meta={`${openGroves.length}/${SECRET_GROVES.length} open`} className="mb-0 mt-3" />
                {!sleek && <p className="-mt-2 px-0.5 text-[12px] leading-snug text-ink-3">Hunt idly or duel its alpha · stones, materials, gear</p>}
                <Panel padding="sm">
                  <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                    {openGroves.map((grove) => sleek ? (
                      // Sleek: name, then tier, recommended level (coloured by how ready you are) and gear chance as pills.
                      <li key={grove.id} className="flex items-center gap-3 py-2.5 first:pt-0.5 last:pb-0.5">
                        <ArtThumb src={groveArt(grove.id)} alt={grove.enemyName} className="h-12 w-12 border-0" />
                        <div className="min-w-0 flex-1">
                          <h4 className="truncate font-[family-name:var(--font-body)] text-[14px] font-semibold leading-snug text-ink">{grove.name}</h4>
                          <div className="mt-1 flex flex-wrap items-center gap-1">
                            <Tag tone="gold">{grove.tierLabel}</Tag>
                            <Tag tone={combatPow >= grove.recommendedPower ? "jade" : combatPow >= grove.recommendedPower - 3 ? "gold" : "vermilion"}>Lv {grove.recommendedPower}</Tag>
                            <Tag tone="violet">{Math.round(grove.gearDropChance * 100)}% gear</Tag>
                            {(() => {
                              const fp = groveIdle(grove.id);
                              return fp ? <Tag tone={RISK_TONE[fp.risk]}>{RISK[fp.risk].label} · {fp.killsPerHour.toFixed(1)}/h</Tag> : null;
                            })()}
                          </div>
                          <p className="sr-only">Drops: {grove.drops.map((d) => RESOURCES[d.key].name).join(", ")}</p>
                        </div>
                        <GroveButtons
                          hunting={huntingGrove === grove.id}
                          onHunt={martialActions ? () => martialActions.startGroveHunt(grove.id) : undefined}
                          onDuel={() => onStartGroveCombat(grove.id)}
                          groveId={grove.id}
                        />
                      </li>
                    ) : (
                      <li key={grove.id} className="flex items-center gap-3 py-2.5 first:pt-0.5 last:pb-0.5">
                        <ArtThumb src={groveArt(grove.id)} alt={grove.enemyName} className="h-[60px] w-[60px]" />
                        <div className="min-w-0 flex-1">
                          <h4 className="truncate font-heading text-[14.5px] font-bold leading-snug text-ink">{grove.name}</h4>
                          <p className="truncate text-[11.5px] font-medium leading-snug text-[#8a6418]">
                            {grove.tierLabel} · {grove.enemyName}
                          </p>
                          <PowerCheck rec={grove.recommendedPower} yours={combatPow} level className="block" />
                          <div className="mt-1 flex flex-wrap items-center gap-1">
                            {grove.drops.map((d) => (
                              <ItemIcon key={d.key} kind="resource" itemKey={d.key} size={22} />
                            ))}
                            <Tag tone="violet" className="ml-0.5">
                              {Math.round(grove.gearDropChance * 100)}% gear
                            </Tag>
                          </div>
                          {(() => {
                            const fp = groveIdle(grove.id);
                            return fp ? (
                              <p className="mt-0.5 text-[11.5px] tabular-nums text-ink-3">
                                Idle · <span className={RISK[fp.risk].cls}>{RISK[fp.risk].label}</span> · ~{fp.killsPerHour.toFixed(1)}/h
                              </p>
                            ) : null;
                          })()}
                          <p className="sr-only">Drops: {grove.drops.map((d) => RESOURCES[d.key].name).join(", ")}</p>
                        </div>
                        <GroveButtons
                          hunting={huntingGrove === grove.id}
                          onHunt={martialActions ? () => martialActions.startGroveHunt(grove.id) : undefined}
                          onDuel={() => onStartGroveCombat(grove.id)}
                          groveId={grove.id}
                        />
                      </li>
                    ))}
                  </Stagger>
                </Panel>
                {lockedGroves.length > 0 && (
                  <LockedList
                    title="Hidden groves"
                    rows={lockedGroves.map((g) => ({
                      id: g.id,
                      name: g.name,
                      sub: `${g.tierLabel} · Rec. Combat Lv ${g.recommendedPower}`,
                      req: `Gate Lv.${g.minGateLevel}`,
                    }))}
                  />
                )}
              </>
            )}
          </>
        )}

        {subView === "training" && (
          <>
            {expeditionActions && (
              <SecretRealms game={gameState} now={now} missionTimeMult={missionTimeMult} actions={expeditionActions} />
            )}
            {activeMissions.length > 0 && (
              <Panel animate>
                <ScrollHeader title="On patrol" meta={`${activeMissions.length}`} />
                <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                  {activeMissions.map((m, idx) => {
                    const def = TRAINING_MISSIONS.find((d) => d.id === m.missionId);
                    if (!def) return null;
                    const remSec = Math.max(0, Math.ceil((m.endTime - now) / 1000));
                    const done = remSec <= 0;
                    const total = Math.max(1, def.durationSec * (missionTimeMult ?? 1));
                    const names = m.companionIds
                      .map((id) => companions.find((c) => c.id === id)?.name ?? id)
                      .join(", ");
                    return (
                      <li key={`${m.missionId}_${idx}`} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
                        <Seal glyph={done ? "歸" : "巡"} tone={done ? "gold" : "ink"} size={28} stamp={done} />
                        <div className="min-w-0 flex-1">
                          <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{def.name}</div>
                          <div className="text-[11.5px] leading-snug text-ink-3">{names}</div>
                          {!done && (
                            <div className="mt-1 flex items-center gap-2">
                              <ProgressBar value={1 - remSec / total} size="sm" className="flex-1" label="Patrol progress" />
                              <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-jade">
                                {formatDuration(remSec * 1000)}
                              </span>
                            </div>
                          )}
                        </div>
                        {done && (
                          <Button fx="shimmer" variant="gold" size="sm" onClick={() => onClaimMission(idx)} className="shrink-0">
                            Collect
                          </Button>
                        )}
                      </li>
                    );
                  })}
                </Stagger>
              </Panel>
            )}

            <Panel>
              <ScrollHeader title="Quick patrols" meta={`${availableForTraining.length} ready`} />
              {!sleek && (
                <p className="-mt-1 mb-2 text-[12px] leading-snug text-ink-3">
                  Allies outside your party · stones and herbs
                </p>
              )}
              <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                {TRAINING_MISSIONS.map((mission) => {
                  const dur = Math.round(mission.durationSec * missionTimeMult);
                  const supplyLines = costLines(
                    {
                      stones: 0,
                      resources: {} as Record<ResourceKey, number>,
                      herbs: {} as Record<CropKey, number>,
                      pills: (pills ?? {}) as Record<PillKey, number>,
                      scrolls,
                    },
                    { pills: mission.supplies?.pills, scrolls: mission.supplies?.scrolls }
                  );
                  const suppliesOk = supplyLines.every((l) => l.ok);
                  const powerOk = playerPower >= mission.minPower;
                  const canDispatch = availableForTraining.length > 0 && powerOk && suppliesOk;
                  if (sleek)
                    return (
                      <SleekCraftRow
                        key={mission.id}
                        icon={
                          <span className="grid h-11 w-11 place-items-center rounded-lg bg-[var(--sleek-well)]">
                            <ItemIcon kind="crop" itemKey={mission.rewardSpecialHerb?.key ?? "grass"} size={30} className="rounded-full" />
                          </span>
                        }
                        name={mission.name}
                        desc={
                          <>
                            {mission.location} · {mission.desc}
                          </>
                        }
                        tags={
                          <>
                            <Tag>{formatDuration(dur * 1000)}</Tag>
                            <Tag tone="gold">+{formatNum(mission.rewardStones)} stones</Tag>
                            <Tag tone="jade">
                              +{mission.rewardGrass + (mission.rewardSpecialHerb?.count ?? 0)} herbs
                            </Tag>
                          </>
                        }
                        batch={{ count: 1, all: false }}
                        lock={!powerOk ? `${mission.minPower} Power` : undefined}
                        costs={
                          supplyLines.length > 0 ? (
                            <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                              <SleekNeeds needs={supplyLines.map(lineNeed)} times={1} />
                            </span>
                          ) : undefined
                        }
                        action={
                          powerOk ? (
                            <Button
                              variant="ghost"
                              size="sm"
                              className={cx("shrink-0", canDispatch && "!text-vermilion")}
                              disabled={!canDispatch}
                              onClick={() => onStartMission(mission.id)}
                            >
                              {availableForTraining.length === 0 ? "All busy" : "Dispatch"}
                            </Button>
                          ) : undefined
                        }
                      />
                    );
                  return (
                    <li key={mission.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="min-w-0 truncate text-[13.5px] font-semibold text-ink">{mission.name}</span>
                        <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-ink-3">
                          {formatDuration(dur * 1000)}
                        </span>
                      </div>
                      <p className="text-[11.5px] leading-snug text-ink-3">
                        {mission.location} · {mission.desc}
                      </p>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
                          <Tag tone="gold">
                            <InkIcon name="stones" size={12} />+{mission.rewardStones}
                          </Tag>
                          <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold tabular-nums text-ink-2">
                            <ItemIcon kind="crop" itemKey="grass" size={22} />+{mission.rewardGrass}
                          </span>
                          {mission.rewardSpecialHerb && (
                            <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold tabular-nums text-ink-2">
                              <ItemIcon kind="crop" itemKey={mission.rewardSpecialHerb.key} size={22} />+
                              {mission.rewardSpecialHerb.count}
                            </span>
                          )}
                        </div>
                        <Button
                          variant="primary"
                          size="sm"
                          disabled={!canDispatch}
                          onClick={() => onStartMission(mission.id)}
                          className="shrink-0"
                        >
                          {!powerOk
                            ? `${mission.minPower} Power`
                            : availableForTraining.length === 0
                            ? "All busy"
                            : !suppliesOk
                            ? "Need supplies"
                            : "Dispatch"}
                        </Button>
                      </div>
                      {supplyLines.length > 0 && (
                        <div className="mt-1.5">
                          <SupplyChips lines={supplyLines} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </Stagger>
            </Panel>
          </>
        )}
      </FadeSwitch>

      <CampaignPrepCard
        open={Boolean(prepTarget) && subView === "raids" && !activeCombat && !gameState.activeCampaign}
        game={gameState}
        target={prepTarget}
        playerPower={combatPow}
        onCancel={() => setPrepTargetId(null)}
        onHunt={() => {
          setPrepTargetId(null);
          setSubView("groves");
        }}
        onOpenSkill={onOpenSkill}
        onEmbark={(realmId) => {
          setPrepTargetId(null);
          onStartCampaign(realmId);
        }}
      />
    </div>
  );
};
