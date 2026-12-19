import { offerableRows } from "./skills/InnerArtsPages";
import { formatNum } from "../utils/formatNum";
import { itemSellPrice } from "../game/skillsEngine";
import type { OfferKind } from "../game/skillsEngine";
import React, { useEffect, useRef, useState } from "react";
import { scrollPageTop, settle } from "../utils/pageScroll";
import {
  CityDef,
  CropKey,
  GameState,
  MerchantStockItem,
  PillKey,
  ResourceKey,
  WorldNpcDef,
} from "../types/game";
import { CROPS, REALM_TARGETS, TECHNIQUES, getProtagonistPortraitUrl } from "../data/gameData";
import { FORGE_RECIPES, RESOURCES } from "../data/craftingData";
import {
  CITIES,
  MAX_ACTIVE_OUTPOSTS,
  cityDesc,
  REALM_OUTPOSTS,
  SECT_HOME_TRAVEL_SEC,
  getLocationDisplayName,
} from "../data/worldData";
import { formatDuration } from "../data/timedActions";
import { travelPlan } from "../data/worldTravel";
import { spendableLayerQi } from "../game/cultivationEngine";
import { calculateEconomyRates } from "../data/gameData";
import { DaoImg } from "./DaoImg";
import { Lock, SlidersHorizontal } from "lucide-react";
import {
  BackLink,
  Button,
  EmptyState,
  FadeSwitch,
  InkIcon,
  AmountPicker,
  ItemIcon,
  Panel,
  ProgressBar,
  RibbonTabs,
  ScrollHeader,
  Seal,
  Stagger,
  cx,
  FilterChips,
} from "./ui";
import type { ItemKind } from "./ui";
import { About, ArtThumb, LockedList, Tag } from "./world/parts";
import { useSleek } from "../utils/uiStyle";
import { FRONTIER_ART, SECT_ART, cityArt, cityShortName } from "./world/art";
import { InkWorldMap, WorldMapNode } from "./world/InkWorldMap";
import { PlaceSheet, REALM_SHORT } from "./world/PlaceSheet";
import { DomainCourtPanel } from "./world/DomainCourtPanel";
import { RealmHall } from "./world/RealmHall";
import { realmHall } from "../data/realmHalls";
import type { DomainActions } from "./world/DomainCourtPanel";
import { getDomainCourt, shortName } from "../data/domains";

interface WorldTravelViewProps {
  game: GameState;
  now: number;
  grandGateLevel: number;
  /** teleport = Shrink the Earth (Dao Tree skill): instant, costs Qi. */
  onStartTravel: (targetId: string, kind: "sect" | "city" | "realm", teleport?: boolean) => void;
  onBuyMerchantItem: (item: MerchantStockItem) => void;
  onBuyCityRecipe: (cityId: string) => void;
  onLearnCityTechnique: (cityId: string) => void;
  onCompleteSideQuest: (questId: string) => void;
  onToggleRealmOutpost: (realmId: string) => void;
  onVisitDomain: (companionId: string) => void;
  /** Talk with her where you stand (inside her hall): the talk opens over it and closing it brings you back. */
  onTalkHere?: (companionId: string) => void;
  /** Domain courts (hold court, petitions, pact, wedding). */
  domainActions?: DomainActions;
  /** Phase 7: sell surplus items to the city merchant. */
  onSellItem?: (kind: OfferKind, key: string, qty: number) => void;
  /** Open this realm's court: inside if you are there, else its place on the map (travel from its sheet). */
  openCourt?: string | null;
  onCourtOpened?: () => void;
  /** The Realms tab: only this sovereign's hall (you were carried there), closed with onHallClosed. */
  hallOnly?: string | null;
  onHallClosed?: () => void;
  /** Her escort's journey line, played as the hall opens. */
  journey?: string;
  /** Back in her hall from her page: no arrival again. */
  hallQuiet?: boolean;
  /** Her page, opened from her hall (the Realms tab). */
  onHerPage?: (companionId: string) => void;
}

type CityTab = "merchant" | "sell" | "guild" | "npcs";
type RealmTab = "court" | "outpost" | "merchant" | "npcs";
const CITY_TABS: CityTab[] = ["merchant", "sell", "guild", "npcs"];
const REALM_TABS: RealmTab[] = ["court", "outpost", "merchant", "npcs"];


const MERCHANT_KIND: Record<MerchantStockItem["kind"], ItemKind> = {
  resource: "resource",
  herb: "crop",
  seed: "seed",
  pill: "pill",
  scroll: "scroll",
  tool: "tool",
};

/** Gold travel bar that glides between the 1s ticks. */
const TravelBar: React.FC<{ pct: number; label: string }> = ({ pct, label }) => (
  <div
    role="progressbar"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={Math.round(pct)}
    className="h-2 w-full overflow-hidden rounded-full bg-ink-2/15"
  >
    <div
      className="h-full rounded-full bg-[linear-gradient(90deg,var(--gold),var(--gold-2))] w-full transition-transform duration-1000 ease-linear"
      style={{ transform: `translateX(${pct - 100}%)` }}
    />
  </div>
);

