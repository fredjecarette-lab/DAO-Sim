import React, { useEffect, useRef, useState } from "react";
import {
  Sparkles,
  X,
  Heart,
  Eye,
  EyeOff,
  Wine,
  Waves,
  Swords,
  Moon,
  Lock,
  ChevronRight,
  MessageSquare,
} from "lucide-react";
import {
  checkOptionRequirements,
  getPavilionGuidedChoices,
} from "../data/guidedDialogue";
import {
  Companion,
  DialogueOption,
  DialogueTone,
  GameState,
  GatheringOccasion,
  GatheringSession,
} from "../types/game";
import { DaoImg } from "./DaoImg";

interface PavilionGatheringPanelProps {
  availableCompanions: Companion[];
  gameState: GameState;
  gathering: GatheringSession | null;
  isHosting: boolean;
  gatheringError: string | null;
  onStartGathering: (invitedIds: string[], occasion: GatheringOccasion) => Promise<void>;
  onAdvanceGathering: (option: DialogueOption) => Promise<void>;
  onEndGathering: () => void;
  onToggleAiFreshProse: () => void;
}

const OCCASIONS: {
  id: GatheringOccasion;
  label: string;
  desc: string;
  icon: typeof Wine;
}[] = [
  {
    id: "banquet",
    label: "Moonlit Wine Banquet",
    desc: "Spiced lotus wine, banter, jealousy sparks, and warm laughter.",
    icon: Wine,
  },
  {
    id: "hotspring",
    label: "Spirit Hot Spring",
    desc: "Steaming jade pools where rivalries and defenses melt away.",
    icon: Waves,
  },
  {
    id: "council",
    label: "War & Scheme Council",
    desc: "Plot conquests with your generals, spymasters, and sect ladies.",
    icon: Swords,
  },
  {
    id: "tryst",
    label: "Silken Canopy Tryst (Fade to Black)",
    desc: "Intimate kisses behind crimson curtains with high-affection ladies.",
    icon: Moon,
  },
];

const TONE_BADGE: Record<DialogueTone, { label: string; style: string }> = {
  noble: { label: "Noble", style: "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]" },
  charm: { label: "Charm", style: "border-[#d9b97e] bg-[#f9efdc] text-[#7c4d08]" },
  villain: { label: "Villain", style: "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]" },
  intimate: { label: "Intimate", style: "border-[#c8b5e3] bg-[#efe9f7] text-[#492f75]" },
};

