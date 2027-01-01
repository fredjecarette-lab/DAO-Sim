// A story moment that happens on its own: a region's gathering moment (data/gatheringLore.ts) or a masterwork
// just forged (data/masterworks.ts). Shown once; closing it pays any reward (game/gatheringLore.ts).
import { gearArtKey } from "../../game/gearArt";
import { rarityKey } from "../character/gear";
import React from "react";
import { SpoilChips } from "../world/SpoilsCard";
import type { GameState } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { GATHERING_MOMENTS } from "../../data/gatheringLore";
import { MOMENT_BLESSING } from "../../game/gatheringLore";
import { GATHERING_NODES, RESOURCES } from "../../data/craftingData";
import { ZONES } from "../../data/martial/zones";
import { HALL_MEMORIES } from "../../data/hallMemories";
import { BUILDINGS } from "../../data/gameData";
import { getAllBuildingStages, getBuildingStageArt } from "../../data/buildingIllustrations";
import { HALL_ASCENT } from "../../data/hallAscent";
import { HALL_STAGE_GIFT, type HallStage } from "../../game/hallStages";
import { artFor } from "../../data/artRegistry";
import { personalize } from "../../game/playerName";
import { sceneText } from "../ui/SceneText";
import { DaoImg } from "../DaoImg";
import { Button, InkIcon, ItemIcon, Seal } from "../ui";
import { WORK_TUNING, workDef } from "../../game/workTogether";
import { mateWorkPoses } from "../../data/workPoses";
import { TRAIL_TIER, TRAIL_TUNING, getTrails, trailLines } from "../../game/trails";
import { TRAIL_TREASURES } from "../../data/trails/riddles";
import { formatNum } from "../../utils/formatNum";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { STATION_BUILDING } from "../../data/timedActions";
import { regionIndexOf } from "../../data/regions";
import { gatherNodeId } from "../../data/skills/state";
import type { GearInstance } from "../../types/game";
import type { VentureGoodKind } from "../../types/patronage";
import type { ItemKind } from "../ui/ItemIcon";
import { ventureFor } from "../../game/patronage";
import { goodName } from "../../game/ventureReturns";
import { ventureArtStyle } from "../companions/VentureScenes";
import { emitGearCelebration } from "../skills/craftLoot";

const RARITY_ORDER = ["Common", "Spirit", "Earth", "Heaven", "Immortal", "Legendary"];

