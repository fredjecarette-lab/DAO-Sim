import React, { useEffect, useState } from "react";
import { Check, Lock, Sparkles } from "lucide-react";
import { Button, FadeSwitch, RibbonTabs, ScrollHeader, Seal, Stagger, cx } from "./ui";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import {
  COSTUMES,
  ORIGINS,
  PROTAGONIST_POSES,
  TRAITS,
  getProtagonistPortraitUrl,
  isCostumeEligible,
} from "../data/gameData";
import { GameState, ProtagonistPoseId } from "../types/game";
import { DaoImg } from "./DaoImg";

interface CharacterCreatorModalProps {
  isOpen: boolean;
  game: GameState;
  onClose: () => void;
  onSaveProfile: (name: string, originId: string, traitId: string) => void;
  onEquipCostume: (costumeId: string) => void;
  onSelectPose: (poseId: ProtagonistPoseId) => void;
}

export const CharacterCreatorModal: React.FC<CharacterCreatorModalProps> = ({
  isOpen,
  game,
  onClose,
  onSaveProfile,
  onEquipCostume,
  onSelectPose,
}) => {
  const [tab, setTab] = useState<"identity" | "wardrobe">("identity");
  const [nameDraft, setNameDraft] = useState(game.protagonist.name);
  const [originDraft, setOriginDraft] = useState(game.protagonist.originId);
  const [traitDraft, setTraitDraft] = useState(game.protagonist.traitId);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setNameDraft(game.protagonist.name);
    setOriginDraft(game.protagonist.originId);
    setTraitDraft(game.protagonist.traitId);
  }, [
    game.protagonist.name,
    game.protagonist.originId,
    game.protagonist.traitId,
    game.protagonist.customized,
  ]);

  const isOpeningCreation = !game.protagonist.customized;

  const equippedCostume =
    COSTUMES.find((c) => c.id === game.protagonist.equippedCostumeId) ??
    COSTUMES[0];
  const activePose: ProtagonistPoseId =
    game.protagonist.poseId === "blade" || game.protagonist.poseId === "ascend"
      ? game.protagonist.poseId
      : "sovereign";
  const activePoseMeta =
    PROTAGONIST_POSES.find((p) => p.id === activePose) ?? PROTAGONIST_POSES[0];
  const livePortraitUrl = getProtagonistPortraitUrl(equippedCostume.id, activePose);
  const selectedOrigin =
    ORIGINS.find((o) => o.id === originDraft) ?? ORIGINS[0];

  const handleApplyIdentity = () => {
    const cleanName = nameDraft.trim() || "Gu Changge";
    onSaveProfile(cleanName, originDraft, traitDraft);
    if (!isOpeningCreation) {
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 1800);
    }
  };

  const optionRow = (
    key: string,
    active: boolean,
    onPick: () => void,
    name: string,
    desc: string,
    bonus?: string
  ) => (
    <li key={key}>
      <button
        type="button"
        role="radio"
        aria-checked={active}
        onClick={onPick}
        className="pressable flex min-h-[52px] w-full items-start gap-3 py-2.5 text-left"
      >
        <span
          aria-hidden="true"
          className={cx(
            "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px] transition-colors",
            active ? "border-vermilion bg-vermilion text-white" : "border-ink/30 bg-paper-4"
          )}
        >
          {active && <Check className="h-3 w-3" strokeWidth={3} />}
        </span>
        <span className="min-w-0 flex-1">
          <span className={cx("block text-[13.5px] font-bold", active ? "text-vermilion" : "text-ink")}>{name}</span>
          <span className="block text-[12px] leading-snug text-ink-2">{desc}</span>
          {bonus && <span className="mt-0.5 block text-[11.5px] font-semibold tabular-nums text-[#593b8b]">{bonus}</span>}
        </span>
      </button>
    </li>
  );

  return (
    <ParchmentDialog
      open={isOpen}
      onClose={onClose}
      width="lg"
      closeLabel="Close character creator"
      title={isOpeningCreation ? "Reincarnation of the Fallen Sovereign" : "Identity & Wardrobe"}
      subtitle={isOpeningCreation ? "Shape the vessel your soul awakens in" : "Name, bloodline, attire and pose"}
      leading={<Seal glyph="魂" tone="vermilion" size={30} />}
      footer={
        tab === "identity" ? (
          <div className="flex items-center gap-3">
            <span className={cx("min-w-0 flex-1 text-[12px] leading-snug", savedNotice ? "font-semibold text-jade" : "text-ink-3")}>
              {savedNotice ? "Identity updated across the sect." : "Companions will address you by this name."}
            </span>
            <Button variant="primary" size="md" className="shrink-0" onClick={handleApplyIdentity}>
              {isOpeningCreation ? "Begin Story" : "Save Identity"}
            </Button>
          </div>
        ) : undefined
      }
    >
      {isOpeningCreation && (
        <p className="mb-3 text-[12.5px] leading-relaxed text-ink-2">
          Your immortal soul wakes in a mortal body before the ruins of Cloudpeak Sect. Claim its broken plaque and
          restore the sect under your name.
        </p>
      )}

      {/* Live preview */}
      <div className="flex gap-3">
        <div
          className="relative h-[150px] w-[112px] shrink-0 overflow-hidden rounded-md bg-lacquer-2 shadow-[0_0_0_1.5px_var(--thread),0_6px_14px_rgba(40,25,10,0.25)]"
          style={{ boxShadow: equippedCostume.accentColor ? `0 0 0 1.5px ${equippedCostume.accentColor}, 0 6px 14px rgba(40,25,10,0.25)` : undefined }}
        >
          <DaoImg
            src={livePortraitUrl}
            alt={`${equippedCostume.name} — ${activePoseMeta.name}`}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-heading text-[18px] font-bold leading-tight text-ink">
            {nameDraft.trim() || game.protagonist.name}
          </p>
          <p className="truncate text-[12px] text-ink-3">{selectedOrigin.name}</p>
          <p className="mt-0.5 truncate text-[11.5px] font-semibold text-gold">
            {equippedCostume.name} · {activePoseMeta.name}
          </p>
          <dl className="mt-2 space-y-1 text-[11.5px] leading-snug">
            <div>
              <dt className="text-ink-3">Attire</dt>
              <dd className="font-semibold tabular-nums text-jade">{equippedCostume.bonusLabel}</dd>
            </div>
            <div>
              <dt className="text-ink-3">Bloodline</dt>
              <dd className="font-semibold tabular-nums text-[#593b8b]">{selectedOrigin.bonusLabel}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Stance */}
      <div role="radiogroup" aria-label="Portrait stance" className="mt-3 grid grid-cols-3 gap-2">
        {PROTAGONIST_POSES.map((pose) => {
          const selected = activePose === pose.id;
          return (
            <button
              key={pose.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSelectPose(pose.id)}
              title={pose.desc}
              className={cx(
                "pressable flex min-h-[44px] flex-col items-center gap-1 rounded-lg border-[1.5px] p-1.5 text-center",
                selected ? "border-vermilion bg-paper-4" : "border-ink/15 bg-paper-4/50"
              )}
            >
              <DaoImg
                src={getProtagonistPortraitUrl(equippedCostume.id, pose.id)}
                alt=""
                className="h-12 w-9 rounded-sm object-cover object-top"
              />
              <span className={cx("text-[11px] font-semibold leading-tight", selected ? "text-vermilion" : "text-ink-2")}>
                {pose.name}
              </span>
            </button>
          );
        })}
      </div>

      <RibbonTabs<"identity" | "wardrobe">
        label="Creator sections"
        className="mt-3"
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "identity", label: "Identity" },
          { id: "wardrobe", label: `Wardrobe ${game.protagonist.unlockedCostumes.length}/${COSTUMES.length}` },
        ]}
      />

      <FadeSwitch switchKey={tab} index={tab === "identity" ? 0 : 1}>
        {tab === "identity" ? (
          <div className="space-y-3">
            <div>
              <label htmlFor="dao-name-input" className="mb-1 block text-[12px] font-semibold text-ink-2">
                Dao name
              </label>
              <input
                id="dao-name-input"
                type="text"
                maxLength={28}
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                placeholder="Your cultivator name…"
                className="min-h-[44px] w-full rounded-md border-[1.5px] border-ink/25 bg-paper-4 px-3 text-[15px] text-ink outline-none placeholder:text-ink-3 focus:border-gold"
              />
            </div>
            <section>
              <ScrollHeader title="Bloodline origin" level={4} className="mb-0" />
              <ul role="radiogroup" aria-label="Bloodline origin" className="divide-y divide-[color:var(--hairline)]">
                {ORIGINS.map((o) => optionRow(o.id, originDraft === o.id, () => setOriginDraft(o.id), o.name, o.desc, o.bonusLabel))}
              </ul>
            </section>
            <section>
              <ScrollHeader title="Temperament" level={4} className="mb-0" />
              <ul role="radiogroup" aria-label="Temperament trait" className="divide-y divide-[color:var(--hairline)]">
                {TRAITS.map((t) => optionRow(t.id, traitDraft === t.id, () => setTraitDraft(t.id), t.name, t.desc))}
              </ul>
            </section>
          </div>
        ) : (
          <Stagger as="ul" className="divide-y divide-[color:var(--hairline)]">
            {COSTUMES.map((costume) => {
              const unlocked = game.protagonist.unlockedCostumes.includes(costume.id);
              const eligible = isCostumeEligible(costume.id, game);
              const equipped = game.protagonist.equippedCostumeId === costume.id;
              return (
                <li key={costume.id} className="flex gap-3 py-2.5">
                  <DaoImg
                    src={getProtagonistPortraitUrl(costume.id, activePose)}
                    alt={costume.name}
                    className={cx(
                      "h-[72px] w-[54px] shrink-0 rounded-md object-cover object-top shadow-[0_0_0_1px_var(--thread)]",
                      !unlocked && !eligible && "opacity-60 grayscale"
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-bold leading-tight text-ink">{costume.name}</p>
                    <p className="text-[11.5px] font-semibold text-gold">{costume.subtitle}</p>
                    <p className="mt-0.5 text-[11.5px] font-semibold tabular-nums text-jade">{costume.bonusLabel}</p>
                    {!unlocked && <p className="mt-0.5 text-[11.5px] text-ink-3">Unlock: {costume.unlockHint}</p>}
                    <div className="mt-1.5">
                      {equipped ? (
                        <span className="inline-flex min-h-[32px] items-center gap-1.5 text-[12.5px] font-bold text-jade">
                          <Check className="h-4 w-4" /> Equipped
                        </span>
                      ) : unlocked ? (
                        <Button variant="jade" size="sm" onClick={() => onEquipCostume(costume.id)}>
                          Equip
                        </Button>
                      ) : eligible ? (
                        <Button variant="gold" size="sm" onClick={() => onEquipCostume(costume.id)} icon={<Sparkles className="h-4 w-4" />}>
                          Unlock &amp; Equip
                        </Button>
                      ) : (
                        <span className="inline-flex min-h-[32px] items-center gap-1.5 text-[12px] font-semibold text-ink-3">
                          <Lock className="h-3.5 w-3.5" /> Locked
                        </span>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </Stagger>
        )}
      </FadeSwitch>
    </ParchmentDialog>
  );
};