export const PavilionGatheringPanel: React.FC<PavilionGatheringPanelProps> = ({
  availableCompanions,
  gameState,
  gathering,
  isHosting,
  gatheringError,
  onStartGathering,
  onAdvanceGathering,
  onEndGathering,
  onToggleAiFreshProse,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    availableCompanions.slice(0, 3).map((c) => c.id)
  );
  const [occasion, setOccasion] = useState<GatheringOccasion>("banquet");
  const [showThoughts, setShowThoughts] = useState(true);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [gathering?.turns.length, isHosting]);

  const toggleGuest = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 4) return prev;
      return [...prev, id];
    });
  };

  const selectedGuests = availableCompanions.filter((c) =>
    selectedIds.includes(c.id)
  );
  const compMap = new Map(availableCompanions.map((c) => [c.id, c]));

  // Compute chemistry tags among selected guests
  const chemistryNotes: { text: string; tone: "ally" | "rival" | "spark" }[] = [];
  const favGuest = selectedGuests.find(
    (c) => c.id === gameState.favoriteCompanionId && c.gender === "female"
  );
  if (favGuest && selectedGuests.some((c) => c.id !== favGuest.id && c.gender === "female")) {
    chemistryNotes.push({
      text: `${favGuest.name}: Crowned Favorite Consort at Table`,
      tone: "spark",
    });
  }
  for (let i = 0; i < selectedGuests.length; i++) {
    for (let j = i + 1; j < selectedGuests.length; j++) {
      const a = selectedGuests[i];
      const b = selectedGuests[j];
      if (
        a.gender === "female" &&
        b.gender === "female" &&
        (a.interRomance?.partnerId === b.id || b.interRomance?.partnerId === a.id)
      ) {
        chemistryNotes.push({
          text: `${a.name} & ${b.name}: Inner-Court Pillow-Sisters`,
          tone: "spark",
        });
      } else if (a.dislikes.includes(b.id) || b.dislikes.includes(a.id)) {
        chemistryNotes.push({
          text: `${a.name} & ${b.name}: Harem / Martial Rivalry`,
          tone: "rival",
        });
      } else if (a.likes.includes(b.id) || b.likes.includes(a.id)) {
        chemistryNotes.push({
          text: `${a.name} & ${b.name}: Close Allies`,
          tone: "ally",
        });
      }
    }
  }

  const trystEligible =
    selectedGuests.length >= 2 &&
    selectedGuests.every((c) => c.gender === "female" && c.affection >= 45);

  const invitedInSession = gathering
    ? availableCompanions.filter((c) => gathering.invitedIds.includes(c.id))
    : [];
  const guidedChoices = gathering
    ? getPavilionGuidedChoices(gathering.occasion, invitedInSession, gameState)
    : [];
  const leadGuest = invitedInSession[0] ?? availableCompanions[0];

  return (
    <div className="space-y-4">
      {!gathering ? (
        <>
          <section className="overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#faf5ea] shadow-sm">
            <div className="relative h-36 w-full sm:h-40">
              <DaoImg
                src="/src/assets/images/pavilion_lantern_hall_1794843101470.webp"
                alt="Crimson-Jade Inner Pavilion lit by warm golden lanterns"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1712]/90 via-[#1c1712]/40 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs text-[#e8d5b0]">
                    Invite 2 to 4 Guests Together
                  </p>
                  <h3
                    className="text-lg font-semibold text-[#faf5ea]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Crimson-Jade Inner Pavilion
                  </h3>
                </div>
                <span className="font-mono text-xs font-medium tabular-nums text-[#f4d898]">
                  {selectedIds.length}/4 invited
                </span>
              </div>
            </div>
            <div className="p-4 pt-3">
              <p className="text-xs text-[#5c5243]">
                Host banquets, hot spring retreats, or war councils. Invited allies, rivals, and sworn brothers interact with each other dynamically.
              </p>

              <div className="dao-scroll mt-3 grid max-h-[260px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
                {availableCompanions.map((c) => {
                  const chosen = selectedIds.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleGuest(c.id)}
                      className={`flex items-center gap-2.5 rounded-lg border p-2 text-left transition-colors ${
                        chosen
                          ? "border-[#a46a10] bg-[#f9efdc]"
                          : "border-[#dcd0b6] bg-[#f1e9d7] hover:border-[#a46a10]"
                      }`}
                    >
                      <DaoImg
                        src={c.portraitUrl}
                        alt={c.name}
                        className="h-10 w-10 shrink-0 rounded-lg border border-[#c9b99c] object-cover object-top"
                      />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-[#221d18]">
                          {c.name}
                        </div>
                        <div className="truncate text-[10px] text-[#5c5243]">
                          {c.gender === "male" ? "Brother" : "Lady"} · Aff {c.affection}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {chemistryNotes.length > 0 && (
                <div className="mt-3 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3">
                  <p className="text-[11px] font-semibold text-[#a46a10]">
                    Guest Chemistry Preview
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-2 text-xs font-medium">
                    {chemistryNotes.map((n, i) => (
                      <span
                        key={i}
                        className={
                          n.tone === "spark"
                            ? "text-[#9e2433]"
                            : n.tone === "rival"
                            ? "text-[#593b8b]"
                            : "text-[#1b7a58]"
                        }
                      >
                        · {n.text}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <h3
              className="text-sm font-semibold text-[#a46a10]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Select Gathering Occasion
            </h3>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {OCCASIONS.map((occ) => {
                const Icon = occ.icon;
                const disabled = occ.id === "tryst" && !trystEligible;
                const active = occasion === occ.id;
                return (
                  <button
                    key={occ.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => setOccasion(occ.id)}
                    className={`flex items-start gap-3 rounded-xl border p-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                      active
                        ? "border-[#a46a10] bg-[#f9efdc]"
                        : "border-[#dcd0b6] bg-[#f1e9d7] hover:border-[#a46a10]"
                    }`}
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#a46a10]" />
                    <div>
                      <div className="text-xs font-semibold text-[#221d18]">
                        {occ.label}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[#5c5243]">
                        {disabled
                          ? "Requires 2-4 invited ladies with Affection 45+."
                          : occ.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {gatheringError && (
              <div className="mt-3 rounded-lg border border-[#deb1b7] bg-[#fae9ec] px-3 py-2 text-xs text-[#851c29]">
                {gatheringError}
              </div>
            )}

            <button
              type="button"
              disabled={selectedIds.length < 2 || isHosting}
              onClick={() => void onStartGathering(selectedIds, occasion)}
              className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#593b8b] bg-[#593b8b] px-4 py-2 text-xs font-semibold text-[#faf7ff] transition-colors hover:bg-[#472e70] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Sparkles className="h-4 w-4" />
              <span>
                {isHosting
                  ? "Preparing Jade Pavilion..."
                  : `Host Gathering (${selectedIds.length} Guests)`}
              </span>
            </button>
          </section>
        </>
      ) : (
        <section className="overflow-hidden rounded-xl border border-[#c9b99c] bg-[#faf5ea] shadow-md">
          {/* Active Gathering Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d5c7ad] bg-[#f1e9d7] px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex -space-x-2">
                {gathering.invitedIds.map((id) => {
                  const g = compMap.get(id);
                  if (!g) return null;
                  return (
                    <DaoImg
                      key={id}
                      src={g.portraitUrl}
                      alt={g.name}
                      className="h-10 w-10 rounded-full border-2 border-[#faf5ea] object-cover object-top"
                    />
                  );
                })}
              </div>
              <div className="min-w-0">
                <h4
                  className="truncate text-sm font-semibold text-[#a46a10]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {OCCASIONS.find((o) => o.id === gathering.occasion)?.label ??
                    "Private Pavilion"}
                </h4>
                <p className="truncate text-xs text-[#5c5243]">
                  Guests:{" "}
                  {gathering.invitedIds
                    .map((id) => compMap.get(id)?.name ?? id)
                    .join(", ")}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleAiFreshProse}
                title="When ON, AI freshly re-voices your guided prebaked gathering beats"
                className={`flex min-h-[38px] items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  gameState.aiFreshProse
                    ? "border-[#c8b5e3] bg-[#efe9f7] text-[#492f75]"
                    : "border-[#c9b99c] bg-[#faf5ea] text-[#5c5243] hover:text-[#221d18]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{gameState.aiFreshProse ? "AI Fresh Prose: On" : "Prebaked Canon"}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowThoughts((v) => !v)}
                className="flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#c9b99c] bg-[#faf5ea] px-2.5 py-1.5 text-xs text-[#5c5243] hover:text-[#221d18]"
              >
                {showThoughts ? (
                  <Eye className="h-3.5 w-3.5" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5" />
                )}
                <span className="hidden sm:inline">Thoughts</span>
              </button>

              <button
                type="button"
                onClick={onEndGathering}
                className="flex min-h-[38px] items-center gap-1 rounded-lg border border-[#c9b99c] bg-[#faf5ea] px-3 py-1.5 text-xs font-semibold text-[#221d18] hover:bg-[#e7dcc4]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Conclude</span>
              </button>
            </div>
          </div>

          {/* Multi-Speaker Scene Feed */}
          <div className="dao-scroll max-h-[360px] space-y-4 overflow-y-auto bg-[#faf5ea] p-4">
            {gathering.turns.map((turn) => (
              <div key={turn.id} className="space-y-2.5">
                {turn.playerLine && (
                  <div className="flex justify-end">
                    <div className="max-w-[88%] rounded-xl border border-[#9ecdb9] bg-[#e4f2eb] px-3.5 py-2 text-sm text-[#145c42]">
                      {turn.playerLine}
                    </div>
                  </div>
                )}

                {turn.narratorNote && (
                  <div
                    className={`rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                      turn.isFadeToBlack
                        ? "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]"
                        : "border-[#dcd0b6] bg-[#f1e9d7] italic text-[#4a4033]"
                    }`}
                  >
                    {turn.isFadeToBlack && (
                      <div className="mb-1 flex items-center gap-1.5 font-semibold text-[#9e2433]">
                        <Heart className="h-3.5 w-3.5" />
                        <span>Silken Curtain · Fade to Black</span>
                      </div>
                    )}
                    {turn.narratorNote}
                  </div>
                )}

                {turn.beats.map((beat) => {
                  const guest = compMap.get(beat.speakerId);
                  return (
                    <div
                      key={beat.id}
                      className="flex items-start gap-2.5 rounded-xl border border-[#dcd0b6] bg-[#f5efe2] p-3"
                    >
                      {guest && (
                        <DaoImg
                          src={guest.portraitUrl}
                          alt={beat.speakerName}
                          className="h-10 w-10 shrink-0 rounded-lg border border-[#c9b99c] object-cover object-top"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="text-xs font-semibold text-[#a46a10]">
                            {beat.speakerName}
                          </span>
                          {beat.towardName && (
                            <span className="text-[11px] text-[#736654]">
                              → toward {beat.towardName}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-[#221d18]">
                          {beat.text}
                        </p>
                        {showThoughts && beat.innerThought && (
                          <p className="mt-1.5 border-t border-[#e4dac4] pt-1 text-xs italic text-[#593b8b]">
                            Inner thought: {beat.innerThought}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}

            {isHosting && (
              <div className="rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] px-3.5 py-2.5 text-xs text-[#5c5243]">
                Your guests exchange glances beneath the lantern glow...
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Guided Prebaked Pavilion Choices */}
          <div className="border-t-2 border-[#c29d5e] bg-[#221b14] p-3.5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#e8b954]">
                <MessageSquare className="h-3.5 w-3.5" />
                Speak to the Pavilion · Choose Your Action
              </p>
              <span className="text-[11px] text-[#cbbda2]">
                {gameState.aiFreshProse
                  ? "Guided choices · AI varies guest reactions within canon"
                  : "Prebaked canon · deterministic chemistry & intimacy"}
              </span>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {guidedChoices.map((opt: DialogueOption, idx: number) => {
                const badge = TONE_BADGE[opt.tone] ?? TONE_BADGE.charm;
                const check = leadGuest
                  ? checkOptionRequirements(opt.req, leadGuest, gameState)
                  : { met: true };
                return (
                  <button
                    key={opt.id ?? idx}
                    type="button"
                    disabled={isHosting || !check.met}
                    onClick={() => void onAdvanceGathering(opt)}
                    className="dao-dialogue-choice-dark group flex min-h-[52px] items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#e8b954]/70 bg-[#e8b954]/20 font-mono text-xs font-bold text-[#f4d58d] group-hover:bg-[#e8b954] group-hover:text-[#1c140a]">
                        {idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold ${badge.style}`}
                          >
                            {badge.label}
                          </span>
                          {opt.isFadeToBlack && (
                            <span className="shrink-0 rounded border border-[#c8b5e3] bg-[#492f75] px-1.5 py-0.5 text-[10px] font-semibold text-[#faf5ea]">
                              Curtain Tryst
                            </span>
                          )}
                          <span className="text-xs font-semibold text-[#faf5ea] group-hover:text-[#ffe8b3]">
                            {opt.label}
                          </span>
                        </div>
                        {opt.prompt && (
                          <p className="mt-0.5 line-clamp-1 text-[10.5px] italic text-[#d5c4a1]">
                            “{opt.prompt.replace(/^\*|\*$/g, "")}”
                          </p>
                        )}
                        {!check.met && check.reason && (
                          <div className="mt-1 flex items-center gap-1 text-[10px] font-medium text-[#ff9aa8]">
                            <Lock className="h-3 w-3" />
                            <span>{check.reason}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#e8b954]/40 bg-[#e8b954]/10 text-[#f4d58d] transition-transform group-hover:translate-x-0.5 group-hover:border-[#e8b954] group-hover:bg-[#e8b954]/25">
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