export const MomentDialog: React.FC<{ game: GameState; open: boolean; onClose: () => void }> = ({ game, open, onClose }) => {
  const p = game.pendingMoment;
  if (!p) return null;

  if (p.kind === "masterwork") {
    const g = game.inventoryGear.find((x) => x.uid === p.gearUid);
    if (!g) return null;
    return (
      <ParchmentDialog
        open={open}
        onClose={onClose}
        placement="center"
        closeLabel="Take it"
        title={g.name}
        subtitle={`A masterwork · ${g.baseName ?? ""}`}
        leading={<ItemIcon kind="gear" itemKey={g.slot} artKey={gearArtKey(g)} rarity={g.rarity} size={52} />}
        footer={
          <Button variant="gold" block fx="shimmer" onClick={onClose}>
            Take it
          </Button>
        }
      >
        <p className="text-[14px] italic leading-relaxed text-ink-2">{personalize(g.masterLore ?? "")}</p>
        <p className="mt-2 text-[12px] text-ink-3">Immortal quality · +{g.stats.power} Power · named for good</p>
      </ParchmentDialog>
    );
  }

  if (p.kind === "hall") {
    const mem = HALL_MEMORIES[p.buildingId];
    const hall = BUILDINGS.find((b) => b.id === p.buildingId);
    if (!mem) return null;
    const art = getBuildingStageArt(p.buildingId, 1).imageUrl;
    return (
      <ParchmentDialog
        hero={
          art ? (
            <div className="relative h-[52dvh] overflow-hidden">
              <img src={art} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
            </div>
          ) : undefined
        }
        open={open}
        onClose={onClose}
        // A painted moment: full screen like every story moment (consistency pass).
        fullscreen
        z={56}
        closeLabel="Go on"
        title={mem.title}
        subtitle={`${hall?.name ?? "A hall"} · restored`}
        leading={<Seal glyph="憶" tone="gold" size={40} stamp="moment" />}
        footer={
          <Button variant="primary" block onClick={onClose}>
            Go on
          </Button>
        }
      >
        <p className="text-[13.5px] leading-relaxed text-ink">{sceneText(personalize(mem.text))}</p>
        <p className="mt-3 border-t border-[color:var(--hairline)] pt-2 text-[12px] font-semibold text-jade">+1 Dao Insight</p>
      </ParchmentDialog>
    );
  }

  if (p.kind === "hallStage") {
    const hall = BUILDINGS.find((b) => b.id === p.buildingId);
    const st = getAllBuildingStages(p.buildingId)?.[p.stage];
    const ascent = HALL_ASCENT[p.buildingId];
    const line = p.stage === 2 ? ascent?.moment2 : p.stage === 3 ? ascent?.moment3 : ascent?.moment4;
    if (!hall || !st) return null;
    const gift = HALL_STAGE_GIFT[p.stage as HallStage] ?? 0;
    return (
      <ParchmentDialog
        hero={
          <div className="relative h-[52dvh] overflow-hidden">
            <img
              src={st.imageUrl}
              alt=""
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: st.objectPosition ?? "center", filter: st.imageFilter }}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
          </div>
        }
        open={open}
        onClose={onClose}
        fullscreen
        z={56}
        closeLabel="Go on"
        title={st.stageLabel}
        subtitle={`${hall.name} · Lv.${game.buildings[p.buildingId] ?? 0}`}
        leading={<Seal glyph="昇" tone="gold" size={40} stamp="moment" />}
        footer={
          <Button variant="primary" block onClick={onClose}>
            Go on
          </Button>
        }
      >
        {line && <p className="text-[13.5px] leading-relaxed text-ink">{sceneText(personalize(line))}</p>}
        {gift > 0 && (
          <p className="mt-3 border-t border-[color:var(--hairline)] pt-2 text-[12px] font-semibold text-jade">+{gift} Dao Insight</p>
        )}
      </ParchmentDialog>
    );
  }

  if (p.kind === "trail") return <CasketScene game={game} open={open} onClose={onClose} />;
  if (p.kind === "parcel") return <ParcelCard game={game} open={open} onClose={onClose} itemId={p.itemId} />;
  if (p.kind === "work") return <WorkScene game={game} open={open} onClose={onClose} companionId={p.companionId} index={p.index} />;

  const m = GATHERING_MOMENTS[p.region];
  if (!m) return null;
  const node = GATHERING_NODES.find((n) => n.id === p.nodeId);
  const comp = m.companionId ? game.companions.find((c) => c.id === m.companionId && c.recruited) : undefined;
  const key = node?.primaryDrop.key;
  const reward = [key ? `+5 ${RESOURCES[key]?.name ?? key}` : "", `+${Math.round(MOMENT_BLESSING.skillXp * 100)}% skill XP for ${MOMENT_BLESSING.minutes} min`, comp ? `+3 ${comp.gender === "male" ? "Brotherhood" : "Affection"} with ${comp.name}` : ""]
    .filter(Boolean)
    .join(" · ");
  // At their own craft they stand in their work pose; elsewhere, their figure.
  const figure = comp ? (mateWorkPoses(comp.id, node?.skill)?.[0] ?? artFor("figures/companions", comp.id)) : undefined;
  // The scene: the moment's own painting when Gemini has made one (art/gemini/moments/<zone id>), otherwise the
  // region's painting with her cut-out standing in it.
  const zoneId = ZONES[p.region]?.id ?? "";
  // The painting shows her: only once she has joined (playtest: a moment showed a companion not yet met).
  const painting = !m.companionId || comp ? artFor("moments", zoneId) : undefined;
  const backdrop = painting ?? artFor("zones", zoneId);
  const hero = backdrop ? (
    <div className="relative h-[42dvh] overflow-hidden">
      <img src={backdrop} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      {!painting && <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,246,236,0.05),rgba(250,246,236,0.15)_55%,var(--paper-2))]" />}
      {!painting && figure && (
        <img src={figure} alt={comp?.name ?? ""} decoding="async" className="absolute bottom-0 left-[8%] h-[96%] w-auto object-contain object-bottom drop-shadow-[0_4px_10px_rgba(20,16,10,0.35)]" />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
    </div>
  ) : undefined;
  return (
    <ParchmentDialog
      hero={hero}
      open={open}
      onClose={onClose}
      // A painted moment: full screen like every story moment (consistency pass).
      fullscreen
      z={56}
      closeLabel="Go on"
      title={m.title}
      subtitle={`${node?.name ?? "Gathering"} · ${ZONES[p.region]?.name ?? ""}`}
      leading={
        comp ? (
          <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
            <DaoImg src={comp.portraitUrl} alt={comp.name} className="h-full w-full object-cover object-top" />
          </span>
        ) : (
          <Seal glyph="緣" tone="gold" size={40} stamp="moment" />
        )
      }
      footer={
        <Button variant="primary" block onClick={onClose}>
          Go on
        </Button>
      }
    >
      <div className="flex gap-3">
        {!hero && figure && <img src={figure} alt="" decoding="async" className="-ml-1 h-36 w-28 shrink-0 object-contain object-bottom" />}
        <div className="min-w-0 space-y-2.5 text-[13.5px] leading-relaxed text-ink">
          <p>{sceneText(personalize(m.text))}</p>
          {comp && m.withCompanion ? <p>{sceneText(personalize(m.withCompanion))}</p> : m.alone ? <p className="italic text-ink-2">{sceneText(personalize(m.alone))}</p> : null}
        </div>
      </div>
      <p className="mt-3 border-t border-[color:var(--hairline)] pt-2 text-[12px] font-semibold text-jade">{reward}</p>
    </ParchmentDialog>
  );
};

