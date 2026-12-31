import { promptPreview } from "../utils/promptPreview";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { pavilionGatheringSeats, pavilionGatheringWarmth } from "../data/gameData";
import { sceneText } from "./ui/SceneText";
import { Check, Eye, EyeOff, Heart, Lock, Moon, Sparkles, Swords, Waves, Wine } from "lucide-react";
import { checkOptionRequirements, getPavilionGuidedChoices, milestonesDone } from "../data/guidedDialogue";
import {
  Companion,
  DialogueOption,
  DialogueTone,
  GameState,
  GatheringOccasion,
  GatheringSession,
} from "../types/game";
import { DaoImg } from "./DaoImg";
import { Button, DaoWait, FoldToggle, Panel, ScrollHeader, SmoothCollapse, Stagger, cx } from "./ui";
import { BondIcon, InkChoice, Portrait } from "./companions/shared";
import { aiReady } from "../ai/transport";
import { useSleek } from "../utils/uiStyle";
import { Tag } from "./world/parts";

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
    label: "Behind the Silken Canopy",
    desc: "Kisses behind crimson curtains with the ladies closest to you; the rest is left to the dark.",
    icon: Moon,
  },
];

/** Guests shown before the fold (the closest bonds). */
const GUESTS_SHOWN = 6;

