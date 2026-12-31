import { patrolStones } from "../game/patrols";
import { subTabOpen } from "../game/storyUnlocks";
import { scrollPageTop, settle } from "../utils/pageScroll";
import { SecretRealms, type ExpeditionActions } from "./world/SecretRealms";
import { rollGroveSpoils } from "../game/groveSpoils";
import { guardianMarkOnWin } from "../game/martialEngine";
import { campaignStones } from "../game/campaignSpoils";
import { combatLevel } from "../game/martialEngine";
import { campaignCallBeat, campaignCalled } from "../game/campaignGate";
import { formatNum } from "../utils/formatNum";
import { campaignStance } from "../data/storyQuests";
import { getAlignment } from "../data/gameData";

/** Without a choice in the chapter yet, the path you have walked decides which verdict keeps faith. */
const pathStance = (t: string) =>
  t === "neutral" ? null : { verdict: (t === "right" ? "help" : t === "demon" ? "destroy" : "takeover") as "help" | "destroy" | "takeover", label: "your path" };
import { getMartial } from "../game/martialEngine";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { swapGlide } from "../utils/foldMotion";
import { HuntingGrounds } from "./world/HuntingGrounds";
import { GroveList } from "./world/GroveList";
import { findDuelTarget, isVentureDuel } from "../game/martialEngine";
import { ventureDuelSpoils } from "../game/ventureDuel";
import { REALM_TARGETS, TRAINING_MISSIONS } from "../data/gameData";
import { WorldTravelView } from "./WorldTravelView";
import { SovereignCards } from "./world/SovereignCards";
import { ConcordCard, ConcordHall } from "./concord/ConcordHall";
import { concordOpen } from "../game/concord";
import { setConcordHall, useConcordHall } from "../utils/concordOpen";
import { CampaignPrepCard } from "./CampaignRunnerPanel";
import { CampaignScene } from "./world/CampaignScene";
import { domainArt, FRONTIER_ART } from "./world/art";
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
import { Button, FadeSwitch, FoldToggle, InkIcon, ItemIcon, Panel, ProgressBar, RibbonTabs, ribbonTapJustHappened, ScrollHeader, Seal, StatTile, Stagger, cx } from "./ui";
import { readyTributes } from "../game/domainTribute";
import { CombatPanel } from "./world/CombatPanel";
import { PartyBar } from "./world/PartyBar";
import { ArtThumb, LockedList, SupplyChips, Tag } from "./world/parts";
import { useSleek } from "../utils/uiStyle";
import { SleekCraftRow, SleekNeeds, type NeedSpec } from "./sect/SectParts";
import type { CostLine } from "../data/sectBuildings";

/** A supply line (data/sectBuildings costLines) as a Sleek need: the icon, the amount, red with "have N" when short. */
const lineNeed = (l: CostLine): NeedSpec => {
  const [prefix, key] = l.id.split(":");
  const kind = prefix === "pill" ? "pill" : prefix === "scroll" ? "scroll" : prefix === "herb" ? "crop" : prefix === "res" ? "resource" : undefined;
  return { kind, itemKey: key, stones: l.id === "stones", label: l.label, have: l.have, need: l.need };
};

const EXP_ORDER: ExpSubView[] = ["world", "raids", "groves", "training"];

/** "fame" moved to Character › Hero (App routes old links there). */
export type ExpSubView = "world" | "raids" | "groves" | "training";

