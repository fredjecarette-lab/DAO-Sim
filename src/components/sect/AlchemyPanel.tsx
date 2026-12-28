// Alchemy Hall › Brew: pill formulas as clean rows (inputs as item icons), detail sheet per pill.
import React, { useState } from "react";
import { NewTag } from "../skills/skillUi";
import { FAIL_RULES, failChance, sureLevel } from "../../data/skills/failure";
import { isNewSince, useSeenLevel } from "../../utils/skillSeen";
import { formatNum } from "../../utils/formatNum";
import { CROPS, PILLS } from "../../data/gameData";
import type { ActiveBondCommission } from "../../data/storyQuests";
import type { CropKey, PillKey, ResourceKey } from "../../types/game";
import { RESOURCES } from "../../data/craftingData";
import { CROP_ORDER } from "../../data/skills/farming";
import { Button, ItemHero, ItemIcon, Panel, ScrollHeader, Sheet, Stagger, cx } from "../ui";
import { AboutNote, CommissionsPanel, LaterFold, LockNote, NeedChip, SkillLink, SleekCraftRow, SubHeading, recipeNeeds, splitSoon, byLevel } from "./SectParts";

import { Tag } from "../world/parts";
import { useSleek } from "../../utils/uiStyle";
import { useCraftBatch } from "../skills/craftBatch";
import { ActiveBuffTag, BuffUi, KeepUpButton, keepUpShown } from "../skills/buffUi";
import { useLine } from "../../data/consumableText";
import { usedInNumber } from "../../game/consumables";

/** The pills in the order their levels open. */
const PILLS_BY_LEVEL = byLevel(PILLS, (p) => p.reqSkillLevel, (p) => p.minAlchemyLevel);

/** Where each pill is needed (progression loop), shown in the pill's detail sheet. */
const PILL_USES: Partial<Record<PillKey, string>> = {
  qiPill: "Breakthroughs (early realms) · Sparring drills · Expedition supplies · Battle heal · Gifts",
  breakPill: "Required for every breakthrough from Foundation Establishment on",
  demonPill: "Blood-Marrow drills · Forbidden Manual study · Expedition supplies",
  meridianPill: "Breakthroughs (Golden Core, Nascent Soul) · Meridian Opening drills",
  lotusIncense: "Companion bonding (gift in the Companions tab)",
  tribulationPill: "Required for breakthroughs from Soul Transformation on",
};

/** The founding crops always show; later crops once you hold some. */
const FOUNDING_CROPS: CropKey[] = ["grass", "lotus", "orchid"];

interface AlchemyPanelProps {
  pills: Record<PillKey, number>;
  herbs: Record<CropKey, number>;
  resources: Record<ResourceKey, number>;
  alchemyLevel: number;
  /** × on the spoil chance shown (a Sure hand speciality: game/speciality.ts), as the engine applies it. */
  failMult?: number;
  /** Alchemy skill level (unlocks formulas). */
  skillLevel: number;
  /** Station queue is full. */
  busy: boolean;
  commissions: ActiveBondCommission[];
  /** Alchemy XP (the level links to the skill's record). */
  xp?: number;
  /** The cauldron's state ("Cauldron · idle · 0/5"), in the list's header. */
  status?: React.ReactNode;
  /** The batch picker, under the header. */
  toolbar?: React.ReactNode;
  onBrewPill: (key: PillKey) => void;
  onConsumePill: (key: PillKey, count?: number) => void;
  onDeliver: (companionId: string) => void;
  onDeliverAll?: (companionIds: string[]) => void;
}