const TONE_BADGE: Record<DialogueTone, { label: string; style: string }> = {
  noble: { label: "Noble", style: "border-[#9ecdb9] bg-[#e4f2eb] text-[#145c42]" },
  charm: { label: "Charm", style: "border-[#d9b97e] bg-[#f6f3ec] text-[#7c4d08]" },
  villain: { label: "Villain", style: "border-[#deb1b7] bg-[#fae9ec] text-[#851c29]" },
  intimate: { label: "Intimate", style: "border-[#c8b5e3] bg-[#efe9f7] text-[#492f75]" },
  sultry: { label: "Sultry", style: "border-[#d48b9c] bg-[#faeaee] text-[#7f1833]" },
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
  const seats = pavilionGatheringSeats(gameState);
  const warmth = Math.round((pavilionGatheringWarmth(gameState) - 1) * 100);
  // Closest first (Affection / Brotherhood); the first few stand out, the rest wait in a fold.
  const byBond = useMemo(() => [...availableCompanions].sort((a, b) => b.affection - a.affection), [availableCompanions]);
  const [selectedIds, setSelectedIds] = useState<string[]>(() => byBond.slice(0, seats).map((c) => c.id));
  const [allGuests, setAllGuests] = useState(() => byBond.slice(GUESTS_SHOWN).some((c) => selectedIds.includes(c.id)));
  // Both seats taken: a third tap seats the new guest in place of the first one picked, and says so.
  const [swapNote, setSwapNote] = useState<string | null>(null);
  const [occasion, setOccasion] = useState<GatheringOccasion>("banquet");
  const [showThoughts, setShowThoughts] = useState(true);
  const sleek = useSleek();
  const endRef = useRef<HTMLDivElement | null>(null);
  const feedRef = useRef<HTMLDivElement | null>(null);

  // Keep the newest beat in view inside the scene feed (without yanking the whole page).
  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    feed.scrollTo({ top: feed.scrollHeight, behavior: "smooth" });
  }, [gathering?.turns.length, isHosting]);

  const toggleGuest = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
      setSwapNote(null);
    } else if (selectedIds.length >= seats) {
      const out = availableCompanions.find((c) => c.id === selectedIds[0]);
      setSelectedIds([...selectedIds.slice(1), id]);
      setSwapNote(out ? `Seats full · ${out.name} steps aside` : null);
    } else {
      setSelectedIds([...selectedIds, id]);
      setSwapNote(null);
    }
  };

  const selectedGuests = availableCompanions.filter((c) => selectedIds.includes(c.id));
  const compMap = new Map(availableCompanions.map((c) => [c.id, c]));

  // Compute chemistry tags among selected guests
  const chemistryNotes: { text: string; tone: "ally" | "rival" | "spark" }[] = [];
  const favGuest = selectedGuests.find((c) => c.id === gameState.favoriteCompanionId && c.gender === "female");
  if (favGuest && selectedGuests.some((c) => c.id !== favGuest.id && c.gender === "female")) {
    chemistryNotes.push({
      text: `${favGuest.name}: favourite consort`,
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
          text: `${a.name} & ${b.name}: ${
            [a.interRomance?.status, b.interRomance?.status].includes("bonded")
              ? "lovers"
              : [a.interRomance?.status, b.interRomance?.status].includes("courting")
              ? "courting"
              : "a secret crush"
          }`,
          tone: "spark",
        });
      } else if (a.dislikes.includes(b.id) || b.dislikes.includes(a.id)) {
        chemistryNotes.push({
          text: `${a.name} & ${b.name}: rivals`,
          tone: "rival",
        });
      } else if (a.likes.includes(b.id) || b.likes.includes(a.id)) {
        chemistryNotes.push({
          text: `${a.name} & ${b.name}: close allies`,
          tone: "ally",
        });
      }
    }
  }

  // The order of firsts (bible §2): a night together waits for the first night with each guest.
  const trystEligible =
    selectedGuests.length >= 2 &&
    selectedGuests.every((c) => c.gender === "female" && c.affection >= 45 && milestonesDone(c, gameState) >= 4);

  const invitedInSession = gathering ? availableCompanions.filter((c) => gathering.invitedIds.includes(c.id)) : [];
  // Each turn offers fresh replies (they rotate through the occasion's pool) plus any special moves
  // you've unlocked (seat your Favourite, a kiss, the curtains…), never one you've already said.
  const guidedChoices = (() => {
    if (!gathering) return [] as DialogueOption[];
    const base = getPavilionGuidedChoices(gathering.occasion, invitedInSession, gameState);
    const BASIC = new Set(["pav_harmony_toast", "pav_playful_game", "pav_villain_whisper"]);
    const special = base.filter((o) => !BASIC.has(o.id ?? ""));
    const rotating = gathering.followUpChoices?.length ? gathering.followUpChoices : base.filter((o) => BASIC.has(o.id ?? ""));
    const said = new Set(gathering.turns.map((t) => t.playerLine).filter(Boolean));
    const fresh = [...rotating, ...special].filter((o) => !said.has(o.prompt));
    return fresh.length ? fresh : rotating;
  })();
  const leadGuest = invitedInSession[0] ?? availableCompanions[0];

  const guestTile = (c: Companion) => {
    const chosen = selectedIds.includes(c.id);
    return (
      <button
        key={c.id}
        type="button"
        aria-pressed={chosen}
        onClick={() => toggleGuest(c.id)}
        className={cx(
          "pressable relative flex min-h-[52px] min-w-0 items-center gap-2 rounded-lg border p-1.5 text-left transition-colors",
          chosen ? "border-gold bg-[#f6f3eb] shadow-[inset_0_0_0_1px_var(--gold)]" : "border-ink/15 bg-paper-4/70"
        )}
      >
        <Portrait c={c} className="h-10 w-10 border border-[color:var(--thread)]" />
        <span className="min-w-0 flex-1">
          <span className="line-clamp-2 text-[12.5px] font-semibold leading-snug text-ink">{c.name}</span>
          <span className="flex min-w-0 items-center gap-1 truncate text-[11px] tabular-nums text-ink-3">
            {!sleek && <span>{c.gender === "male" ? "Brother" : "Lady"} ·</span>}
            <BondIcon c={c} className={cx("h-3 w-3", c.gender === "male" ? "text-jade" : "text-vermilion")} />
            <span aria-label={c.gender === "male" ? "Brotherhood" : "Affection"}>{c.affection}</span>
          </span>
        </span>
        {chosen && (
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-vermilion text-white">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
        )}
      </button>
    );
  };

  /* ------------------------------------------------------------ setup */
  if (!gathering) {
    return (
      <div className="space-y-4">
        <Panel animate padding="none">
          <div className="relative h-36 w-full">
            <DaoImg
              src="/src/assets/images/pavilion_lantern_hall_1794843101470.webp"
              alt="Crimson-Jade Inner Pavilion lit by warm golden lanterns"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#16171c]/90 via-[#16171c]/35 to-transparent" />
            <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11.5px] text-[#e3dfd4]">
                  {seats} guests{warmth > 0 ? ` · bonds +${warmth}%` : ""}
                </p>
                <h3 className="truncate font-heading text-[18px] font-bold text-[#fbfaf6]">Crimson-Jade Pavilion</h3>
              </div>
              <span className="shrink-0 rounded-full border border-gold-2/50 bg-[#16171c]/70 px-2.5 py-1 text-[12px] font-bold tabular-nums text-gold-2">
                {selectedIds.length}/{seats}
              </span>
            </div>
          </div>

          <div className="p-3.5">
            <ScrollHeader title="Guests" meta={`${selectedIds.length}/${seats} invited`} />
            {availableCompanions.length === 0 ? (
              <p className="text-[12.5px] text-ink-3">No companions yet</p>
            ) : (
              <>
                <Stagger className="grid grid-cols-2 gap-2">{byBond.slice(0, GUESTS_SHOWN).map(guestTile)}</Stagger>
                {byBond.length > GUESTS_SHOWN && (
                  <>
                    <button
                      type="button"
                      aria-expanded={allGuests}
                      onClick={() => setAllGuests((o) => !o)}
                      className="pressable mt-2 flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg px-1 text-[12.5px] font-semibold text-ink-2"
                    >
                      <span>All guests · {byBond.length}</span>
                      <FoldToggle open={allGuests} size="sm" />
                    </button>
                    <SmoothCollapse open={allGuests}>
                      <div className="grid grid-cols-2 gap-2 pt-1">{byBond.slice(GUESTS_SHOWN).map(guestTile)}</div>
                    </SmoothCollapse>
                  </>
                )}
                {swapNote && (
                  <p role="status" className="mt-2 text-[11.5px] font-semibold text-vermilion">
                    {swapNote}
                  </p>
                )}
              </>
            )}

            {chemistryNotes.length > 0 && sleek && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {chemistryNotes.map((n, i) => (
                  <Tag key={i} tone={n.tone === "spark" ? "vermilion" : n.tone === "rival" ? "violet" : "jade"}>
                    {n.text}
                  </Tag>
                ))}
              </div>
            )}
            {chemistryNotes.length > 0 && !sleek && (
              <div className="mt-3 border-t border-[color:var(--hairline)] pt-2.5">
                <div className="mb-1 text-[10.5px] font-bold uppercase tracking-[0.1em] text-gold">Chemistry</div>
                <ul className="space-y-0.5 text-[12px] font-medium">
                  {chemistryNotes.map((n, i) => (
                    <li
                      key={i}
                      className={
                        n.tone === "spark" ? "text-vermilion" : n.tone === "rival" ? "text-[#593b8b]" : "text-jade"
                      }
                    >
                      · {n.text}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Panel>

        <Panel>
          <ScrollHeader title="Occasion" />
          <div role="radiogroup" aria-label="Gathering occasion" className="space-y-1.5">
            {OCCASIONS.map((occ) => {
              const Icon = occ.icon;
              const disabled = occ.id === "tryst" && !trystEligible;
              const active = occasion === occ.id;
              return (
                <button
                  key={occ.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  disabled={disabled}
                  onClick={() => setOccasion(occ.id)}
                  className={cx(
                    "pressable flex w-full items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-75",
                    sleek ? "min-h-[48px]" : "min-h-[52px]",
                    active ? "border-gold bg-[#f6f3eb] shadow-[inset_0_0_0_1px_var(--gold)]" : "border-ink/15 bg-paper-4/70"
                  )}
                >
                  <span
                    className={cx(
                      "grid h-9 w-9 shrink-0 place-items-center rounded-full",
                      active ? "bg-vermilion text-[#fffaf2]" : "bg-paper-3 text-gold"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-semibold leading-snug text-ink">{occ.label}</span>
                    {(!sleek || active || disabled) && (
                      <span className="block text-[11.5px] leading-snug text-ink-3">
                        {disabled ? (sleek ? `${seats} ladies · Affection 45 · bond scene 4` : `Needs ${seats} ladies · Affection 45 · bond scene 4 each`) : occ.desc}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {gatheringError && (
            <p className="mt-3 rounded-md bg-vermilion/10 px-3 py-2 text-[12px] text-vermilion">{gatheringError}</p>
          )}

          <Button
            variant="primary"
            size="lg"
            block
            className="mt-3.5"
            disabled={selectedIds.length < 2 || isHosting}
            onClick={() => void onStartGathering(selectedIds, occasion)}
            icon={<Sparkles className="h-4 w-4" />}
          >
            {isHosting ? "Preparing the pavilion…" : `Host Gathering · ${selectedIds.length} guests`}
          </Button>
        </Panel>
      </div>
    );
  }

  /* ------------------------------------------------------------ live scene */
  return (
    <div className="space-y-4">
      <Panel animate padding="none">
        <div className="flex items-center gap-3 px-3.5 pb-2.5 pt-3.5">
          <span className="flex shrink-0 -space-x-2.5">
            {gathering.invitedIds.map((id) => {
              const g = compMap.get(id);
              return g ? <Portrait key={id} c={g} round className="h-9 w-9 border-2 border-paper-2 shadow-sm" /> : null;
            })}
          </span>
          <div className="min-w-0 flex-1">
            <h4 className="line-clamp-2 leading-snug font-heading text-[15px] font-bold text-ink">
              {OCCASIONS.find((o) => o.id === gathering.occasion)?.label ?? "Private Pavilion"}
            </h4>
            <p className="text-[11.5px] leading-snug text-ink-3">
              {gathering.invitedIds.map((id) => compMap.get(id)?.name ?? id).join(", ")}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 border-b border-[color:var(--hairline)] px-3.5 pb-2.5">
          {aiReady() && <button
            type="button"
            onClick={onToggleAiFreshProse}
            aria-pressed={gameState.gatheringAiProse ?? true}
            title="Fresh scenes and reactions each time"
            className={cx(
              "pressable inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-1 text-[12px] font-semibold"
            )}
          >
            <span
              className={cx(
                "inline-flex h-8 items-center gap-1.5 rounded-full border px-3",
                (gameState.gatheringAiProse ?? true)
                  ? "border-[#593b8b] bg-[#593b8b] text-white"
                  : "border-ink/25 bg-paper-4/60 text-ink-2"
              )}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {(gameState.gatheringAiProse ?? true) ? "Varied wording" : "Written wording"}
            </span>
          </button>}
          <button
            type="button"
            onClick={() => setShowThoughts((v) => !v)}
            aria-pressed={showThoughts}
            aria-label={showThoughts ? "Hide inner thoughts" : "Show inner thoughts"}
            className="pressable grid h-11 w-11 place-items-center rounded-full text-ink-2"
          >
            {showThoughts ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </button>
          <Button variant="ghost" size="sm" className="ml-auto" onClick={onEndGathering}>
            Conclude
          </Button>
        </div>

        {/* Multi-speaker scene feed */}
        <div
          ref={feedRef}
          className="smooth-scroll max-h-[52dvh] space-y-3 overflow-y-auto overscroll-contain p-3.5"
          style={{
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0, #000 18px)",
            maskImage: "linear-gradient(to bottom, transparent 0, #000 18px)",
          }}
        >
          {gathering.turns.map((turn) => (
            <div key={turn.id} className="anim-stagger space-y-2.5">
              {turn.playerLine && (
                <div className="flex justify-end">
                  <div className="max-w-[86%] rounded-lg rounded-tr-sm border border-jade/25 bg-[#e3efe6] px-3 py-2 text-[13.5px] leading-relaxed text-[#123d2d] shadow-[0_1px_3px_rgba(20,20,30,0.1)]">
                    <span className="mb-0.5 block text-right text-[10px] font-bold uppercase tracking-wide text-jade">You</span>
                    {turn.playerLine}
                  </div>
                </div>
              )}

              {turn.narratorNote && (
                <div
                  className={cx(
                    "rounded-md px-3 py-2 text-[12.5px] leading-relaxed",
                    turn.isFadeToBlack ? "bg-vermilion/10 text-[#611521]" : "bg-paper-3/60 italic text-ink-2"
                  )}
                >
                  {turn.isFadeToBlack && (
                    <div className="mb-1 flex items-center gap-1.5 font-semibold not-italic text-vermilion">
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
                  <div key={beat.id} className="flex items-start gap-2">
                    {guest && <Portrait c={guest} round className="mt-0.5 h-9 w-9 border border-gold/60" alt={beat.speakerName} />}
                    <div className="min-w-0 flex-1 rounded-lg rounded-tl-sm border border-[color:var(--thread)] bg-paper-4 px-3 py-2 shadow-[0_1px_4px_rgba(20,20,30,0.1)]">
                      <div className="flex flex-wrap items-baseline gap-x-1.5">
                        <span className="font-heading text-[13px] font-bold text-gold">{beat.speakerName}</span>
                        {beat.towardName && <span className="text-[11px] text-ink-3">→ {beat.towardName}</span>}
                      </div>
                      <p className="mt-0.5 whitespace-pre-wrap text-[13.5px] leading-relaxed text-ink">
                        {sceneText(beat.text, "text-ink-2")}
                      </p>
                      {showThoughts && beat.innerThought && (
                        <p className="mt-1.5 border-t border-[color:var(--hairline)] pt-1 text-[12px] italic text-[#593b8b]">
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
            <p className="flex items-center gap-2 px-1 text-[12.5px] italic text-ink-3">
              <DaoWait size={30} />
              Your guests exchange glances beneath the lantern glow…
            </p>
          )}
          <div ref={endRef} />
        </div>
      </Panel>

      {/* Guided prebaked pavilion choices */}
      <Panel>
        <ScrollHeader
          title="Your words"
        />
        <div className="space-y-1.5">
          {guidedChoices.map((opt: DialogueOption, idx: number) => {
            const badge = TONE_BADGE[opt.tone] ?? TONE_BADGE.charm;
            const check = leadGuest ? checkOptionRequirements(opt.req, leadGuest, gameState) : { met: true };
            return (
              <InkChoice
                key={opt.id ?? idx}
                index={idx + 1}
                disabled={isHosting || !check.met}
                onClick={() => void onAdvanceGathering(opt)}
                badge={
                  <>
                    <span className={cx("rounded border px-1.5 py-px text-[10px] font-semibold", badge.style)}>
                      {badge.label}
                    </span>
                    {opt.isFadeToBlack && (
                      <span className="rounded border border-[#c8b5e3] bg-[#492f75] px-1.5 py-px text-[10px] font-semibold text-[#fbfaf6]">
                        A night together
                      </span>
                    )}
                  </>
                }
                label={opt.label}
                sub={
                  <>
                    {opt.prompt && (
                      <span className="mt-0.5 line-clamp-1 block text-[11.5px] italic text-ink-3">
                        {promptPreview(opt.prompt)}
                      </span>
                    )}
                    {!check.met && "reason" in check && check.reason && (
                      <span className="mt-1 flex items-center gap-1 text-[11px] font-semibold text-vermilion">
                        <Lock className="h-3 w-3" />
                        {check.reason}
                      </span>
                    )}
                  </>
                }
              />
            );
          })}
        </div>
      </Panel>
    </div>
  );
};