interface ExpeditionsViewProps {
  /** "realms": the Realms tab (the sovereigns, their campaigns and halls); "world": World (map, hunt, expeditions). */
  section?: "world" | "realms";
  /** The Realms tab: the sovereign's hall open now (with the journey there, when just arrived). */
  realmHall?: { realmId: string; journey?: string; quiet?: boolean } | null;
  onEnterRealm?: (realmId: string) => void;
  /** A realm tapped on the World map: her hall on the Realms tab (or the tab itself, before her realm is yours). */
  onOpenRealm?: (realmId: string) => void;
  /** A realm whose campaign preparation should open as the page shows (the map's “Campaign ›”). */
  openPrepFor?: string | null;
  onPrepOpened?: () => void;
  onCloseRealmHall?: () => void;
  onHerPage?: (companionId: string) => void;
  /** A realm laid waste: its place on the World map. */
  onRealmRuins?: (realmId: string) => void;
  /** To World › Hunt (a campaign's prep sends you to train). */
  onOpenHunt?: () => void;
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
  onStartMission: (missionId: string) => void;
  onClaimMission: (missionIndex: number) => void;
  onVisitDomain: (companionId: string) => void;
  onTalkHere?: (companionId: string) => void;
  domainActions?: import("./world/DomainCourtPanel").DomainActions;
  /** Open this realm's court (from a companion's Next up): inside if you are there, else its place on the map. */
  openCourt?: string | null;
  onCourtOpened?: () => void;
  onReapDomainBenefit: (realmId: string) => void;
  /** Every ready sovereign's gift at once (Sovereigns header, Reap all). */
  onReapAllDomainBenefits?: () => void;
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
  section = "world",
  realmHall,
  onEnterRealm,
  onOpenRealm,
  openPrepFor,
  onPrepOpened,
  onCloseRealmHall,
  onHerPage,
  onRealmRuins,
  onOpenHunt,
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
  martialActions,
  onOpenCooking,
  onOpenSkill,
  onCombatAction,
  onToggleCombatSpeed,
  onToggleAutoScrolls,
  onResolveVictory,
  onResolveGroveVictory,
  onStartMission,
  onClaimMission,
  onVisitDomain,
  onTalkHere,
  domainActions,
  openCourt,
  onCourtOpened,
  onReapDomainBenefit,
  onReapAllDomainBenefits,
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
  // The game's own tick is the tab's clock (it moves every second): a second 1 s clock here re-rendered the whole
  // Hunt and Realms tabs twice a second (perf audit, Dec 2026).
  const [openedAt] = useState(() => Date.now());
  const now = Math.max(gameState.lastTickAt ?? 0, openedAt);
  const [prepTargetId, setPrepTargetId] = useState<string | null>(null);
  useEffect(() => {
    if (!openPrepFor) return;
    setPrepTargetId(openPrepFor);
    onPrepOpened?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openPrepFor]);
  /** The realm whose campaign scene you stepped out of (✕); it waits on the Campaigns tab. */
  const [steppedOut, setSteppedOut] = useState<string | null>(null);
  // The Concord of Thrones' hall (Realms tab), over everything while open.
  const concordHall = useConcordHall();
  const prevSubViewRef = useRef(subView);

  useLayoutEffect(() => {
    if (prevSubViewRef.current === subView) return;
    prevSubViewRef.current = subView;
    if (ribbonTapJustHappened()) return;
    return settle(() => scrollPageTop());
  }, [subView]);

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
      ? findDuelTarget(activeCombat.targetId, activeCombat.foeLevel)
      : null;

  // Duels and campaigns are measured against your Combat Level (the Martial overhaul), not your realm or sect.
  const combatPow = combatLevel(gameState);
  const sleek = useSleek();
  // A realm opens with its Mountain Gate level and when the main story sends you there (game/campaignGate.ts).
  const realmOpen = (t: RealmTarget) => grandGateLevel >= t.minGateLevel && campaignCalled(gameState, t);
  // Every realm you have won stays on the Realms tab, open or not; the rest wait sealed.
  const realmWon = (t: RealmTarget) => conqueredRealms.includes(t.id) || Boolean(realmStatus[t.id]);
  const shownRealms = REALM_TARGETS.filter((t) => realmOpen(t) || realmWon(t));
  // The thrones folded to slim banners (kept on this device); unset, they fold once more than three are open.
  const [foldPref, setFoldPref] = useState<boolean | null>(() => {
    try {
      const v = localStorage.getItem("dao.thronesFolded");
      return v === "1" ? true : v === "0" ? false : null;
    } catch {
      return null;
    }
  });
  const thronesFolded = foldPref ?? shownRealms.length > 3;
  const thronesRef = useRef<HTMLDivElement>(null);
  const foldThrones = (v: boolean) => {
    // Cards for banners: the new ones come in softly and what lies below glides (they swapped in one blink).
    if (thronesRef.current) swapGlide(thronesRef.current, () => flushSync(() => setFoldPref(v)));
    else setFoldPref(v);
    try {
      localStorage.setItem("dao.thronesFolded", v ? "1" : "0");
    } catch {
      // private window: kept until the app closes
    }
  };
  const lockedRealms = REALM_TARGETS.filter((t) => !realmOpen(t) && !realmWon(t));
  const wonRealms = REALM_TARGETS.filter(realmWon).length;
  // Sovereigns whose gift has come in (game/domainTribute.ts): Reap all takes them at once.
  const readyGifts = readyTributes(gameState, now).length;
  const prepTarget: RealmTarget | null = prepTargetId
    ? REALM_TARGETS.find((t) => t.id === prepTargetId) ?? null
    : null;