export const AlchemyPanel: React.FC<AlchemyPanelProps> = ({
  pills,
  herbs,
  resources,
  skillLevel,
  alchemyLevel,
  failMult = 1,
  busy,
  commissions,
  xp,
  status,
  toolbar,
  onBrewPill,
  onConsumePill,
  onDeliver,
  onDeliverAll,
}) => {
  const [detail, setDetail] = useState<PillKey | null>(null);
  const detailPill = detail ? PILLS.find((p) => p.key === detail) ?? null : null;
  // The formulas you can brew and the next two stay in view; the rest fold under "Opens later".
  const { now, later } = splitSoon(PILLS_BY_LEVEL, (p) => skillLevel >= p.reqSkillLevel);
  const seen = useSeenLevel("alchemy", skillLevel);
  const sleek = useSleek();
  // Use follows the station's amount (×1 / ×10 / All), like Brew: one tap for many (2,255 Qi pills, one per tap).
  const batch = useCraftBatch();
  const buffUi = React.useContext(BuffUi);
  const useCount = (key: PillKey, owned: number) => (usedInNumber("pill", key) ? Math.max(1, Math.min(owned, batch.all ? owned : batch.count)) : 1);
  const useLabel = (key: PillKey, owned: number) => {
    const n = useCount(key, owned);
    return n <= 1 ? "Use" : batch.all ? "Use all" : `Use ×${formatNum(n)}`;
  };

  const row = (pill: (typeof PILLS)[number]) => {
    const owned = pills[pill.key] ?? 0;
    const unlocked = skillLevel >= pill.reqSkillLevel;
    const recipe = Object.entries(pill.recipe) as [CropKey, number][];
    const mats = Object.entries(pill.materials ?? {}) as [ResourceKey, number][];
    const hasHerbs = recipe.every(([k, n]) => (herbs[k] ?? 0) >= n) && mats.every(([k, n]) => (resources[k] ?? 0) >= n);
    const canBrew = unlocked && !busy && hasHerbs;
    if (sleek) {
      const failP = unlocked ? failChance("alchemy", skillLevel, pill.reqSkillLevel, alchemyLevel) * failMult : 0;
      return (
        <SleekCraftRow
          key={pill.key}
          dim={!unlocked}
          onOpen={() => setDetail(pill.key)}
          icon={<ItemIcon kind="pill" itemKey={pill.key} size={44} />}
          info={{ kind: "pill", key: pill.key }}
          name={
            <>
              {pill.name}
              {isNewSince(pill.reqSkillLevel, seen, skillLevel) && <NewTag className="ml-2 inline-block align-[1.5px]" />}
            </>
          }
          tags={
            <>
              <ActiveBuffTag source="pill" itemId={pill.key} />
              {owned > 0 && <Tag>Owned ×{formatNum(owned)}</Tag>}
              {/* What the pill does, on the row (it waited in the pill's sheet). */}
              {useLine(pill.key, pill.effect) && <Tag tone="violet">{useLine(pill.key, pill.effect)}</Tag>}
              <Tag tone="gold">+{pill.xp} XP</Tag>
              {failP > 0 && <Tag tone="vermilion">{Math.max(1, Math.round(failP * 100))}% spoil</Tag>}
            </>
          }
          lock={unlocked ? undefined : `Alchemy Lv.${pill.reqSkillLevel}`}
          needs={recipeNeeds({ herbs: pill.recipe, herbStore: herbs, materials: pill.materials, resources })}
          extra={
            pill.key !== "lotusIncense" && owned > 0 ? (
              <Button variant="ghost" size="sm" className="shrink-0 whitespace-nowrap !text-jade" onClick={() => onConsumePill(pill.key, useCount(pill.key, owned))}>
                {useLabel(pill.key, owned)}
              </Button>
            ) : undefined
          }
          below={keepUpShown(buffUi?.game, "pill", pill.key) ? <KeepUpButton source="pill" itemId={pill.key} /> : undefined}
          action={
            unlocked ? (
              <Button
                variant="ghost"
                size="sm"
                className={cx("shrink-0", canBrew && "!text-vermilion")}
                disabled={!canBrew}
                onClick={() => onBrewPill(pill.key)}
              >
                {busy ? "Full" : "Brew"}
              </Button>
            ) : undefined
          }
        />
      );
    }
    return (
      <li key={pill.key} className="py-3 last:pb-0">
        <button
          type="button"
          onClick={() => setDetail(pill.key)}
          className={cx("pressable flex w-full items-start gap-3 text-left", !unlocked && "opacity-70")}
          aria-label={`${pill.name} details`}
        >
          <ItemIcon kind="pill" itemKey={pill.key} size={50} />
          <span className="min-w-0 flex-1">
            <span className="flex items-baseline gap-2">
              <span className="min-w-0 truncate text-[14px] font-bold leading-tight text-ink">{pill.name}</span>
              {isNewSince(pill.reqSkillLevel, seen, skillLevel) && <NewTag className="ml-2 inline-block align-[1.5px]" />}
              <span className="shrink-0 text-[11.5px] tabular-nums text-ink-3">×{formatNum(owned)}</span>
            </span>
            <span className="block text-[11.5px] font-semibold text-gold">+{pill.xp} Alchemy XP</span>
            {/* How often it still spoils for you (data/skills/failure.ts), until it is sure. */}
            {unlocked && failChance("alchemy", skillLevel, pill.reqSkillLevel, alchemyLevel) * failMult > 0 && (
              <span className="fail-line block text-[11.5px] font-semibold tabular-nums">
                {FAIL_RULES.alchemy!.verb} {Math.max(1, Math.round(failChance("alchemy", skillLevel, pill.reqSkillLevel, alchemyLevel) * failMult * 100))}% · {FAIL_RULES.alchemy!.sure} at Lv.{sureLevel("alchemy", pill.reqSkillLevel)}
              </span>
            )}
            {/* One line here; the pill's sheet (tap the row) has it in full. */}
            <span className="line-clamp-1 text-[11.5px] leading-snug text-ink-3">{pill.desc}</span>
          </span>
        </button>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex min-w-0 flex-1 flex-wrap gap-1">
            {recipe.map(([k, n]) => (
              <NeedChip key={k} kind="crop" itemKey={k} label={CROPS[k].name} have={herbs[k] ?? 0} need={n} />
            ))}
            {mats.map(([k, n]) => (
              <NeedChip key={k} kind="resource" itemKey={k} label={RESOURCES[k]?.name ?? k} have={resources[k] ?? 0} need={n} />
            ))}
          </div>
          {pill.key !== "lotusIncense" && owned > 0 && (
            <Button variant="ghost" size="sm" className="whitespace-nowrap" onClick={() => onConsumePill(pill.key, useCount(pill.key, owned))}>
              {useLabel(pill.key, owned)}
            </Button>
          )}
          <KeepUpButton source="pill" itemId={pill.key} solid />
          {unlocked ? (
            <Button
              variant={canBrew ? "primary" : "ghost"}
              size="sm"
              disabled={!canBrew}
              onClick={() => onBrewPill(pill.key)}
            >
              {busy ? "Queue full" : "Brew"}
            </Button>
          ) : (
            <LockNote>Alchemy Lv.{pill.reqSkillLevel}</LockNote>
          )}
        </div>
      </li>
    );
  };

  return (
    <div className="space-y-4">
      <CommissionsPanel commissions={commissions} deliverLabel="Deliver" onDeliver={onDeliver} onDeliverAll={onDeliverAll} />

      <Panel>
        <ScrollHeader
          title="Formulas"
          meta={status}
          right={xp != null ? <SkillLink skill="alchemy" xp={xp} /> : <span className="text-[12px] font-semibold text-gold">Alchemy Lv.{skillLevel}</span>}
        />
        {toolbar}
        {/* The herb store, folded: each formula's chips already show what you hold of its herbs. */}
        <AboutNote label={`Herb store (${CROP_ORDER.filter((k) => (herbs[k] ?? 0) > 0).length})`}>
          <span className="-ml-5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {CROP_ORDER.filter((k) => FOUNDING_CROPS.includes(k) || (herbs[k] ?? 0) > 0).map((k) => (
              <span key={k} className="flex items-center gap-1 text-[12px] font-bold tabular-nums text-ink" title={CROPS[k].name}>
                <ItemIcon kind="crop" itemKey={k} size={22} className="rounded-full" />
                {herbs[k] ?? 0}
              </span>
            ))}
          </span>
        </AboutNote>
        <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
          {now.map(row)}
        </Stagger>
        <LaterFold items={later} render={row} />
      </Panel>

      <Sheet
        open={Boolean(detailPill)}
        onClose={() => setDetail(null)}
        title={detailPill?.name ?? ""}
        subtitle={detailPill ? `Owned ${pills[detailPill.key] ?? 0}` : undefined}
      >
        {detailPill && <ItemHero key={detailPill.key} kind="pill" itemKey={detailPill.key} alt={detailPill.name} />}
        {detailPill && (
          <div className="space-y-3 text-[13px] leading-relaxed text-ink-2">
            <p>{detailPill.desc}</p>
            <div>
              <SubHeading>Used for</SubHeading>
              <p className="text-[12.5px] text-ink">{PILL_USES[detailPill.key] ?? (detailPill.effect?.buff ? "Taken before a hunt or a duel · Offerings · Sale" : "Offerings · Sale")}</p>
            </div>
            <div>
              <SubHeading>Formula</SubHeading>
              <div className="flex flex-wrap gap-1">
                {(Object.entries(detailPill.recipe) as [CropKey, number][]).map(([k, n]) => (
                  <NeedChip key={k} kind="crop" itemKey={k} label={CROPS[k].name} have={herbs[k] ?? 0} need={n} showName />
                ))}
                {(Object.entries(detailPill.materials ?? {}) as [ResourceKey, number][]).map(([k, n]) => (
                  <NeedChip key={k} kind="resource" itemKey={k} label={RESOURCES[k]?.name ?? k} have={resources[k] ?? 0} need={n} showName />
                ))}
              </div>
              {skillLevel < detailPill.reqSkillLevel && (
                <p className="mt-1.5 text-[12px] font-semibold text-gold">Needs Alchemy Lv.{detailPill.reqSkillLevel}</p>
              )}
            </div>
          </div>
        )}
      </Sheet>
    </div>
  );
};
