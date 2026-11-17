import React, { useState } from "react";
import {
  MapPin,
  Navigation,
  ShoppingBag,
  BookOpen,
  Users,
  Hammer,
  Sparkles,
  CheckCircle2,
  Pickaxe,
  Lock,
  Home,
  Compass,
  Clock,
  MessageCircle,
} from "lucide-react";
import {
  CityDef,
  CropKey,
  GameState,
  MerchantStockItem,
  PillKey,
  ResourceKey,
  WorldNpcDef,
} from "../types/game";
import { CROPS, REALM_TARGETS, TECHNIQUES } from "../data/gameData";
import { FORGE_RECIPES, RESOURCES } from "../data/craftingData";
import {
  CITIES,
  MAX_ACTIVE_OUTPOSTS,
  REALM_OUTPOSTS,
  SECT_HOME_TRAVEL_SEC,
  getLocationDisplayName,
} from "../data/worldData";
import { formatDuration } from "../data/timedActions";

interface WorldTravelViewProps {
  game: GameState;
  now: number;
  grandGateLevel: number;
  onStartTravel: (targetId: string, kind: "sect" | "city" | "realm") => void;
  onBuyMerchantItem: (item: MerchantStockItem) => void;
  onBuyCityRecipe: (cityId: string) => void;
  onLearnCityTechnique: (cityId: string) => void;
  onCompleteSideQuest: (questId: string) => void;
  onToggleRealmOutpost: (realmId: string) => void;
  onVisitDomain: (companionId: string) => void;
}