  // A campaign plays as a scene of its own once you embark (world/CampaignScene.tsx), its throne duel too; ✕ steps out
  // to this tab, where it waits (the card below the party).
  const campaign = gameState.activeCampaign ?? null;
  const campTarget = campaign ? REALM_TARGETS.find((t) => t.id === campaign.realmId) ?? null : null;
  const campaignDuel = Boolean(campaign && activeTarget && activeTarget.id === campaign.realmId);
  const sceneOpen = Boolean(campaign && campTarget) && subView === "raids" && (!activeCombat || campaignDuel) && steppedOut !== campaign?.realmId;

  const combatPanel =
    activeCombat && (activeTarget || activeGrove) ? (
        <CombatPanel
      dialogZ={campaignDuel ? 57 : undefined}
        combatStyle={getMartial(gameState).style}
        combat={activeCombat}
        game={gameState}
        onPickFood={martialActions ? (id) => martialActions.setProvision(id) : undefined}
        spoils={
          activeCombat.outcome !== "victory" || activeCombat.mode !== "grove"
            ? null
            : isVentureDuel(activeCombat.targetId)
              ? { stones: 0, resources: [], gear: ventureDuelSpoils(gameState, activeCombat) }
              : rollGroveSpoils(gameState, activeCombat)
        }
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
      />
    ) : null;

  // The Realms tab shows realm duels (patrols, a campaign's), World its hunt's.
  const showCombat = Boolean(combatPanel) && !campaignDuel && (section !== "realms" || !isGroveCombat);
  const partyBar = (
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
  );

