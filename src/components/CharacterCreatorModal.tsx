import React, { useEffect, useState } from "react";
import { X, Check, Lock, Sparkles, UserCheck } from "lucide-react";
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

  if (!isOpen) return null;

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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="creator-title"
    >
      <div className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#c9b99c] bg-[#faf5ea] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#d5c7ad] bg-[#f1e9d7] px-5 py-3.5">
          <div>
            <h3
              id="creator-title"
              className="text-base font-semibold text-[#a46a10] sm:text-lg"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {isOpeningCreation
                ? "Reincarnation of the Fallen Sovereign"
                : "Protagonist Identity & Costume Wardrobe"}
            </h3>
            <p className="text-xs text-[#5c5243]">
              {isOpeningCreation
                ? "Your immortal soul awakens in a mortal vessel before the moss-choked ruins of ancient Cloudpeak Sect. Claim its broken plaque, appoint companions as Hall Masters, and restore the sect under your name."
                : "Shape your reincarnated Dao persona, bloodline origin, and unlockable vestments."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close character creator"
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#c9b99c] bg-[#faf5ea] text-[#5c5243] hover:text-[#221d18]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="dao-scroll grid flex-1 grid-cols-1 gap-5 overflow-y-auto p-5 md:grid-cols-12">
          {/* Left Portrait Preview & Pose Selector */}
          <div className="space-y-3 md:col-span-5">
            <div
              className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border-2 bg-[#efe6d2]"
              style={{ borderColor: equippedCostume.accentColor ?? "#c9b99c" }}
            >
              <DaoImg
                src={livePortraitUrl}
                alt={`${equippedCostume.name} — ${activePoseMeta.name}`}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1712]/90 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3.5 right-3.5">
                <p className="text-xs font-semibold text-[#f4d898]">
                  {equippedCostume.name} · {activePoseMeta.name}
                </p>
                <h4
                  className="text-lg font-semibold text-[#faf5ea]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {nameDraft.trim() || game.protagonist.name}
                </h4>
                <p className="text-xs text-[#e8d5b0]">{selectedOrigin.name}</p>
              </div>
            </div>

            {/* Stance / Pose Picker */}
            <div className="rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-2.5">
              <div className="mb-1.5 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#221d18]">Portrait Stance</span>
                <span className="text-[#5c5243]">{activePoseMeta.name}</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {PROTAGONIST_POSES.map((pose) => {
                  const selected = activePose === pose.id;
                  const thumbUrl = getProtagonistPortraitUrl(equippedCostume.id, pose.id);
                  return (
                    <button
                      key={pose.id}
                      type="button"
                      onClick={() => onSelectPose(pose.id)}
                      title={pose.desc}
                      className={`flex flex-col items-center gap-1 rounded-lg border p-1.5 text-center transition-colors ${
                        selected
                          ? "border-[#a46a10] bg-[#faf5ea] shadow-sm"
                          : "border-[#d5c7ad] bg-[#e9dfca]/60 hover:border-[#a46a10]"
                      }`}
                    >
                      <DaoImg
                        src={thumbUrl}
                        alt={pose.name}
                        className="h-12 w-9 rounded border border-[#c9b99c] object-cover object-top"
                      />
                      <span
                        className={`text-[10.5px] font-semibold leading-tight ${
                          selected ? "text-[#a46a10]" : "text-[#5c5243]"
                        }`}
                      >
                        {pose.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3 text-xs">
              <div className="font-semibold text-[#221d18]">
                Active Attire Bonus
              </div>
              <p className="mt-0.5 font-mono text-[11px] font-medium text-[#1b7a58]">
                {equippedCostume.bonusLabel}
              </p>
              <div className="mt-2 font-semibold text-[#221d18]">
                Bloodline Passive
              </div>
              <p className="mt-0.5 font-mono text-[11px] font-medium text-[#593b8b]">
                {selectedOrigin.bonusLabel}
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex flex-col md:col-span-7">
            <div className="grid grid-cols-2 gap-1 rounded-xl border border-[#d5c7ad] bg-[#f1e9d7] p-1">
              <button
                type="button"
                onClick={() => setTab("identity")}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === "identity"
                    ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
                    : "text-[#5c5243] hover:text-[#221d18]"
                }`}
              >
                Identity &amp; Bloodline
              </button>
              <button
                type="button"
                onClick={() => setTab("wardrobe")}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === "wardrobe"
                    ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
                    : "text-[#5c5243] hover:text-[#221d18]"
                }`}
              >
                Costume Wardrobe ({game.protagonist.unlockedCostumes.length}/
                {COSTUMES.length})
              </button>
            </div>

            {tab === "identity" ? (
              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="dao-name-input"
                    className="mb-1.5 block text-xs font-semibold text-[#221d18]"
                  >
                    Dao Name
                  </label>
                  <input
                    id="dao-name-input"
                    type="text"
                    maxLength={28}
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    placeholder="Enter your cultivator name..."
                    className="min-h-[44px] w-full rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3.5 text-sm text-[#221d18] placeholder-[#8c7d68] focus:border-[#a46a10] focus:outline-none"
                  />
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold text-[#221d18]">
                    Bloodline Origin
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {ORIGINS.map((origin) => {
                      const active = originDraft === origin.id;
                      return (
                        <button
                          key={origin.id}
                          type="button"
                          onClick={() => setOriginDraft(origin.id)}
                          className={`rounded-xl border p-3 text-left transition-colors ${
                            active
                              ? "border-[#a46a10] bg-[#f9efdc]"
                              : "border-[#dcd0b6] bg-[#f1e9d7] hover:border-[#a46a10]"
                          }`}
                        >
                          <div className="text-xs font-semibold text-[#221d18]">
                            {origin.name}
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#5c5243]">
                            {origin.desc}
                          </p>
                          <p className="mt-1.5 font-mono text-[10px] font-medium text-[#593b8b]">
                            {origin.bonusLabel}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold text-[#221d18]">
                    Temperament Trait
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {TRAITS.map((trait) => {
                      const active = traitDraft === trait.id;
                      return (
                        <button
                          key={trait.id}
                          type="button"
                          onClick={() => setTraitDraft(trait.id)}
                          className={`rounded-xl border p-2.5 text-left transition-colors ${
                            active
                              ? "border-[#1b7a58] bg-[#e4f2eb]"
                              : "border-[#dcd0b6] bg-[#f1e9d7] hover:border-[#1b7a58]"
                          }`}
                        >
                          <div className="text-xs font-semibold text-[#221d18]">
                            {trait.name}
                          </div>
                          <p className="mt-0.5 text-[11px] text-[#5c5243]">
                            {trait.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  {savedNotice ? (
                    <span className="text-xs font-semibold text-[#1b7a58]">
                      Identity updated across the sect.
                    </span>
                  ) : (
                    <span className="text-xs text-[#5c5243]">
                      Companions will address you by this name.
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={handleApplyIdentity}
                    className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-5 py-2 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b]"
                  >
                    <UserCheck className="h-4 w-4" />
                    <span>
                      {isOpeningCreation ? "Inscribe Dao & Begin Story" : "Save Identity"}
                    </span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                {COSTUMES.map((costume) => {
                  const unlocked = game.protagonist.unlockedCostumes.includes(
                    costume.id
                  );
                  const eligible = isCostumeEligible(costume.id, game);
                  const equipped =
                    game.protagonist.equippedCostumeId === costume.id;

                  return (
                    <div
                      key={costume.id}
                      className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${
                        equipped
                          ? "border-[#a46a10] bg-[#f9efdc]"
                          : "border-[#dcd0b6] bg-[#f1e9d7]"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <DaoImg
                          src={getProtagonistPortraitUrl(costume.id, activePose)}
                          alt={costume.name}
                          className="h-16 w-12 shrink-0 rounded-lg border border-[#c9b99c] object-cover object-top"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-[#221d18]">
                            {costume.name}
                          </div>
                          <div className="text-[11px] font-medium text-[#a46a10]">
                            {costume.subtitle}
                          </div>
                          <p className="mt-0.5 font-mono text-[11px] font-medium text-[#1b7a58]">
                            {costume.bonusLabel}
                          </p>
                          {!unlocked && (
                            <p className="mt-0.5 text-[11px] text-[#5c5243]">
                              Unlock: {costume.unlockHint}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        disabled={equipped || (!unlocked && !eligible)}
                        onClick={() => onEquipCostume(costume.id)}
                        className={`flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          equipped
                            ? "border-[#a46a10] bg-[#a46a10] text-[#fffaf0]"
                            : unlocked
                            ? "border-[#1b7a58] bg-[#1b7a58] text-white hover:bg-[#156146]"
                            : eligible
                            ? "border-[#593b8b] bg-[#593b8b] text-[#faf7ff] hover:bg-[#472e70]"
                            : "border-[#d5c7ad] bg-[#ede4d1] text-[#736654] opacity-70"
                        }`}
                      >
                        {equipped ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Equipped</span>
                          </>
                        ) : unlocked ? (
                          <span>Equip</span>
                        ) : eligible ? (
                          <>
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Unlock &amp; Equip</span>
                          </>
                        ) : (
                          <>
                            <Lock className="h-3.5 w-3.5" />
                            <span>Locked</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