export const WorldTravelView: React.FC<WorldTravelViewProps> = ({
  game,
  now,
  grandGateLevel,
  onStartTravel,
  onBuyMerchantItem,
  onBuyCityRecipe,
  onLearnCityTechnique,
  onCompleteSideQuest,
  onToggleRealmOutpost,
  onVisitDomain,
}) => {
  const [cityTab, setCityTab] = useState<"merchant" | "guild" | "npcs">("merchant");
  const [realmTab, setRealmTab] = useState<"outpost" | "merchant" | "npcs">("outpost");

  const activeTravel = game.activeTravel;
  const travelRemMs = activeTravel ? Math.max(0, activeTravel.endsAt - now) : 0;
  const travelTotalMs = activeTravel
    ? Math.max(1000, activeTravel.endsAt - activeTravel.startedAt)
    : 1000;
  const travelPct = activeTravel
    ? Math.min(100, ((travelTotalMs - travelRemMs) / travelTotalMs) * 100)
    : 0;

  const currentCity = CITIES.find((c) => c.id === game.currentLocationId) ?? null;
  const currentRealm =
    REALM_TARGETS.find((r) => r.id === game.currentLocationId) ?? null;
  const currentRealmOutpost = currentRealm
    ? REALM_OUTPOSTS[currentRealm.id] ?? null
    : null;

  const activeOutpostCount = Object.values(game.realmOutposts ?? {}).filter(
    (o) => o?.active
  ).length;

  const completedRealms = REALM_TARGETS.filter(
    (t) =>
      game.conqueredRealms.includes(t.id) ||
      Boolean(game.realmStatus?.[t.id])
  );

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

  const renderMerchantCard = (
    merchantName: string,
    greeting: string,
    stock: MerchantStockItem[]
  ) => (
    <div className="space-y-2.5">
      <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-3 py-2 text-xs">
        <span className="font-semibold text-[#a46a10]">{merchantName}:</span>{" "}
        <span className="italic text-[#5c5243]">&ldquo;{greeting}&rdquo;</span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {stock.map((item) => {
          const canAfford = game.stones >= item.costStones;
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-semibold text-[#221d18]">
                    {item.qty}x {item.name}
                  </span>
                  <span className="shrink-0 font-mono text-xs font-semibold text-[#a46a10]">
                    {item.costStones} Stones
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#5c5243]">{item.desc}</p>
              </div>
              <button
                type="button"
                disabled={!canAfford}
                onClick={() => onBuyMerchantItem(item)}
                className="btn-jade-sheen mt-2.5 flex min-h-[36px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3 py-1 text-xs font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{canAfford ? "Purchase" : "Not Enough Stones"}</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderNpcList = (npcs: WorldNpcDef[]) => (
    <div className="space-y-3">
      {npcs.map((npc) => {
        const q = npc.quest;
        const questDone = q ? game.completedSideQuests.includes(q.id) : false;
        const questReady = q ? canPayQuest(q) : false;
        return (
          <div
            key={npc.id}
            className="rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3.5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-1">
              <div className="flex items-center gap-1.5">
                <MessageCircle className="h-3.5 w-3.5 text-[#a46a10]" />
                <span className="text-xs font-semibold text-[#221d18]">
                  {npc.name}
                </span>
                <span className="text-[11px] text-[#5c5243]">· {npc.title}</span>
              </div>
            </div>
            <p className="mt-1.5 text-xs italic text-[#221d18]">
              &ldquo;{npc.greeting}&rdquo;
            </p>
            <p className="mt-1.5 text-[11px] text-[#5c5243]">
              <strong className="text-[#221d18]">Local Lore:</strong> {npc.lore}
            </p>
            <p className="mt-1 rounded-md border border-[#d8c08a] bg-[#f9efdc] px-2.5 py-1.5 text-[11px] text-[#7a4b09]">
              <strong>Expedition Rumor:</strong> {npc.rumor}
            </p>

            {q && (
              <div className="mt-2.5 rounded-lg border border-[#c9b99c] bg-[#faf5ea] p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#1b7a58]">
                    Side Quest: {q.title}
                  </span>
                  {questDone && (
                    <span className="flex items-center gap-1 text-[11px] font-semibold text-[#145c42]">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] text-[#5c5243]">{q.prompt}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5 font-mono text-[10px] text-[#221d18]">
                  {q.rewardStones ? (
                    <span className="rounded bg-[#f1e9d7] px-1.5 py-0.5">
                      +{q.rewardStones} Stones
                    </span>
                  ) : null}
                  {q.rewardInsight ? (
                    <span className="rounded bg-[#e4f2eb] px-1.5 py-0.5 text-[#145c42]">
                      +{q.rewardInsight} Dao Insight
                    </span>
                  ) : null}
                  {q.rewardRenown ? (
                    <span className="rounded bg-[#e4f2eb] px-1.5 py-0.5 text-[#145c42]">
                      +{q.rewardRenown} Renown
                    </span>
                  ) : null}
                  {q.rewardInfluence ? (
                    <span className="rounded bg-[#efe9f7] px-1.5 py-0.5 text-[#492f75]">
                      +{q.rewardInfluence} Influence
                    </span>
                  ) : null}
                  {q.rewardResources &&
                    Object.entries(q.rewardResources).map(([rk, rv]) => (
                      <span
                        key={rk}
                        className="rounded bg-[#f9efdc] px-1.5 py-0.5 text-[#8a570b]"
                      >
                        +{rv} {RESOURCES[rk as ResourceKey]?.name ?? rk}
                      </span>
                    ))}
                </div>
                {!questDone ? (
                  <button
                    type="button"
                    disabled={!questReady}
                    onClick={() => onCompleteSideQuest(q.id)}
                    className="btn-amber-sheen mt-2 min-h-[36px] w-full rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1 text-xs font-semibold text-white hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {questReady ? "Deliver & Claim Reward" : "Gather Required Items"}
                  </button>
                ) : (
                  <p className="mt-1.5 text-[11px] italic text-[#145c42]">
                    {q.completionLine}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  const renderCityInterior = (city: CityDef) => {
    const cityRecipe = FORGE_RECIPES.find((r) => r.id === city.exclusiveRecipeId);
    const cityTech = TECHNIQUES.find((t) => t.id === city.exclusiveTechniqueId);
    const hasRecipe = game.unlockedRecipes.includes(city.exclusiveRecipeId);
    const hasTech = game.unlockedTechniques.includes(city.exclusiveTechniqueId);

    return (
      <section className="rounded-xl border border-[#c9b99c] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1b7a58]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Currently Visiting</span>
            </div>
            <h3
              className="mt-0.5 text-base font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {city.name}
            </h3>
            <p className="text-[11px] text-[#5c5243]">{city.subtitle}</p>
          </div>

          <button
            type="button"
            disabled={Boolean(activeTravel)}
            onClick={() => onStartTravel("sect", "sect")}
            className="flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 py-1.5 text-xs font-semibold text-[#221d18] hover:border-[#a46a10] disabled:opacity-45"
          >
            <Home className="h-3.5 w-3.5 text-[#a46a10]" />
            <span>Return to Sect ({SECT_HOME_TRAVEL_SEC}s)</span>
          </button>
        </div>

        <p className="mt-2 text-xs text-[#5c5243]">{city.desc}</p>

        <div className="mt-3 grid grid-cols-3 gap-1 rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] p-1">
          {[
            { id: "merchant" as const, label: "Merchant" },
            { id: "guild" as const, label: "Exclusive Arts" },
            { id: "npcs" as const, label: `NPCs (${city.npcs.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setCityTab(t.id)}
              className={`min-h-[36px] rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
                cityTab === t.id
                  ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
                  : "text-[#5c5243] hover:text-[#221d18]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-3">
          {cityTab === "merchant" &&
            renderMerchantCard(city.merchantName, city.merchantGreeting, city.merchantStock)}

          {cityTab === "guild" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {cityRecipe && (
                <div className="flex flex-col justify-between rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3.5">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#a46a10]">
                      <Hammer className="h-3.5 w-3.5" />
                      <span>City Forge Blueprint</span>
                    </div>
                    <h4 className="mt-1 text-sm font-semibold text-[#221d18]">
                      {cityRecipe.name}
                    </h4>
                    <p className="mt-0.5 text-[11px] text-[#5c5243]">
                      Tier {cityRecipe.tier} {cityRecipe.slot} · +{cityRecipe.baseStats.power} Base Power · +{cityRecipe.baseStats.qiPerSecBonus} Qi/s
                    </p>
                    <p className="mt-1 text-[11px] text-[#5c5243]">{cityRecipe.desc}</p>
                  </div>
                  <button
                    type="button"
                    disabled={hasRecipe || game.stones < city.exclusiveRecipeCost}
                    onClick={() => onBuyCityRecipe(city.id)}
                    className="btn-amber-sheen mt-3 min-h-[38px] w-full rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {hasRecipe
                      ? "Blueprint Learned (Craft in Sect Forge)"
                      : `Buy Blueprint (${city.exclusiveRecipeCost} Stones)`}
                  </button>
                </div>
              )}

              {cityTech && (
                <div className="flex flex-col justify-between rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3.5">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#593b8b]">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>City Hall Technique</span>
                    </div>
                    <h4 className="mt-1 text-sm font-semibold text-[#221d18]">
                      {cityTech.name}
                    </h4>
                    <p className="mt-0.5 text-[11px] text-[#5c5243]">
                      {cityTech.element ?? "Earth"} · {cityTech.qiPerSecMult}x Idle Qi · +{cityTech.powerBonus} Power · +{cityTech.breakBonus}% Breakthru
                    </p>
                    <p className="mt-1 text-[11px] text-[#5c5243]">{cityTech.desc}</p>
                  </div>
                  <button
                    type="button"
                    disabled={
                      hasTech ||
                      game.realmIndex < cityTech.unlockRealm ||
                      game.stones < city.exclusiveTechniqueCost
                    }
                    onClick={() => onLearnCityTechnique(city.id)}
                    className="btn-fate-mystic mt-3 min-h-[38px] w-full rounded-lg border border-[#593b8b] bg-[#593b8b] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#472e70] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    {hasTech
                      ? "Technique Learned (Select in Character)"
                      : game.realmIndex < cityTech.unlockRealm
                      ? `Requires Realm Tier ${cityTech.unlockRealm + 1}`
                      : `Study Sutra (${city.exclusiveTechniqueCost} Stones)`}
                  </button>
                </div>
              )}
            </div>
          )}

          {cityTab === "npcs" && renderNpcList(city.npcs)}
        </div>
      </section>
    );
  };

  const renderRealmInterior = () => {
    if (!currentRealm || !currentRealmOutpost) return null;
    const status = game.realmStatus?.[currentRealm.id] ?? "allied";
    const outpostProgress = game.realmOutposts?.[currentRealm.id] ?? {
      active: false,
      progressMs: 0,
      totalCycles: 0,
    };
    const isDestroyed = status === "destroyed";
    const effCycleSec = isDestroyed
      ? Math.round(currentRealmOutpost.gatherCycleSec * 1.8)
      : currentRealmOutpost.gatherCycleSec;
    const cyclePct = Math.min(
      100,
      (outpostProgress.progressMs / (effCycleSec * 1000)) * 100
    );
    const primaryRes = RESOURCES[currentRealmOutpost.primaryDrop.key];
    const secDrop = currentRealmOutpost.secondaryDrop;
    const secLabel = secDrop
      ? secDrop.kind === "herb"
        ? CROPS[secDrop.key as CropKey]?.name ?? secDrop.key
        : RESOURCES[secDrop.key as ResourceKey]?.name ?? secDrop.key
      : null;

    const rulerComp = game.companions.find(
      (c) => c.id === currentRealm.linkedCompanionId
    );

    return (
      <section className="rounded-xl border border-[#c9b99c] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#593b8b]">
              <Compass className="h-3.5 w-3.5" />
              <span>
                Completed Realm Destination ·{" "}
                {status === "dominated"
                  ? "Dominated Vassal"
                  : status === "destroyed"
                  ? "Scavenged Ruins"
                  : "Allied Domain"}
              </span>
            </div>
            <h3
              className="mt-0.5 text-base font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {currentRealm.name}
            </h3>
          </div>

          <button
            type="button"
            disabled={Boolean(activeTravel)}
            onClick={() => onStartTravel("sect", "sect")}
            className="flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 py-1.5 text-xs font-semibold text-[#221d18] hover:border-[#a46a10] disabled:opacity-45"
          >
            <Home className="h-3.5 w-3.5 text-[#a46a10]" />
            <span>Return to Sect ({SECT_HOME_TRAVEL_SEC}s)</span>
          </button>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1 rounded-lg border border-[#d5c7ad] bg-[#f1e9d7] p-1">
          {[
            { id: "outpost" as const, label: "Idle Outpost" },
            { id: "merchant" as const, label: "Realm Trader" },
            { id: "npcs" as const, label: `NPCs (${currentRealmOutpost.npcs.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setRealmTab(t.id)}
              className={`min-h-[36px] rounded-md px-2 py-1 text-xs font-semibold transition-colors ${
                realmTab === t.id
                  ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
                  : "text-[#5c5243] hover:text-[#221d18]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-3">
          {realmTab === "outpost" && (
            <div className="space-y-3">
              <div className="rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1b7a58]">
                      <Pickaxe className="h-3.5 w-3.5" />
                      <span>{currentRealmOutpost.outpostName}</span>
                    </div>
                    <p className="mt-1 text-xs text-[#5c5243]">
                      Specialty Yield every {effCycleSec}s:{" "}
                      <strong className="text-[#221d18]">
                        +{currentRealmOutpost.primaryDrop.qty} {primaryRes.name}
                      </strong>
                      {secDrop && secLabel
                        ? ` · ${Math.round(secDrop.chance * 100)}% chance +${secDrop.qty} ${secLabel}`
                        : ""}
                      {isDestroyed ? " (Slower on pillaged ruins)" : ""}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-[#a46a10]">
                    {activeOutpostCount}/{MAX_ACTIVE_OUTPOSTS} Active Outposts
                  </span>
                </div>

                {outpostProgress.active && (
                  <div className="mt-2.5">
                    <div className="flex items-center justify-between text-[11px] text-[#145c42]">
                      <span>Outpost Collectors Active (runs even offline)</span>
                      <span className="font-mono">
                        Collected {outpostProgress.totalCycles}x
                      </span>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[#dfd5be]">
                      <div
                        className="h-full rounded-full bg-[#1b7a58] transition-all duration-300"
                        style={{ width: `${cyclePct}%` }}
                      />
                    </div>
                  </div>
                )}

                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={
                      !outpostProgress.active &&
                      activeOutpostCount >= MAX_ACTIVE_OUTPOSTS
                    }
                    onClick={() => onToggleRealmOutpost(currentRealm.id)}
                    className={`min-h-[38px] flex-1 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      outpostProgress.active
                        ? "border-[#deb1b7] bg-[#fae9ec] text-[#851c29] hover:bg-[#f4d7dd]"
                        : "border-[#1b7a58] bg-[#1b7a58] text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
                    }`}
                  >
                    {outpostProgress.active
                      ? "Pause Realm Outpost"
                      : activeOutpostCount >= MAX_ACTIVE_OUTPOSTS
                      ? `Max ${MAX_ACTIVE_OUTPOSTS} Outposts Active`
                      : "Activate Idle Resource Outpost"}
                  </button>

                  {!isDestroyed && rulerComp && (
                    <button
                      type="button"
                      onClick={() => onVisitDomain(rulerComp.id)}
                      className="min-h-[38px] rounded-lg border border-[#c8b5e3] bg-[#efe9f7] px-3 py-1.5 text-xs font-semibold text-[#492f75] hover:bg-[#e5dbf3]"
                    >
                      Visit {currentRealm.rulerName}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {realmTab === "merchant" &&
            (isDestroyed ? (
              <p className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3 text-xs text-[#5c5243]">
                This realm&apos;s spirit veins were pillaged, scattering its guild merchants. Only scavenged outpost mining remains here.
              </p>
            ) : (
              renderMerchantCard(
                currentRealmOutpost.merchantName,
                `Allied discount wares from ${currentRealm.name}, Sect Master!`,
                currentRealmOutpost.merchantStock
              )
            ))}

          {realmTab === "npcs" &&
            (isDestroyed ? (
              <p className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3 text-xs text-[#5c5243]">
                The realm&apos;s court fled after the plunder. Only silent ruins remain.
              </p>
            ) : (
              renderNpcList(currentRealmOutpost.npcs)
            ))}
        </div>
      </section>
    );
  };

  return (
    <div className="space-y-4">
      {/* Location & Active Travel Strip */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Navigation className="h-4 w-4 text-[#a46a10]" />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#5c5243]">
                Current Location
              </div>
              <div
                className="text-sm font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {getLocationDisplayName(game.currentLocationId)}
              </div>
            </div>
          </div>

          {game.currentLocationId !== "sect" && !activeTravel && (
            <button
              type="button"
              onClick={() => onStartTravel("sect", "sect")}
              className="btn-amber-sheen flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#8a570b]"
            >
              <Home className="h-3.5 w-3.5" />
              <span>Travel Home ({SECT_HOME_TRAVEL_SEC}s)</span>
            </button>
          )}
        </div>

        {activeTravel && (
          <div className="mt-3 rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] p-3">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#145c42]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                En route to {getLocationDisplayName(activeTravel.targetId)}...
              </span>
              <span className="flex items-center gap-1 font-mono tabular-nums">
                <Clock className="h-3.5 w-3.5" />
                {formatDuration(travelRemMs)}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#c9e3d5]">
              <div
                className="h-full rounded-full bg-[#1b7a58] transition-all duration-300"
                style={{ width: `${travelPct}%` }}
              />
            </div>
            <p className="mt-1 text-[11px] text-[#145c42]">
              Travel continues smoothly across all tabs and offline.
            </p>
          </div>
        )}
      </section>

      {/* Active Destination Interior */}
      {currentCity && renderCityInterior(currentCity)}
      {currentRealm && renderRealmInterior()}

      {/* Cities Directory */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-[#a46a10]" />
            <h3
              className="text-sm font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Nine Provinces Cities &amp; Trade Hubs
            </h3>
          </div>
          <span className="text-[11px] text-[#5c5243]">
            Unique merchants, recipes &amp; sutras
          </span>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {CITIES.map((city) => {
            const unlocked = grandGateLevel >= city.minGateLevel;
            const here = game.currentLocationId === city.id;
            const travelingHere = activeTravel?.targetId === city.id;
            const disabled = !unlocked || here || Boolean(activeTravel);

            return (
              <div
                key={city.id}
                className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                  here
                    ? "border-[#1b7a58] bg-[#e4f2eb]"
                    : unlocked
                    ? "border-[#dcd0b6] bg-[#f1e9d7]"
                    : "border-[#dfd5be] bg-[#ede4d1] opacity-75"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xs font-semibold text-[#221d18]">
                        {city.name}
                      </h4>
                      <p className="text-[10.5px] font-medium text-[#a46a10]">
                        {city.subtitle}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-[#5c5243]">
                      {city.travelSec}s
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-snug text-[#5c5243]">
                    {city.desc}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => onStartTravel(city.id, "city")}
                  className={`mt-3 flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                    here
                      ? "border-[#1b7a58] bg-[#1b7a58] text-white"
                      : unlocked
                      ? "btn-amber-sheen border-[#221d18] bg-[#221d18] text-[#faf5ea] hover:bg-[#3a3128] disabled:opacity-45"
                      : "cursor-not-allowed border-[#c9b99c] bg-[#e7dcc4] text-[#736654]"
                  }`}
                >
                  {here ? (
                    <span>Currently Here</span>
                  ) : travelingHere ? (
                    <span>Traveling...</span>
                  ) : unlocked ? (
                    <>
                      <Navigation className="h-3.5 w-3.5" />
                      <span>Travel ({city.travelSec}s)</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-3.5 w-3.5" />
                      <span>Requires Mountain Gate Lv.{city.minGateLevel}</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Completed Realms Destinations & Outposts */}
      <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Pickaxe className="h-4 w-4 text-[#1b7a58]" />
            <h3
              className="text-sm font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Completed Realms &amp; Idle Outposts
            </h3>
          </div>
          <span className="font-mono text-[11px] font-semibold text-[#1b7a58]">
            {activeOutpostCount}/{MAX_ACTIVE_OUTPOSTS} Outposts Active
          </span>
        </div>

        {completedRealms.length === 0 ? (
          <p className="mt-2 text-xs text-[#5c5243]">
            Complete a Realm Campaign first. Allied or conquered realms open as permanent travel destinations with local traders and idle resource outposts!
          </p>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {completedRealms.map((realm) => {
              const outpost = REALM_OUTPOSTS[realm.id];
              const progress = game.realmOutposts?.[realm.id];
              const isOutpostActive = Boolean(progress?.active);
              const here = game.currentLocationId === realm.id;
              const status = game.realmStatus?.[realm.id] ?? "allied";
              const resDef = outpost ? RESOURCES[outpost.primaryDrop.key] : null;

              return (
                <div
                  key={realm.id}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                    here
                      ? "border-[#593b8b] bg-[#efe9f7]"
                      : "border-[#dcd0b6] bg-[#f1e9d7]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-xs font-semibold text-[#221d18]">
                          {realm.name}
                        </h4>
                        <span className="text-[10.5px] font-semibold capitalize text-[#593b8b]">
                          {status} · {outpost?.travelSec ?? 20}s travel
                        </span>
                      </div>
                      {isOutpostActive && (
                        <span className="rounded border border-[#9ecdb9] bg-[#e4f2eb] px-1.5 py-0.5 text-[10px] font-semibold text-[#145c42]">
                          Gathering
                        </span>
                      )}
                    </div>
                    {outpost && resDef && (
                      <p className="mt-1.5 text-[11px] text-[#5c5243]">
                        Outpost: <strong>{outpost.outpostName}</strong> ({resDef.name})
                      </p>
                    )}
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      disabled={here || Boolean(activeTravel)}
                      onClick={() => onStartTravel(realm.id, "realm")}
                      className="btn-fate-mystic min-h-[36px] flex-1 rounded-lg border border-[#593b8b] bg-[#593b8b] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#472e70] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {here ? "Visiting" : "Visit Realm"}
                    </button>
                    <button
                      type="button"
                      disabled={!isOutpostActive && activeOutpostCount >= MAX_ACTIVE_OUTPOSTS}
                      onClick={() => onToggleRealmOutpost(realm.id)}
                      className={`min-h-[36px] rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                        isOutpostActive
                          ? "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]"
                          : "btn-jade-sheen border-[#1b7a58] bg-[#1b7a58] text-white disabled:opacity-45"
                      }`}
                    >
                      {isOutpostActive ? "Pause" : "Deploy"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