  return (
    <div>
      {section === "world" && (
        <RibbonTabs<ExpSubView>
          label="World sections"
          value={subView}
          onChange={setSubView}
          tabs={[
            { id: "world", label: "World Map", badge: gameState.activeTravel ? true : undefined },
            { id: "groves", label: "Hunt" },
            {
              id: "training",
              label: "Expeditions",
              badge: activeMissions.length + (gameState.expeditions?.active && now >= gameState.expeditions.active.endsAt ? 1 : 0),
            },
          ].filter((t) => subTabOpen(gameState, "expeditions", t.id)) as { id: ExpSubView; label: string; badge?: number | boolean }[]}
        />
      )}

      <FadeSwitch switchKey={subView} index={EXP_ORDER.indexOf(subView)} className="space-y-4">
        {subView === "world" && (
          <WorldTravelView
            game={gameState}
            onOpenRealm={onOpenRealm}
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
            onTalkHere={onTalkHere}
            domainActions={domainActions}
            openCourt={openCourt}
            onCourtOpened={onCourtOpened}
          />
        )}

        {(subView === "raids" || subView === "groves") && (
          <>
            {showCombat && combatPanel}

            {subView === "raids" && campaign && campTarget && (
              <>
                {sceneOpen && (
                  <CampaignScene
                    game={gameState}
                    campaign={campaign}
                    target={campTarget}
                    playerPower={combatPow}
                    duelPanel={campaignDuel ? combatPanel : undefined}
                    onResolveChoice={onResolveCampaignChoice}
                    onLaunchBossDuel={onLaunchCampaignBoss}
                    onAbandonCampaign={onAbandonCampaign}
                    onClose={() => setSteppedOut(campaign.realmId)}
                  />
                )}
                {(!activeCombat || campaignDuel) && (
                  <Panel>
                    <button type="button" onClick={() => setSteppedOut(null)} className="pressable flex w-full items-center gap-3 text-left">
                      <ArtThumb src={domainArt(campTarget.id, "mid") ?? FRONTIER_ART} alt="" className="h-14 w-14" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-vermilion">
                          Campaign · {campaignDuel ? "III" : ["I", "II", "III"][Math.min(2, campaign.stageIndex)]} of III
                        </span>
                        <span className="block font-heading text-[16px] leading-snug text-ink">{campTarget.name}</span>
                        <span className="block text-[12px] text-ink-3">{campaignDuel ? "Duel under way" : `Squad HP ${campaign.heroHpPct}%`}</span>
                      </span>
                      <span className="shrink-0 text-[13px] font-semibold text-vermilion">Return ›</span>
                    </button>
                  </Panel>
                )}
              </>
            )}

            {subView === "raids" && !showCombat && (
              <>
                {section === "realms" && concordOpen(gameState) && <ConcordCard game={gameState} now={now} onOpen={() => setConcordHall(true)} />}
                <ScrollHeader
                  title="Sovereigns"
                  meta={`${wonRealms}/${REALM_TARGETS.length}`}
                  className="mb-0"
                  right={
                    shownRealms.length > 1 || readyGifts > 1 ? (
                      <span className="flex items-center gap-1">
                      {/* Ten thrones were twenty taps and ten cards a day (owner, Dec 2026): every gift at once, on one card. */}
                      {readyGifts > 1 && onReapAllDomainBenefits && (
                        <Button size="sm" variant="gold" onClick={onReapAllDomainBenefits}>
                          Reap all · {readyGifts}
                        </Button>
                      )}
                      {shownRealms.length > 1 && (
                      <button
                        type="button"
                        aria-label={thronesFolded ? "Show the thrones in full" : "Fold the thrones"}
                        aria-expanded={!thronesFolded}
                        onClick={() => foldThrones(!thronesFolded)}
                        className="pressable -my-1 grid min-h-[36px] min-w-[36px] place-items-center"
                      >
                        <FoldToggle open={!thronesFolded} />
                      </button>
                      )}
                      </span>
                    ) : undefined
                  }
                />
                {shownRealms.length === 0 && lockedRealms[0] && (
                  // Nothing open yet: say when the story sends you (campaigns wait for it, game/campaignGate.ts).
                  <p className="-mt-2 px-0.5 text-[12.5px] leading-snug text-ink-3">
                    {lockedRealms[0].name} opens at “{campaignCallBeat(lockedRealms[0])?.title ?? `Chapter ${lockedRealms[0].minChapter}`}”
                  </p>
                )}
                <div ref={thronesRef}>
                <SovereignCards
                  game={gameState}
                  now={now}
                  realms={shownRealms}
                  combatLevel={combatPow}
                  onPlan={setPrepTargetId}
                  onEnter={(id) => onEnterRealm?.(id)}
                  onRuins={(id) => onRealmRuins?.(id)}
                  onReap={onReapDomainBenefit}
                  onReturnToCampaign={() => setSteppedOut(null)}
                  compact={thronesFolded}
                />
                </div>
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
                {/* The party keeps its place below the thrones while a campaign is under way (it jumped to the top, so the page
                    re-laid itself at every embark and return); the Hunt tab has its own companion. */}
                {!campaignDuel && partyBar}
                {lockedRealms.length > 0 && (
                  <LockedList
                    title="Sealed realms"
                    rows={lockedRealms.map((t) => ({
                      id: t.id,
                      name: t.name,
                      sub: `${t.realmTier} · Lv\u00a0${t.recommendedPower}`,
                      req: grandGateLevel < t.minGateLevel ? `Gate Lv.${t.minGateLevel}` : `Story · ${campaignCallBeat(t)?.title ?? `Chapter ${t.minChapter}`}`,
                    }))}
                  />
                )}
              </>
            )}

            {subView === "groves" && !activeCombat && (
              <>
                {martialActions && <HuntingGrounds game={gameState} actions={martialActions} onOpenCooking={onOpenCooking} onOpenSkill={onOpenSkill} heroPortrait={protagonistPortrait} />}
                {martialActions && <GroveList game={gameState} actions={martialActions} gateLevel={grandGateLevel} />}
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
                            <Tag tone="gold">+{formatNum(patrolStones(gameState, mission))} stones</Tag>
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
                            <InkIcon name="stones" size={12} />+{formatNum(patrolStones(gameState, mission))}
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

      {section === "realms" && realmHall && (
        // Her hall, over everything (the journey there plays first): WorldTravelView builds its market, outpost and people.
        <WorldTravelView
          key={realmHall.realmId}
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
          onTalkHere={onTalkHere}
          domainActions={domainActions}
          hallOnly={realmHall.realmId}
          journey={realmHall.journey}
          hallQuiet={realmHall.quiet}
          onHallClosed={onCloseRealmHall}
          onHerPage={onHerPage}
        />
      )}

      {section === "realms" && concordHall && domainActions && (
        <ConcordHall game={gameState} now={now} onHold={domainActions.handleHoldSummit} onClose={() => setConcordHall(false)} />
      )}

      <CampaignPrepCard
        open={Boolean(prepTarget) && subView === "raids" && !activeCombat && !gameState.activeCampaign}
        game={gameState}
        target={prepTarget}
        playerPower={combatPow}
        onCancel={() => setPrepTargetId(null)}
        onHunt={() => {
          setPrepTargetId(null);
          if (section === "realms") onOpenHunt?.();
          else setSubView("groves");
        }}
        onOpenSkill={onOpenSkill}
        onPickFood={martialActions ? (id) => martialActions.setProvision(id) : undefined}
        onEmbark={(realmId) => {
          setPrepTargetId(null);
          setSteppedOut(null);
          onStartCampaign(realmId);
        }}
      />
    </div>
  );
};