/** What a parcel good is drawn as (ItemIcon kinds). */
const GOOD_ICON: Partial<Record<VentureGoodKind, ItemKind>> = { pill: "pill", resource: "resource", herb: "crop", seed: "seed", scroll: "scroll", dish: "dish" };

/** A venture's delivery with gear or a note in it (game/ventureReturns.ts): a small centred card with her portrait,
 *  her venture's painting, what came and Collect. Plain parcels wait in Journal › Messages. */
const ParcelCard: React.FC<{ game: GameState; open: boolean; onClose: () => void; itemId: string }> = ({ game, open, onClose, itemId }) => {
  const m = (game.inbox ?? []).find((x) => x.id === itemId);
  const comp = m?.companionId ? game.companions.find((c) => c.id === m.companionId) : undefined;
  const v = comp ? ventureFor(comp.id) : undefined;
  if (!m || !comp || !v || m.claimed) return null;
  const art = artFor("ventures", comp.id, "mid");
  const gear = m.gear ?? [];
  const collect = () => {
    // The best piece gets its grade's moment as it goes into the bag.
    const best = gear.reduce<GearInstance | undefined>((a, b) => (!a || RARITY_ORDER.indexOf(b.rarity) > RARITY_ORDER.indexOf(a.rarity) ? b : a), undefined);
    if (best) emitGearCelebration(best);
    onClose();
  };
  return (
    <ParchmentDialog
      open={open}
      onClose={collect}
      placement="center"
      closeLabel="Collect"
      title={v.name}
      subtitle={`${comp.name} · ${m.count ?? 1} ${(m.count ?? 1) === 1 ? "delivery" : "deliveries"}`}
      leading={
        <span className="block h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
          <DaoImg src={comp.portraitUrl} alt={comp.name} className="h-full w-full object-cover object-top" />
        </span>
      }
      footer={
        <Button variant="gold" block fx="shimmer" onClick={collect}>
          Collect
        </Button>
      }
    >
      <div className="space-y-3">
        {art && (
          <div className="aspect-[16/7] overflow-hidden rounded-lg">
            <img src={art} alt="" decoding="async" className="h-full w-full object-cover" style={ventureArtStyle(comp.id, Math.max(1, game.patronage?.[comp.id] ?? 1))} />
          </div>
        )}
        {m.text && <p className="text-[13.5px] italic leading-relaxed text-ink-2">{sceneText(personalize(m.text))}</p>}
        {gear.length > 0 && (
          <ul className="space-y-2">
            {gear.map((g) => (
              <li key={g.uid} className="flex items-center gap-2.5">
                <ItemIcon kind="gear" itemKey={g.slot} artKey={gearArtKey(g)} rarity={g.rarity} size={44} />
                <span className="min-w-0 flex-1">
                  <span className="rarity-text block truncate text-[13.5px] font-semibold" data-rarity={rarityKey(g.rarity)}>
                    {g.name}
                  </span>
                  <span className="block text-[11.5px] text-ink-3">
                    {g.rarity} · +{g.stats.power} Power
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
        {(m.goods ?? []).length > 0 && (
          <ul aria-label="Goods" className="flex flex-wrap gap-1.5">
            {(m.goods ?? []).map((g) => {
              const icon = GOOD_ICON[g.kind];
              return (
                <li key={`${g.kind}:${g.id ?? ""}`} className="flex items-center gap-1.5 rounded-full bg-paper-4 py-1 pl-1 pr-2.5 text-[12.5px] font-semibold text-ink-2">
                  {icon && g.id ? (
                    <ItemIcon kind={icon} itemKey={g.id} size={22} />
                  ) : (
                    <span aria-hidden="true" className="grid h-[22px] w-[22px] place-items-center text-[14px] text-gold">
                      {g.kind === "stones" ? <InkIcon name="stones" size={16} /> : "悟"}
                    </span>
                  )}
                  <span className="tabular-nums">{formatNum(g.n)}</span> {g.kind === "stones" ? "Stones" : goodName(g)}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </ParchmentDialog>
  );
};

const CRAFT_HALL: Partial<Record<string, string>> = {
  alchemy: STATION_BUILDING.alchemy,
  forging: STATION_BUILDING.forge,
  scribing: STATION_BUILDING.scribe,
  cooking: STATION_BUILDING.cooking,
  farming: "herb_terrace",
};

/** Hours side by side at a companion's craft: their scene, at the place you work it, with them standing in it. */
const WorkScene: React.FC<{ game: GameState; open: boolean; onClose: () => void; companionId: string; index: number }> = ({ game, open, onClose, companionId, index }) => {
  const def = workDef(companionId);
  const comp = game.companions.find((c) => c.id === companionId);
  const scene = def?.scenes[index];
  if (!def || !comp || !scene) return null;
  // The place: the hall of the craft, or the ground you are gathering on.
  const hall = CRAFT_HALL[def.craft];
  const node = GATHERING_NODES.find((n) => n.id === gatherNodeId(game.activeTask));
  const zone = node && node.skill === def.craft ? ZONES[regionIndexOf(node)] : undefined;
  const backdrop = hall ? getBuildingStageArt(hall, Math.max(1, game.buildings?.[hall] ?? 1)).imageUrl : artFor("zones", zone?.id ?? ZONES[0].id);
  // They stand at their own craft (figures/work), the first pose for the first scene; only without one, their fighting figure.
  const figure = mateWorkPoses(comp.id, def.craft)?.[index % 2] ?? artFor("figures/companions", comp.id);
  const keepsake = index >= 1;
  const hero = backdrop ? (
    <div className="relative h-[42dvh] overflow-hidden">
      <img src={backdrop} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,246,236,0.05),rgba(250,246,236,0.15)_55%,var(--paper-2))]" />
      {figure && (
        <img src={figure} alt={comp.name} decoding="async" className="absolute bottom-0 left-[8%] h-[96%] w-auto object-contain object-bottom drop-shadow-[0_4px_10px_rgba(20,16,10,0.35)]" />
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
    </div>
  ) : undefined;
  const bond = comp.gender === "male" ? "Brotherhood" : "Affection";
  return (
    <ParchmentDialog
      hero={hero}
      open={open}
      onClose={onClose}
      fullscreen
      z={56}
      closeLabel="Go on"
      title={scene.title}
      subtitle={`${comp.name} · ${SKILL_DEFS[def.craft].name}`}
      leading={
        <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
          <DaoImg src={comp.portraitUrl} alt={comp.name} className="h-full w-full object-cover object-top" />
        </span>
      }
      footer={
        <Button variant="primary" block onClick={onClose}>
          Go on
        </Button>
      }
    >
      <p className="text-[13.5px] leading-relaxed text-ink">{sceneText(personalize(scene.text))}</p>
      {keepsake && (
        <div className="mt-3 rounded-md border border-gold/40 bg-gold/5 px-3 py-2">
          <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Made together</div>
          <div className="text-[14px] font-bold text-ink">{def.keepsake.name}</div>
          <p className="text-[12.5px] italic leading-snug text-ink-2">{personalize(def.keepsake.line)}</p>
        </div>
      )}
      <p className="mt-3 border-t border-[color:var(--hairline)] pt-2 text-[12px] font-semibold text-jade">
        +{WORK_TUNING.sceneBond} {bond}
        {keepsake ? ` · +${Math.round(WORK_TUNING.keepsakeXp * 100)}% ${SKILL_DEFS[def.craft].name} XP for good` : ""}
      </p>
    </ParchmentDialog>
  );
};

/** The end of a treasure trail: the casket, with whoever read the slip with you, and what was inside. */
const CasketScene: React.FC<{ game: GameState; open: boolean; onClose: () => void }> = ({ game, open, onClose }) => {
  const c = getTrails(game).casket;
  if (!c) return null;
  const def = TRAIL_TIER[c.tier];
  const comp = c.companionId ? game.companions.find((x) => x.id === c.companionId) : undefined;
  const words = trailLines(comp?.id);
  const treasure = c.treasure ? TRAIL_TREASURES.find((t) => t.id === c.treasure) : undefined;
  const backdrop = artFor("zones", c.zone ?? ZONES[def.zones[0]].id);
  const figure = comp ? artFor("figures/companions", comp.id) : undefined;
  const art = treasure ? artFor("treasures", treasure.id) : undefined;
  const hero = backdrop ? (
    <div className="relative h-[38dvh] overflow-hidden">
      <img src={backdrop} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,246,236,0.05),rgba(250,246,236,0.15)_55%,var(--paper-2))]" />
      {figure && <img src={figure} alt={comp?.name ?? ""} decoding="async" className="absolute bottom-0 left-[8%] h-[96%] w-auto object-contain object-bottom drop-shadow-[0_4px_10px_rgba(20,16,10,0.35)]" />}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--paper-2)] to-transparent" />
    </div>
  ) : undefined;
  const items = Object.entries(c.items).filter(([, n]) => (n ?? 0) > 0);
  return (
    <ParchmentDialog
      hero={hero}
      open={open}
      onClose={onClose}
      fullscreen
      z={56}
      closeLabel="Go on"
      title="The casket"
      subtitle={`${def.name}${comp ? ` · with ${comp.name}` : ""}`}
      leading={<Seal glyph={def.glyph} tone="gold" size={40} stamp="moment" />}
      footer={
        <Button variant="gold" block fx="shimmer" onClick={onClose}>
          Go on
        </Button>
      }
    >
      {words?.finish ? (
        <p className="text-[13.5px] leading-relaxed text-ink">{sceneText(personalize(words.finish))}</p>
      ) : (
        <p className="text-[13.5px] leading-relaxed text-ink">The last riddle gives up its secret: a small lacquered casket, its seal still warm, as if someone set it down a moment ago.</p>
      )}
      {treasure && (
        <div className="mt-3 flex items-center gap-3 rounded-lg border border-gold/50 bg-gold/5 p-3">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-md bg-[radial-gradient(circle_at_50%_45%,rgba(232,185,84,0.22),transparent_70%)]">
            {art ? <img src={art} alt="" className="h-full w-full object-contain" /> : <Seal glyph={treasure.glyph} tone="gold" size={44} />}
          </span>
          <div className="min-w-0">
            <div className="text-[14px] font-bold text-ink">{treasure.name}</div>
            <p className="text-[12.5px] italic leading-snug text-ink-2">{treasure.line}</p>
            {c.again && <p className="text-[11.5px] text-ink-3">Already in your cabinet · double stones instead</p>}
          </div>
        </div>
      )}
      <div className="mt-3 border-t border-[color:var(--hairline)] pt-3">
        <SpoilChips
          stones={c.stones}
          resources={items.map(([k, n]) => ({ key: k, qty: n ?? 0 }))}
          extra={
            comp ? (
              <>
                <li className="flex items-center gap-1.5 rounded-full bg-vermilion/10 py-1 pl-2.5 pr-2.5 text-[12.5px] font-semibold text-vermilion">
                  +{TRAIL_TUNING.bond} {comp.gender === "male" ? "Brotherhood" : "Affection"}
                </li>
                {c.knew && c.craft && (
                  <li className="flex items-center gap-1.5 rounded-full bg-gold/12 py-1 pl-1.5 pr-2.5 text-[12.5px] font-semibold text-gold">
                    <span className="grid h-[18px] w-[18px] place-items-center rounded-full border border-gold font-seal text-[10px] leading-none" aria-hidden="true">
                      匠
                    </span>
                    {SKILL_DEFS[c.craft]?.name ?? c.craft} · ×{TRAIL_TUNING.knowItems}
                  </li>
                )}
              </>
            ) : undefined
          }
        />
      </div>
    </ParchmentDialog>
  );
};