export const WorldTravelView: React.FC<WorldTravelViewProps> = ({
  game,
  now,
  grandGateLevel,
  onStartTravel,
  onBuyMerchantItem,
  onSellItem,
  onBuyCityRecipe,
  onLearnCityTechnique,
  onCompleteSideQuest,
  onToggleRealmOutpost,
  onVisitDomain,
  onTalkHere,
  domainActions,
  openCourt,
  onCourtOpened,
  hallOnly,
  onHallClosed,
  journey,
  hallQuiet,
  onHerPage,
}) => {
  const [inside, setInside] = useState(false);
  const [cityTab, setCityTab] = useState<CityTab>("merchant");
  const [realmTab, setRealmTab] = useState<RealmTab>("court");
  const [focusId, setFocusId] = useState<string | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<string | null>(null);
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  const activeTravel = game.activeTravel;
  const travelRemMs = activeTravel ? Math.max(0, activeTravel.endsAt - now) : 0;
  const travelTotalMs = activeTravel ? Math.max(1000, activeTravel.endsAt - activeTravel.startedAt) : 1000;
  // Aim one tick ahead so the 1s linear transition lands on time.
  const travelPct = activeTravel
    ? Math.min(100, ((travelTotalMs - Math.max(0, travelRemMs - 1000)) / travelTotalMs) * 100)
    : 0;

  const here = hallOnly || game.currentLocationId || "sect";
  // Phase 8 travel: walking time (Sword Flight from Foundation) or a Qi-paid teleport.
  const rates = calculateEconomyRates(game);
  const idleRate = rates.qiPerSec / Math.max(1, rates.cultivation.seclusionMult);
  const spendable = spendableLayerQi(game);
  const planFor = (id: string) => travelPlan(game, id, idleRate);
  const travelLabel = (id: string) => `${planFor(id).flight ? "Fly" : "Travel"} · ${formatDuration(planFor(id).seconds * 1000)}`;
  const currentCity = CITIES.find((c) => c.id === here) ?? null;
  const currentRealm = REALM_TARGETS.find((r) => r.id === here) ?? null;
  const currentRealmOutpost = currentRealm ? REALM_OUTPOSTS[currentRealm.id] ?? null : null;
  const canEnter = Boolean(currentCity || (currentRealm && currentRealmOutpost));
  const showInterior = inside && canEnter;

  // Leaving (or arriving somewhere new) always returns to the map.
  useEffect(() => {
    setInside(false);
  }, [here]);

  // Entering a city or a realm's court opens at its top (it kept the map's scroll and landed at the bottom: owner, Dec 2026).
  useEffect(() => {
    if (showInterior) return settle(() => scrollPageTop());
  }, [showInterior, here]);

  // A companion's Next up asked for her court.
  useEffect(() => {
    if (!openCourt) return;
    if (here === openCourt) {
      setInside(true);
      setRealmTab("court");
    } else {
      setSelectedPlace(openCourt);
    }
    onCourtOpened?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openCourt]);

  useEffect(() => {
    if (!focusId) return;
    const el = cardRefs.current[focusId];
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    const t = window.setTimeout(() => setFocusId(null), 1600);
    return () => window.clearTimeout(t);
  }, [focusId]);

  const activeOutpostCount = Object.values(game.realmOutposts ?? {}).filter((o) => o?.active).length;
  const completedRealms = REALM_TARGETS.filter(
    (t) => game.conqueredRealms.includes(t.id) || Boolean(game.realmStatus?.[t.id])
  );
  const sleek = useSleek();
  const openCities = CITIES.filter((c) => grandGateLevel >= c.minGateLevel);
  const lockedCities = CITIES.filter((c) => grandGateLevel < c.minGateLevel);

  const locationArt = currentCity
    ? cityArt(currentCity.id)
    : currentRealm
    ? game.companions.find((c) => c.id === currentRealm.linkedCompanionId)?.portraitUrl ?? FRONTIER_ART
    : SECT_ART;

  const canPayQuest = (quest: NonNullable<WorldNpcDef["quest"]>): boolean => {
    if (game.completedSideQuests.includes(quest.id)) return false;
    if (quest.reqStones && game.stones < quest.reqStones) return false;
    if (quest.reqResources) {
      for (const [k, amt] of Object.entries(quest.reqResources)) {
        if ((game.resources[k as ResourceKey] ?? 0) < (amt ?? 0)) return false;
      }
    }
    if (quest.reqHerbs) {
      for (const [k, amt] of Object.entries(quest.reqHerbs)) {
        if ((game.herbs[k as CropKey] ?? 0) < (amt ?? 0)) return false;
      }
    }
    if (quest.reqPills) {
      for (const [k, amt] of Object.entries(quest.reqPills)) {
        if ((game.pills[k as PillKey] ?? 0) < (amt ?? 0)) return false;
      }
    }
    return true;
  };

  const homeButton = (
    <Button
      variant="ghost"
      size="sm"
      disabled={Boolean(activeTravel)}
      onClick={() => onStartTravel("sect", "sect")}
      icon={<InkIcon name="sect" size={16} />}
    >
      Home · {formatDuration(planFor("sect").seconds * 1000)}
    </Button>
  );

  // ---------------------------------------------------------------------------
  // Shared interior blocks
  // ---------------------------------------------------------------------------

  /** `bare`: without its Panel, for a window of her paper in her realm's scene (RealmHall.tsx). */
  const wrapPanel = (bare: boolean, node: React.ReactNode) => (bare ? <>{node}</> : <Panel>{node}</Panel>);
  const renderMerchant = (merchantName: string, greeting: string, stock: MerchantStockItem[], bare = false) => wrapPanel(bare, <>
      <ScrollHeader title={merchantName} meta={`${stock.length} wares`} />
      <p className="-mt-1 mb-2 text-[12px] italic leading-snug text-ink-3">&ldquo;{greeting}&rdquo;</p>
      <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
        {stock.map((item) => {
          const owned = item.kind === "tool" && game.lifeSkills.toolsOwned.includes(item.itemKey);
          const canAfford = game.stones >= item.costStones && !owned;
          return (
            <li key={item.id} className="flex items-center gap-3 py-2.5 last:pb-0">
              <ItemIcon kind={MERCHANT_KIND[item.kind]} itemKey={item.itemKey} size={44} count={item.qty} info />
              <div className="min-w-0 flex-1">
                <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{item.name}</div>
                <div className="line-clamp-2 text-[11.5px] leading-snug text-ink-3">{item.desc}</div>
              </div>
              <Button
                variant="gold"
                size="sm"
                disabled={!canAfford}
                onClick={() => onBuyMerchantItem(item)}
                aria-label={`Buy ${item.qty}× ${item.name} for ${item.costStones} stones`}
                className="shrink-0 tabular-nums"
                icon={<InkIcon name="stones" size={14} />}
              >
                {owned ? "Owned" : item.costStones}
              </Button>
            </li>
          );
        })}
      </Stagger>
    </>);

  const renderPeople = (npcs: WorldNpcDef[], bare = false) => wrapPanel(bare, <>
      <ScrollHeader title="People" meta={`${npcs.length}`} />
      <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
        {npcs.map((npc) => {
          const q = npc.quest;
          const questDone = q ? game.completedSideQuests.includes(q.id) : false;
          const questReady = q ? canPayQuest(q) : false;
          return (
            <li key={npc.id} className="py-3 first:pt-0 last:pb-0">
              <div className="flex items-baseline gap-1.5">
                <span className="font-heading text-[14.5px] font-extrabold text-ink">{npc.name}</span>
                <span className="text-[11.5px] leading-snug text-ink-3">{npc.title}</span>
              </div>
              <p className="mt-0.5 text-[12.5px] italic leading-snug text-ink-2">&ldquo;{npc.greeting}&rdquo;</p>
              <About label="Lore & rumour">
                <p>{npc.lore}</p>
                <p className="mt-1 text-[#8a6418]">
                  <b>Rumour:</b> {npc.rumor}
                </p>
              </About>
              {q && (
                <div className="mt-1 rounded-md bg-paper-4 p-2.5">
                  <div className="flex items-center gap-2">
                    <Seal glyph={questDone ? "成" : "任"} tone={questDone ? "jade" : "gold"} size={22} />
                    <span className="min-w-0 flex-1 text-[13px] font-semibold text-ink">{q.title}</span>
                  </div>
                  <p className="mt-1 text-[12px] leading-snug text-ink-2">{q.prompt}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {q.rewardStones ? <Tag tone="gold">+{q.rewardStones} Stones</Tag> : null}
                    {q.rewardInsight ? <Tag tone="jade">+{q.rewardInsight} Insight</Tag> : null}
                    {q.rewardRenown ? <Tag tone="jade">+{q.rewardRenown} Renown</Tag> : null}
                    {q.rewardInfluence ? <Tag tone="violet">+{q.rewardInfluence} Influence</Tag> : null}
                    {q.rewardResources &&
                      Object.entries(q.rewardResources).map(([rk, rv]) => (
                        <Tag key={rk}>
                          +{rv} {RESOURCES[rk as ResourceKey]?.name ?? rk}
                        </Tag>
                      ))}
                  </div>
                  {questDone ? (
                    <p className="mt-1.5 text-[12px] italic text-jade">{q.completionLine}</p>
                  ) : (
                    <Button
                      variant="gold"
                      size="sm"
                      block
                      className="mt-2"
                      disabled={!questReady}
                      onClick={() => onCompleteSideQuest(q.id)}
                    >
                      {questReady ? "Deliver & claim" : "Gather the items"}
                    </Button>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </Stagger>
    </>);

  const interiorHeader = (title: string, subtitle: string, art: string, artClass?: string) => (
    <Panel padding="none" animate>
      <div className="relative h-36 w-full">
        <DaoImg
          src={art}
          alt=""
          className={cx("h-full w-full object-cover", artClass)}
          fallback={<div className="h-full w-full bg-paper-3" />}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#16171c]/90 via-[#16171c]/35 to-transparent" />
        <div className="absolute inset-x-3.5 bottom-3">
          <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-gold-2">Here</div>
          <h3 className="font-heading text-[20px] font-extrabold leading-tight text-[#fbfaf6]">{title}</h3>
          <p className="truncate text-[11.5px] text-[#e3dfd4]">{subtitle}</p>
        </div>
      </div>
    </Panel>
  );

  const backRow = (
    <div className="flex items-center justify-between gap-2">
      <BackLink label="World map" onClick={() => setInside(false)} aria-label="Back to the World map" />
      {homeButton}
    </div>
  );

  const renderCityInterior = (city: CityDef) => {
    const cityRecipe = FORGE_RECIPES.find((r) => r.id === city.exclusiveRecipeId);
    const cityTech = TECHNIQUES.find((t) => t.id === city.exclusiveTechniqueId);
    const hasRecipe = game.unlockedRecipes.includes(city.exclusiveRecipeId);
    const hasTech = game.unlockedTechniques.includes(city.exclusiveTechniqueId);
    return (
      <div className="space-y-4">
        {backRow}
        {interiorHeader(city.name, city.subtitle, cityArt(city.id))}
        <p className="px-0.5 text-[12.5px] leading-relaxed text-ink-2">{cityDesc(game, city)}</p>
        <RibbonTabs<CityTab>
          label="City quarters"
          value={cityTab}
          onChange={setCityTab}
          tabs={[
            { id: "merchant", label: "Buy" },
            { id: "sell", label: "Sell" },
            { id: "guild", label: "Arts" },
            { id: "npcs", label: `People` },
          ]}
        />
        <FadeSwitch switchKey={cityTab} index={CITY_TABS.indexOf(cityTab)}>
          {cityTab === "merchant" && renderMerchant(city.merchantName, city.merchantGreeting, city.merchantStock)}
          {cityTab === "sell" && <SellPanel game={game} merchantName={city.merchantName} onSell={onSellItem} />}
          {cityTab === "guild" && (
            <Panel>
              <ScrollHeader title="Exclusive arts" />
              <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
                {cityRecipe && (
                  <li className="py-3 first:pt-0 last:pb-0">
                    <div className="flex gap-3">
                      <ItemIcon kind="gear" itemKey={cityRecipe.slot} artKey={cityRecipe.id} size={48} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8a6418]">Forge blueprint</div>
                        <div className="font-heading text-[14.5px] font-extrabold leading-snug text-ink">{cityRecipe.name}</div>
                        <div className="text-[11.5px] tabular-nums text-jade">
                          T{cityRecipe.tier} {cityRecipe.slot} · +{cityRecipe.baseStats.power} Power · +{cityRecipe.baseStats.qiPerSecBonus} Qi/s
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-ink-3">{cityRecipe.desc}</p>
                      </div>
                    </div>
                    <Button
                      variant="gold"
                      size="sm"
                      block
                      className="mt-2 tabular-nums"
                      disabled={hasRecipe || game.stones < city.exclusiveRecipeCost}
                      onClick={() => onBuyCityRecipe(city.id)}
                    >
                      {hasRecipe ? "Learned · craft in the Forge" : `Buy blueprint · ${formatNum(city.exclusiveRecipeCost)} ◆`}
                    </Button>
                  </li>
                )}
                {cityTech && (
                  <li className="py-3 first:pt-0 last:pb-0">
                    <div className="flex gap-3">
                      <Seal glyph="法" tone="ink" size={48} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#593b8b]">Technique</div>
                        <div className="font-heading text-[14.5px] font-extrabold leading-snug text-ink">{cityTech.name}</div>
                        <div className="text-[11.5px] tabular-nums text-jade">
                          {cityTech.element ?? "Earth"} · {cityTech.qiPerSecMult}× Qi · +{cityTech.powerBonus} Power · +{cityTech.breakBonus}% Break
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-ink-3">{cityTech.desc}</p>
                      </div>
                    </div>
                    <Button
                      variant="primary"
                      size="sm"
                      block
                      className="mt-2 tabular-nums"
                      disabled={hasTech || game.realmIndex < cityTech.unlockRealm || game.stones < city.exclusiveTechniqueCost}
                      onClick={() => onLearnCityTechnique(city.id)}
                    >
                      {hasTech
                        ? "Learned · select in Character"
                        : game.realmIndex < cityTech.unlockRealm
                        ? `Needs realm tier ${cityTech.unlockRealm + 1}`
                        : `Study sutra · ${formatNum(city.exclusiveTechniqueCost)} ◆`}
                    </Button>
                  </li>
                )}
              </Stagger>
            </Panel>
          )}
          {cityTab === "npcs" && renderPeople(city.npcs)}
        </FadeSwitch>
      </div>
    );
  };

  const renderRealmInterior = () => {
    if (!currentRealm || !currentRealmOutpost) return null;
    const status = game.realmStatus?.[currentRealm.id] ?? "allied";
    const progress = game.realmOutposts?.[currentRealm.id] ?? { active: false, progressMs: 0, totalCycles: 0 };
    const isDestroyed = status === "destroyed";
    const effCycleSec = isDestroyed
      ? Math.round(currentRealmOutpost.gatherCycleSec * 1.8)
      : currentRealmOutpost.gatherCycleSec;
    const cyclePct = Math.min(100, (progress.progressMs / (effCycleSec * 1000)) * 100);
    const primaryRes = RESOURCES[currentRealmOutpost.primaryDrop.key];
    const secDrop = currentRealmOutpost.secondaryDrop;
    const secLabel = secDrop
      ? secDrop.kind === "herb"
        ? CROPS[secDrop.key as CropKey]?.name ?? secDrop.key
        : RESOURCES[secDrop.key as ResourceKey]?.name ?? secDrop.key
      : null;
    const rulerComp = game.companions.find((c) => c.id === currentRealm.linkedCompanionId);
    const statusLabel = status === "dominated" ? "Dominated vassal" : status === "destroyed" ? "Scavenged ruins" : "Allied domain";
    const atMax = !progress.active && activeOutpostCount >= MAX_ACTIVE_OUTPOSTS;
    const hasCourt = Boolean(domainActions && getDomainCourt(currentRealm.id) && !isDestroyed);
    const tabNow: RealmTab = realmTab === "court" && !hasCourt ? "outpost" : realmTab;
    const outpostBody = (bare: boolean) =>
      wrapPanel(
        bare,
        <>
              <ScrollHeader title={currentRealmOutpost.outpostName} meta={`${activeOutpostCount}/${MAX_ACTIVE_OUTPOSTS} active`} />
              <div className="flex items-center gap-3">
                <ItemIcon kind="resource" itemKey={currentRealmOutpost.primaryDrop.key} size={48} info />
                <p className="min-w-0 flex-1 text-[12.5px] leading-snug text-ink-2">
                  <b className="text-ink">
                    +{currentRealmOutpost.primaryDrop.qty} {primaryRes.name}
                  </b>{" "}
                  every {effCycleSec}s
                  {secDrop && secLabel ? ` · ${Math.round(secDrop.chance * 100)}% +${secDrop.qty} ${secLabel}` : ""}
                  {isDestroyed ? " (slower on ruins)" : ""}
                </p>
              </div>
              {progress.active && (
                <div className="mt-3">
                  <div className="mb-1 flex justify-between text-[11.5px] text-ink-3">
                    <span>Gathering · offline too</span>
                    <span className="tabular-nums">{progress.totalCycles}× collected</span>
                  </div>
                  <ProgressBar value={cyclePct / 100} label="Outpost cycle" />
                </div>
              )}
              <div className="mt-3 flex gap-2">
                <Button
                  variant={progress.active ? "ghost" : "primary"}
                  size="sm"
                  className="flex-1"
                  disabled={atMax}
                  onClick={() => onToggleRealmOutpost(currentRealm.id)}
                >
                  {progress.active ? "Pause outpost" : atMax ? `Max ${MAX_ACTIVE_OUTPOSTS} active` : "Start outpost"}
                </Button>
                {!isDestroyed && rulerComp && (
                  <Button variant="ghost" size="sm" onClick={() => onVisitDomain(rulerComp.id)}>
                    Talk to {shortName(rulerComp.name)}
                  </Button>
                )}
              </div>
        </>
      );

    // A realm whose sovereign holds court is entered as her realm: a scene of its own over the whole screen, in her
    // colours (world/RealmHall.tsx), with her outpost, trader and people among its rooms. ✕ goes back to the map.
    if (hasCourt && domainActions && realmHall(currentRealm.id)) {
      return (
        <RealmHall
          game={game}
          realmId={currentRealm.id}
          now={now}
          actions={domainActions}
          onTalk={onTalkHere ?? onVisitDomain}
          onClose={() => (hallOnly ? onHallClosed?.() : setInside(false))}
          journey={hallOnly ? journey : undefined}
          quiet={Boolean(hallOnly && hallQuiet)}
          onHerPage={hallOnly && onHerPage && rulerComp ? () => onHerPage(rulerComp.id) : undefined}
          quarters={{
            outpost: { name: currentRealmOutpost.outpostName, note: progress.active ? `${progress.totalCycles}× gathered` : "Idle", body: outpostBody(true) },
            market: {
              name: currentRealmOutpost.merchantName,
              note: `${currentRealmOutpost.merchantStock.length} wares`,
              body: renderMerchant(currentRealmOutpost.merchantName, `Allied wares from ${currentRealm.name}, Sect Master!`, currentRealmOutpost.merchantStock, true),
            },
            people: { name: "People", note: `${currentRealmOutpost.npcs.length} here`, body: renderPeople(currentRealmOutpost.npcs, true) },
          }}
        />
      );
    }

    return (
      <div className="space-y-4">
        {backRow}
        {interiorHeader(currentRealm.name, statusLabel, rulerComp?.portraitUrl ?? FRONTIER_ART, "object-[50%_20%]")}
        <RibbonTabs<RealmTab>
          label="Realm quarters"
          value={tabNow}
          onChange={setRealmTab}
          tabs={[
            ...(hasCourt ? [{ id: "court" as const, label: "Her Court" }] : []),
            { id: "outpost", label: "Outpost" },
            { id: "merchant", label: "Trader" },
            { id: "npcs", label: "People" },
          ]}
        />
        <FadeSwitch switchKey={tabNow} index={REALM_TABS.indexOf(tabNow)}>
          {tabNow === "court" && domainActions && (
            <DomainCourtPanel game={game} realmId={currentRealm.id} now={now} actions={domainActions} onTalk={onVisitDomain} />
          )}
          {tabNow === "outpost" && outpostBody(false)}
          {tabNow === "merchant" &&
            (isDestroyed ? (
              <Panel>
                <EmptyState glyph="廢" title="No traders remain" body="The spirit veins were pillaged and the merchants scattered." />
              </Panel>
            ) : (
              renderMerchant(
                currentRealmOutpost.merchantName,
                `Allied wares from ${currentRealm.name}, Sect Master!`,
                currentRealmOutpost.merchantStock
              )
            ))}
          {tabNow === "npcs" &&
            (isDestroyed ? (
              <Panel>
                <EmptyState glyph="廢" title="Silent ruins" body="The realm's court fled after the plunder." />
              </Panel>
            ) : (
              renderPeople(currentRealmOutpost.npcs)
            ))}
        </FadeSwitch>
      </div>
    );
  };

  const hasHall = (id: string) =>
    Boolean(domainActions && getDomainCourt(id) && realmHall(id) && REALM_OUTPOSTS[id] && game.realmStatus?.[id] !== "destroyed");
  // The Realms tab: her hall alone (nothing when it can't stand: the tab shows its list).
  if (hallOnly) return currentRealm && hasHall(currentRealm.id) ? renderRealmInterior() : null;

  if (showInterior) {
    return (
      <FadeSwitch switchKey={`inside-${here}`} index={1}>
        {currentCity ? renderCityInterior(currentCity) : renderRealmInterior()}
      </FadeSwitch>
    );
  }

  // ---------------------------------------------------------------------------
  // Map view
  // ---------------------------------------------------------------------------

  // Phase 8: the ink travel map. Every place is a landmark; tap one to travel, teleport or enter.
  const mapNodes: WorldMapNode[] = [
    { id: "sect", kind: "sect", name: "Cloudpeak Sect", short: "Your Sect", locked: false, here: here === "sect", destination: activeTravel?.targetId === "sect" },
    ...CITIES.map((c) => ({
      id: c.id,
      kind: "city" as const,
      name: c.name,
      short: cityShortName(c.id, c.name),
      locked: grandGateLevel < c.minGateLevel,
      lockReason: `Gate Lv.${c.minGateLevel}`,
      here: here === c.id,
      destination: activeTravel?.targetId === c.id,
    })),
    ...REALM_TARGETS.map((t) => {
      const status = game.realmStatus?.[t.id] ?? (game.conqueredRealms.includes(t.id) ? "allied" : null);
      return {
        id: t.id,
        kind: "realm" as const,
        name: t.name,
        short: REALM_SHORT[t.id] ?? t.name.split(" ").slice(0, 2).join(" "),
        locked: !status || !REALM_OUTPOSTS[t.id],
        lockReason: "Win its campaign",
        status,
        here: here === t.id,
        destination: activeTravel?.targetId === t.id,
      };
    }),
  ];
  const selected = mapNodes.find((n) => n.id === selectedPlace) ?? null;

  return (
    <div className="space-y-4">
      <Panel padding="none" animate>
        <InkWorldMap
          nodes={mapNodes}
          selectedId={selectedPlace}
          onSelect={setSelectedPlace}
          travel={activeTravel ? { fromId: here, toId: activeTravel.targetId, progress: travelPct / 100 } : null}
          travellerPortrait={getProtagonistPortraitUrl(game.protagonist?.equippedCostumeId ?? "", game.protagonist?.poseId)}
        />
        <div className="flex items-center gap-3 p-3">
          <ArtThumb src={locationArt} alt="" className="h-11 w-11" imgClassName="object-top" />
          <div className="min-w-0 flex-1">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-3">
              {activeTravel ? "Travelling to" : "Here"}
            </div>
            <div className="line-clamp-2 font-heading text-[15.5px] font-extrabold leading-snug text-ink">
              {getLocationDisplayName(activeTravel ? activeTravel.targetId : here)}
            </div>
          </div>
          {activeTravel ? (
            <span className="shrink-0 text-[13px] font-bold tabular-nums text-[#8a6418]">{formatDuration(travelRemMs)}</span>
          ) : canEnter ? (
            <Button variant={sleek ? "ghost" : "primary"} size="sm" onClick={() => setInside(true)} className={cx("shrink-0", sleek && "!text-vermilion")}>
              Enter
            </Button>
          ) : null}
        </div>
        {activeTravel && (
          <div className="px-3 pb-3.5">
            <TravelBar pct={travelPct} label="Travel progress" />
            {!sleek && <p className="mt-1 text-[11px] text-ink-3">Goes on offline</p>}
          </div>
        )}
        {!activeTravel && here !== "sect" && <div className="-mt-1 px-3 pb-3">{homeButton}</div>}
      </Panel>

      {/* Cities: one line each (the map above already shows where they lie). */}
      <ScrollHeader title="Cities" meta={sleek ? `${openCities.length}/${CITIES.length}` : `${openCities.length}/${CITIES.length} · merchants, blueprints & sutras`} className="mb-0 mt-1" />
      <Panel padding="none">
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {openCities.map((city) => {
            const isHere = here === city.id;
            const travelingHere = activeTravel?.targetId === city.id;
            return (
              <li
                key={city.id}
                ref={(el) => {
                  cardRefs.current[city.id] = el;
                }}
                className={cx(
                  "flex items-center gap-3 px-3 py-2 transition-shadow duration-300",
                  focusId === city.id && "shadow-[inset_0_0_0_2px_var(--gold)]"
                )}
              >
                <ArtThumb src={cityArt(city.id)} alt="" className="h-10 w-10" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="min-w-0 truncate font-heading text-[14.5px] font-bold leading-snug text-ink">{city.name}</span>
                    {isHere && <Tag tone="vermilion">Here</Tag>}
                  </div>
                  {travelingHere ? (
                    <div className="mt-1 flex items-center gap-2">
                      <TravelBar pct={travelPct} label={`Travel to ${city.name}`} />
                      <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-[#8a6418]">{formatDuration(travelRemMs)}</span>
                    </div>
                  ) : (
                    <p className="truncate text-[11.5px] leading-snug text-[#8a6418]">{city.subtitle}</p>
                  )}
                </div>
                {isHere ? (
                  <Button variant={sleek ? "ghost" : "primary"} size="sm" onClick={() => setInside(true)} className={cx("shrink-0", sleek && "!text-vermilion")}>
                    Enter
                  </Button>
                ) : travelingHere ? null : (
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={Boolean(activeTravel)}
                    onClick={() => onStartTravel(city.id, "city")}
                    className="shrink-0 tabular-nums"
                  >
                    {travelLabel(city.id)}
                  </Button>
                )}
              </li>
            );
          })}
        </Stagger>
      </Panel>
      {lockedCities.length > 0 && (
        <LockedList
          title="Uncharted cities"
          rows={lockedCities.map((c) => ({
            id: c.id,
            name: c.name,
            sub: c.subtitle,
            req: `Gate Lv.${c.minGateLevel}`,
          }))}
        />
      )}

      {/* Realm outposts */}
      <ScrollHeader
        title="Realm outposts"
        meta={completedRealms.length === 0 ? "none yet" : `${activeOutpostCount}/${MAX_ACTIVE_OUTPOSTS} active`}
        className="mb-0 mt-1"
      />
      {completedRealms.length === 0 ? (
        <p className="-mt-2 flex items-center gap-1.5 px-0.5 text-[12px] leading-snug text-ink-3">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Needs a won campaign · traders, idle outpost
        </p>
      ) : (
      <Panel>
        {(
          <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
            {completedRealms.map((realm) => {
              const outpost = REALM_OUTPOSTS[realm.id];
              const isActive = Boolean(game.realmOutposts?.[realm.id]?.active);
              const isHere = here === realm.id;
              const status = game.realmStatus?.[realm.id] ?? "allied";
              const travelingHere = activeTravel?.targetId === realm.id;
              if (sleek)
                return (
                  <li
                    key={realm.id}
                    ref={(el) => {
                      cardRefs.current[realm.id] = el;
                    }}
                    className={cx("flex items-center gap-3 py-2.5 first:pt-0 last:pb-0 transition-shadow duration-300", focusId === realm.id && "shadow-[inset_0_0_0_2px_var(--gold)]")}
                  >
                    {outpost ? <ItemIcon kind="resource" itemKey={outpost.primaryDrop.key} size={44} info /> : <Seal glyph="域" tone="muted" size={44} />}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[14px] font-semibold leading-tight text-ink">{realm.name}</div>
                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        <Tag tone={status === "dominated" ? "violet" : status === "destroyed" ? "vermilion" : "jade"}>
                          <span className="capitalize">{status}</span>
                        </Tag>
                        <Tag>{formatDuration(planFor(realm.id).seconds * 1000)}</Tag>
                        {isActive && <Tag tone="jade">Gathering</Tag>}
                        {isHere && <Tag tone="vermilion">Here</Tag>}
                      </div>
                    </div>
                    {isHere ? (
                      <Button variant="ghost" size="sm" className="shrink-0" onClick={() => setInside(true)}>
                        Enter
                      </Button>
                    ) : (
                      <Button variant="ghost" size="sm" className="shrink-0" disabled={Boolean(activeTravel)} onClick={() => onStartTravel(realm.id, "realm")}>
                        {travelingHere ? "En route" : "Travel"}
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className={cx("shrink-0", !isActive && activeOutpostCount < MAX_ACTIVE_OUTPOSTS && "!text-vermilion")}
                      disabled={!isActive && activeOutpostCount >= MAX_ACTIVE_OUTPOSTS}
                      onClick={() => onToggleRealmOutpost(realm.id)}
                    >
                      {isActive ? "Pause" : "Deploy"}
                    </Button>
                  </li>
                );
              return (
                <li
                  key={realm.id}
                  ref={(el) => {
                    cardRefs.current[realm.id] = el;
                  }}
                  className={cx("py-3 first:pt-0 last:pb-0 transition-shadow duration-300", focusId === realm.id && "shadow-[inset_0_0_0_2px_var(--gold)]")}
                >
                  <div className="flex items-center gap-3">
                    {outpost ? (
                      <ItemIcon kind="resource" itemKey={outpost.primaryDrop.key} size={44} info />
                    ) : (
                      <Seal glyph="域" tone="muted" size={44} />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[13.5px] font-semibold text-ink">{realm.name}</div>
                      <div className="flex flex-wrap items-center gap-1 text-[11.5px] text-ink-3">
                        <span className="capitalize">{status}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{formatDuration(planFor(realm.id).seconds * 1000)}</span>
                        {isActive && <Tag tone="jade">Gathering</Tag>}
                        {isHere && <Tag tone="vermilion">Here</Tag>}
                      </div>
                    </div>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {isHere ? (
                      <Button variant="ghost" size="sm" onClick={() => setInside(true)}>
                        Enter
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="sm"
                        disabled={Boolean(activeTravel)}
                        onClick={() => onStartTravel(realm.id, "realm")}
                      >
                        {travelingHere ? "On the road" : "Travel here"}
                      </Button>
                    )}
                    <Button
                      variant={isActive ? "ghost" : "primary"}
                      size="sm"
                      disabled={!isActive && activeOutpostCount >= MAX_ACTIVE_OUTPOSTS}
                      onClick={() => onToggleRealmOutpost(realm.id)}
                    >
                      {isActive ? "Pause outpost" : "Deploy outpost"}
                    </Button>
                  </div>
                </li>
              );
            })}
          </Stagger>
        )}
      </Panel>
      )}
      <PlaceSheet
        node={selected}
        game={game}
        here={here}
        traveling={Boolean(activeTravel)}
        canEnter={canEnter}
        plan={selected ? planFor(selected.id) : null}
        spendableQi={spendable}
        onClose={() => setSelectedPlace(null)}
        onEnter={() => {
          setSelectedPlace(null);
          setInside(true);
        }}
        onTravel={(teleport) => {
          if (!selected) return;
          onStartTravel(selected.id, selected.kind, teleport);
          setSelectedPlace(null);
        }}
        onShowCard={() => {
          if (!selected) return;
          setFocusId(selected.id);
          setSelectedPlace(null);
        }}
      />
    </div>
  );
};

// --- Phase 7: sell surplus to city merchants ---------------------------------------------

type SellFilter = "materials" | "herbs" | "dishes" | "pills" | "talismans";

const SellPanel: React.FC<{
  game: GameState;
  merchantName: string;
  onSell?: (kind: OfferKind, key: string, qty: number) => void;
}> = ({ game, merchantName, onSell }) => {
  const [filter, setFilter] = useState<SellFilter>("materials");
  const rows = offerableRows(game, filter);
  // The row whose amount is being chosen on the wheel (ui/AmountPicker), kept while the sheet closes.
  const [pickKey, setPickKey] = useState<string | null>(null);
  const lastPick = useRef<(typeof rows)[number] | null>(null);
  const picked = rows.find((r) => `${r.kind}-${r.key}` === pickKey) ?? null;
  if (picked) lastPick.current = picked;
  const pick = picked ?? lastPick.current;
  return (
    <Panel>
      <ScrollHeader title="Sell surplus" meta={merchantName} />
      <FilterChips<SellFilter>
        label="What to sell"
        value={filter}
        onChange={setFilter}
        options={[
          { id: "materials", label: "Materials" },
          { id: "herbs", label: "Herbs" },
          { id: "dishes", label: "Dishes" },
          { id: "pills", label: "Pills" },
          { id: "talismans", label: "Talismans" },
        ]}
      />
      {rows.length === 0 ? (
        <p className="py-3 text-center text-[12.5px] text-ink-3">Nothing to sell</p>
      ) : (
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {rows.map((r) => {
            const price = itemSellPrice(r.kind, r.key);
            return (
              <li key={`${r.kind}-${r.key}`} className="flex items-center gap-2.5 py-2 first:pt-0 last:pb-0">
                <ItemIcon kind={r.icon} itemKey={r.key} size={38} info />
                <div className="min-w-0 flex-1">
                  <div className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{r.name}</div>
                  <div className="text-[11px] tabular-nums text-ink-3">
                    ×{formatNum(r.have)} · {price} stones each
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => onSell?.(r.kind, r.key, 1)} aria-label={`Sell one ${r.name}`}>
                  1
                </Button>
                {r.have > 2 && (
                  <Button variant="ghost" size="sm" className="!px-2.5" onClick={() => setPickKey(`${r.kind}-${r.key}`)} aria-label={`Choose how many ${r.name} to sell`}>
                    <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  </Button>
                )}
                <Button variant="gold" size="sm" onClick={() => onSell?.(r.kind, r.key, r.have)} aria-label={`Sell all ${r.name} for ${price * r.have} stones`}>
                  All
                </Button>
              </li>
            );
          })}
        </Stagger>
      )}
      <AmountPicker
        open={Boolean(picked)}
        onClose={() => setPickKey(null)}
        title={pick?.name ?? ""}
        leading={pick ? <ItemIcon kind={pick.icon} itemKey={pick.key} size={40} /> : undefined}
        subtitle={pick ? `×${formatNum(pick.have)} held · ${itemSellPrice(pick.kind, pick.key)} stones each` : undefined}
        max={pick?.have ?? 1}
        initial={Math.max(1, Math.floor((pick?.have ?? 2) / 2))}
        summary={(n) => (pick ? `${formatNum(n * itemSellPrice(pick.kind, pick.key))} stones` : null)}
        confirmLabel={(n) => `Sell ×${n.toLocaleString("en-GB")}`}
        onConfirm={(n) => pick && onSell?.(pick.kind, pick.key, n)}
      />
    </Panel>
  );
};
